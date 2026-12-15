const { setTimeout: sleep } = require("node:timers/promises");
const { createConfig } = require("./config.js");

const maxAttemptMs = 10_000;
const minAttemptMs = 50;
const safetyMarginMs = 200;

function retryDelay(attempt) {
	const backoff = Math.min(15_000, 300 * 2 ** (attempt - 1));
	return Math.floor(backoff * (0.8 + Math.random() * 0.4));
}

async function requestStatus(config, timeoutMs) {
	const headers = { "User-Agent": "hoverkraft-tech-url-ping-action" };
	if (config.authorization) headers.Authorization = config.authorization;

	const response = await fetch(config.url, {
		method: "HEAD",
		redirect: config.followRedirect ? "follow" : "manual",
		headers,
		signal: AbortSignal.timeout(timeoutMs),
	});
	return response.status;
}

async function checkUrl(config, core) {
	const start = Date.now();
	const deadline = start + config.totalTimeoutMs;
	const slot = Math.max(
		minAttemptMs,
		Math.floor(config.totalTimeoutMs / config.totalAttempts),
	);
	let lastFailure;

	for (let attempt = 1; attempt <= config.totalAttempts; attempt++) {
		const remaining = deadline - Date.now();
		if (remaining <= 0) break;

		// Reserve time for subsequent attempts without exceeding the overall deadline.
		const end =
			attempt === config.totalAttempts ? deadline : start + attempt * slot;
		const budget = Math.max(minAttemptMs, end - Date.now() - safetyMarginMs);
		const timeoutMs = Math.min(remaining, maxAttemptMs, budget);

		core.info(
			`Attempt ${attempt}/${config.totalAttempts} - HEAD ${config.url.origin} (${timeoutMs}ms)`,
		);
		core.setOutput("attempt-count", attempt);
		try {
			const status = await requestStatus(config, timeoutMs);
			core.setOutput("status-code", status);
			if (config.expectedStatuses.includes(String(status))) {
				core.info(`URL check succeeded with status code ${status}.`);
				return;
			}
			lastFailure = `Unexpected status code ${status}. Expected ${config.expectedStatuses.join(", ")}.`;
		} catch (error) {
			// Request details can contain credentials, signed paths and query strings.
			lastFailure =
				error.name === "TimeoutError"
					? `Request timed out after ${timeoutMs}ms.`
					: `Request failed (${error.cause?.code || error.name}).`;
		}
		core.warning(lastFailure);
		if (attempt === config.totalAttempts) break;

		const wait = Math.max(end - Date.now(), retryDelay(attempt));
		if (Date.now() + wait >= deadline) break;
		await sleep(wait);
	}
	throw new Error(`URL check failed. ${lastFailure || "Deadline exceeded."}`);
}

async function run({ core, inputs }) {
	try {
		await checkUrl(createConfig(inputs), core);
	} catch (error) {
		core.setFailed(error.message);
	}
}

module.exports = { run };
