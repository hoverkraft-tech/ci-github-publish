const assert = require("node:assert/strict");
const { describe, it } = require("node:test");
const { run } = require("./index.js");

describe("check/url-ping", () => {
	it("sends authorization without exposing credentials or signed URLs in logs", async (t) => {
		// Arrange
		const messages = [];
		const log = (message) => messages.push(message);
		const core = {
			info: log,
			warning: log,
			debug: log,
			setFailed: assert.fail,
			setOutput: t.mock.fn(),
		};
		const inputs = {
			authorization: "Bearer example-secret",
			url: "https://example.test/private/path?signature=sensitive",
			expectedStatuses: "204",
			retries: "1",
			timeout: "2",
		};
		const request = t.mock.method(globalThis, "fetch", async () => ({
			status: 204,
		}));

		// Act
		await run({ core, inputs });

		// Assert
		const [url, options] = request.mock.calls[0].arguments;
		assert.equal(url.href, inputs.url);
		assert.equal(options.headers.Authorization, inputs.authorization);
		assert.doesNotMatch(
			messages.join("\n"),
			/example-secret|private|sensitive/,
		);
	});
});
