const parsePositiveInteger = (rawValue, fieldName) => {
	const parsed = Number(rawValue);
	if (!Number.isSafeInteger(parsed) || parsed <= 0) {
		throw new Error(
			`Invalid ${fieldName} input, received '${rawValue}'. Please provide a positive integer.`,
		);
	}
	return parsed;
};

const parseExpectedStatuses = (rawValue) => {
	if (!rawValue) {
		throw new Error("Expected statuses input is required.");
	}

	const statuses = rawValue
		.split(",")
		.map((status) => status.trim())
		.filter(Boolean);

	if (!statuses.length) {
		throw new Error("Expected statuses input cannot be empty.");
	}

	return statuses;
};

function createConfig(inputs) {
	if (!inputs.url) throw new Error("URL input is required.");
	const url = new URL(inputs.url.trim());
	if (!["http:", "https:"].includes(url.protocol)) {
		throw new Error("Expected an HTTP or HTTPS URL.");
	}
	return {
		url,
		followRedirect: inputs.followRedirect?.toString().toLowerCase() === "true",
		totalTimeoutMs: parsePositiveInteger(inputs.timeout, "timeout") * 1000,
		totalAttempts: parsePositiveInteger(inputs.retries, "retries"),
		expectedStatuses: parseExpectedStatuses(inputs.expectedStatuses),
		authorization: inputs.authorization?.trim(),
	};
}

module.exports = { createConfig };
