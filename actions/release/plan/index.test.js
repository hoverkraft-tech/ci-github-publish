const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { describe, it } = require("node:test");
const { prepareConfiguration, resolvePlan } = require("./index.js");

const marker = "release-plan-test";
const repo = { owner: "example", repo: "project" };

function fixture(overrides = {}) {
	const calls = [];
	return {
		calls,
		input: {
			body: `${marker}:v1.0.0\n* A relevant change`,
			marker,
			tag: " v1.1.0 ",
			name: " Version 1.1.0 ",
			repo,
			github: {
				rest: {
					git: {
						getRef: async (request) => {
							calls.push(request);
							throw Object.assign(new Error("Not Found"), { status: 404 });
						},
					},
				},
			},
			...overrides,
		},
	};
}

describe("release/plan", () => {
	it("unchanged release still produces the planned identity", async () => {
		// Arrange
		const { input, calls } = fixture({
			body: `${marker}:v1.0.0\n${marker}:no-changes`,
		});

		// Act
		const plan = await resolvePlan(input);

		// Assert
		assert.deepEqual(plan, {
			shouldRelease: false,
			tag: "v1.1.0",
			name: "Version 1.1.0",
		});
		assert.deepEqual(calls, [{ ...repo, ref: "tags/v1.1.0" }]);
	});

	it("relevant changes produce the planned identity", async () => {
		// Arrange
		const { input, calls } = fixture();

		// Act
		const plan = await resolvePlan(input);

		// Assert
		assert.deepEqual(plan, {
			shouldRelease: true,
			tag: "v1.1.0",
			name: "Version 1.1.0",
		});
		assert.deepEqual(calls, [{ ...repo, ref: "tags/v1.1.0" }]);
	});

	it("first release is allowed without comparison history", async () => {
		// Arrange
		const { input } = fixture({
			body: `${marker}:\n${marker}:no-changes\n---\nNo previous release\n`,
		});

		// Act
		const plan = (await resolvePlan(input)).shouldRelease;

		// Assert
		assert.equal(plan, true);
	});

	it("filtered monorepo and prerelease plans report no changes with an identity", async () => {
		for (const previousTag of ["package-a-1.0.0", "package-a-1.1.0-rc.1"]) {
			// Arrange
			const { input, calls } = fixture({
				body: `${marker}:${previousTag}\n${marker}:no-changes`,
			});

			// Act
			const plan = await resolvePlan(input);

			// Assert
			assert.equal(plan.shouldRelease, false);
			assert.equal(plan.tag, "v1.1.0");
			assert.equal(calls.length, 1);
		}
	});

	it("missing release name falls back to its tag", async () => {
		// Arrange
		const { input } = fixture({ name: " " });

		// Act
		const plan = (await resolvePlan(input)).name;

		// Assert
		assert.equal(plan, "v1.1.0");
	});

	it("missing detection output fails instead of silently skipping", async () => {
		// Arrange
		for (const body of [
			undefined,
			"",
			"Some custom body",
			`${marker}:v1.0.0`,
			`${marker}:v1.0.0\n`,
			`${marker}:$PREVIOUS_TAG\n$CHANGES`,
			`${marker}:v1.0.0\n$CHANGES`,
		]) {
			const { input, calls } = fixture({ body });
			await assert.rejects(
				resolvePlan(input),
				/Cannot determine release changes/,
			);
			assert.equal(calls.length, 0);
		}
		const { input } = fixture({ marker: "" });

		// Act and assert
		await assert.rejects(
			resolvePlan(input),
			/Cannot determine release changes/,
		);
	});

	it("missing planned tag fails regardless of detected changes", async () => {
		for (const changes of ["* A relevant change", `${marker}:no-changes`]) {
			// Arrange
			const { input, calls } = fixture({
				body: `${marker}:v1.0.0\n${changes}`,
				tag: " ",
			});

			// Act and assert
			await assert.rejects(resolvePlan(input), /Cannot determine release tag/);
			assert.equal(calls.length, 0);
		}
	});

	it("existing tags still block changed releases", async () => {
		// Arrange
		const { input } = fixture();
		input.github.rest.git.getRef = async () => ({ data: {} });

		// Act and assert
		await assert.rejects(
			resolvePlan(input),
			/Remote tag already exists: v1.1.0/,
		);
	});

	it("GitHub API errors are not mistaken for missing tags", async () => {
		// Arrange
		const { input } = fixture();
		input.github.rest.git.getRef = async () => {
			throw Object.assign(new Error("Forbidden"), { status: 403 });
		};

		// Act and assert
		await assert.rejects(
			resolvePlan(input),
			/Cannot check remote tag v1.1.0: Forbidden/,
		);
	});

	it("detection configuration inherits release rules without rewriting user files", (t) => {
		// Arrange
		const workspace = fs.mkdtempSync(
			path.join(os.tmpdir(), "release-plan-test-"),
		);
		t.after(() => fs.rmSync(workspace, { recursive: true, force: true }));
		const runnerTemp = path.join(workspace, "temp");
		fs.mkdirSync(runnerTemp);
		fs.mkdirSync(path.join(workspace, ".github", "release-configs"), {
			recursive: true,
		});
		const configPath = "release-configs/package-a.yml";
		const originalPath = path.join(workspace, ".github", configPath);
		const original =
			'_extends: shared.yml\ncategories:\n  - type: pre-include\n    when:\n      paths: [packages/a]\nno-changes-template: |\n  Nothing new\ntemplate: Custom body without changes\nreplacers:\n  - search: ".*"\n    replace: ""\n';
		fs.writeFileSync(originalPath, original);

		// Act
		const result = prepareConfiguration({ workspace, runnerTemp, configPath });
		const detectionPath = path.resolve(workspace, ".github", result.configPath);
		const config = JSON.parse(fs.readFileSync(detectionPath, "utf8"));
		const inheritedPath = path.resolve(
			path.dirname(detectionPath),
			config._extends.slice("file:".length),
		);

		// Assert
		assert.equal(inheritedPath, originalPath);
		assert.equal(fs.readFileSync(originalPath, "utf8"), original);
		assert.equal(config.template, `${result.marker}:$PREVIOUS_TAG\n$CHANGES`);
		assert.equal(config["no-changes-template"], `${result.marker}:no-changes`);
		assert.equal(config.header, "");
		assert.equal(config.footer, "");
		assert.deepEqual(config.replacers, []);
		const second = prepareConfiguration({ workspace, runnerTemp, configPath });
		assert.notEqual(second.configPath, result.configPath);
		assert.notEqual(second.marker, result.marker);
	});

	it("generated configuration outside the repository is supported", (t) => {
		// Arrange
		const workspace = fs.mkdtempSync(
			path.join(os.tmpdir(), "release-plan-generated-"),
		);
		t.after(() => fs.rmSync(workspace, { recursive: true, force: true }));
		const originalPath = path.join(workspace, "generated.yml");
		fs.writeFileSync(
			originalPath,
			"categories:\n  - type: pre-include\n    when:\n      paths: [packages/a]\n",
		);

		// Act
		const result = prepareConfiguration({
			workspace,
			runnerTemp: workspace,
			configPath: "../generated.yml",
		});
		const detectionPath = path.resolve(workspace, ".github", result.configPath);
		const config = JSON.parse(fs.readFileSync(detectionPath, "utf8"));

		// Assert
		assert.equal(
			path.resolve(path.dirname(detectionPath), config._extends.slice(5)),
			originalPath,
		);
	});

	it("missing configuration fails before drafting", () => {
		assert.throws(
			() => prepareConfiguration({ configPath: "" }),
			/Configuration path is not specified/,
		);
		assert.throws(
			() =>
				prepareConfiguration({
					configPath: "missing.yml",
					workspace: os.tmpdir(),
					runnerTemp: os.tmpdir(),
				}),
			/Configuration file not found/,
		);
	});

	it("unchanged releases still validate tag availability", async () => {
		for (const status of [200, 403]) {
			// Arrange
			const { input } = fixture({
				body: `${marker}:v1.0.0\n${marker}:no-changes`,
			});
			input.github.rest.git.getRef = async () => {
				if (status === 200) return { data: {} };
				throw Object.assign(new Error("Forbidden"), { status });
			};

			// Act and assert
			await assert.rejects(
				resolvePlan(input),
				status === 200
					? /Remote tag already exists/
					: /Cannot check remote tag/,
			);
		}
	});

	it("force plans an unchanged release without lowering the planned version", async () => {
		// Arrange
		const { input } = fixture({
			body: `${marker}:v1.0.0\n${marker}:no-changes`,
			force: true,
		});

		// Act
		const plan = await resolvePlan(input);

		// Assert
		assert.deepEqual(plan, {
			shouldRelease: true,
			tag: "v1.1.0",
			name: "Version 1.1.0",
		});
	});
	it("force preserves custom tag and name formats from Release Drafter", async () => {
		for (const tag of [
			"release-42",
			"v1.3",
			"package-1.3-final",
			"package-1.3.0-rc.2",
		]) {
			// Arrange
			const name = `Release ${tag} / protocol 1.0.0`;
			const { input, calls } = fixture({
				body: `${marker}:v1.0.0\n${marker}:no-changes`,
				tag,
				name,
				force: true,
			});

			// Act
			const plan = await resolvePlan(input);

			// Assert
			assert.deepEqual(plan, {
				shouldRelease: true,
				tag,
				name,
			});
			assert.deepEqual(calls, [{ ...repo, ref: `tags/${tag}` }]);
		}
	});

	it("force rejects collisions without inventing a different tag", async () => {
		for (const changes of ["* A relevant change", `${marker}:no-changes`]) {
			for (const tag of [
				"v1.0.0",
				"release-42",
				"v1.3",
				"package-1.3.0-rc.2",
			]) {
				// Arrange
				const { input, calls } = fixture({
					force: true,
					tag,
					body: `${marker}:v1.0.0\n${changes}`,
				});
				input.github.rest.git.getRef = async (request) => {
					calls.push(request);
					if (request.ref === `tags/${tag}`) return { data: {} };
					throw Object.assign(new Error("Not Found"), { status: 404 });
				};

				// Act and assert
				await assert.rejects(resolvePlan(input), {
					message: `Remote tag already exists: ${tag}`,
				});
				assert.deepEqual(calls, [{ ...repo, ref: `tags/${tag}` }]);
			}
		}
	});

	it("forced planning does not bypass tag API failures", async () => {
		// Arrange
		const { input } = fixture({
			force: true,
			body: `${marker}:v1.0.0\n${marker}:no-changes`,
		});
		input.github.rest.git.getRef = async () => {
			throw Object.assign(new Error("Forbidden"), { status: 403 });
		};

		// Act and assert
		await assert.rejects(
			resolvePlan(input),
			/Cannot check remote tag v1.1.0: Forbidden/,
		);
	});
});
