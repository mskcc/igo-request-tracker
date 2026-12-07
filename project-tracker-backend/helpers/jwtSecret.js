/**
 * Startup check for the secret behind the IGO login cookie ("jic").
 *
 * igo-marketplace-login signs that cookie and the other IGO apps verify it with the
 * same JWT_SECRET. Anyone who knows the secret can forge a session for any user, so
 * the app refuses to start when the secret is missing or is a value that was
 * published in one of the repos' example .env files.
 */
const PUBLISHED_EXAMPLE_SECRETS = [
	"abcdefghijklmnopqrstuvwxyz1234567890", // example in the IGO repos' .env / .env.example
];

/**
 * Returns why the secret must not be used, or null when it is acceptable.
 */
const jwtSecretProblem = function (secret) {
	if (typeof secret !== "string" || secret.trim() === "") {
		return "JWT_SECRET is not set";
	}
	if (PUBLISHED_EXAMPLE_SECRETS.includes(secret.trim())) {
		return "JWT_SECRET is the published example value, so anyone can forge a login cookie";
	}
	return null;
};

/**
 * Returns the secret, or throws so the app does not start with an unsafe one.
 */
const requireJwtSecret = function (secret = process.env.JWT_SECRET) {
	const problem = jwtSecretProblem(secret);
	if (problem) {
		throw new Error(
			`${problem}. Refusing to start. Set JWT_SECRET in .env to the IGO login app's secret ` +
			"(a new one can be made with: openssl rand -hex 64)."
		);
	}
	return secret;
};

module.exports = { jwtSecretProblem, requireJwtSecret, PUBLISHED_EXAMPLE_SECRETS };
