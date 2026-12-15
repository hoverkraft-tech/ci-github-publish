import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { run } from "./index.js";

const defaultModels = JSON.parse(
	readFileSync(new URL("./default-llm-models.json", import.meta.url), "utf8"),
);

describe("index.run", () => {
	it("sets outputs from the release summary core flow", async () => {
		// Arrange
		const outputs = {};
		const seenInputs = [];

		// Act
		await run({
			core: {
				info() {},
				warning() {},
				setOutput(name, value) {
					outputs[name] = value;
				},
				setFailed(message) {
					throw new Error(message);
				},
			},
			github: {},
			context: {
				repo: { owner: "hoverkraft-tech", repo: "ci-github-publish" },
			},
			inputs: {
				changelogBody:
					"feat(api): add project filters (#42)\nBREAKING: renamed deployment output https://example.com/breaking",
				workingDirectory: ".",
				llmModel: "gpt-5.4",
				llmProvider: "openai",
				llmAuth: "token",
				llmConfig: "{}",
			},
			services: {
				releaseSummaryCore: {
					async summarize(inputs) {
						seenInputs.push(inputs);
						return {
							llmPrompt:
								"Changelog body:\nfeat(api): add project filters (#42)",
							summary: [
								"## Release Summary",
								"",
								"Project filter support was added for public API consumers.",
								"",
								"## Breaking changes",
								"",
								"There is no breaking change.",
							].join("\n"),
						};
					},
				},
			},
		});

		// Assert
		assert.equal(seenInputs.length, 1);
		assert.equal(seenInputs[0].llmProvider, "openai");
		assert.equal(seenInputs[0].llmModel, "gpt-5.4");
		assert.match(outputs["llm-prompt"], /Changelog body:/);
		assert.match(outputs.summary, /^## Release Summary/m);
		assert.match(outputs.summary, /^## Breaking changes/m);
	});

	it("resolves provider defaults when llm-model is omitted", async () => {
		// Arrange
		const seenInputs = [];

		// Act
		await run({
			core: {
				info() {},
				warning() {},
				setOutput() {},
				setFailed(message) {
					throw new Error(message);
				},
			},
			github: {},
			context: {
				repo: { owner: "hoverkraft-tech", repo: "ci-github-publish" },
			},
			inputs: {
				changelogBody: "feat(api): add project filters (#42)",
				workingDirectory: ".",
				llmProvider: "anthropic",
				llmAuth: "token",
				llmConfig: "{}",
			},
			services: {
				releaseSummaryCore: {
					async summarize(inputs) {
						seenInputs.push(inputs);
						return {
							llmPrompt: "prompt",
							summary:
								"## Release Summary\n\nAdded filters.\n\n## Breaking changes\n\nThere is no breaking change.",
						};
					},
				},
			},
		});

		// Assert
		assert.equal(seenInputs.length, 1);
		assert.equal(seenInputs[0].llmProvider, "anthropic");
		assert.equal(seenInputs[0].llmModel, defaultModels.anthropic);
	});
});
