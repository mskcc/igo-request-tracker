const assert = require("assert");
const { jwtSecretProblem, requireJwtSecret } = require("../helpers/jwtSecret");

describe("JWT secret startup check", () => {
	it("refuses a missing or blank secret", () => {
		assert.ok(jwtSecretProblem(undefined));
		assert.ok(jwtSecretProblem(""));
		assert.ok(jwtSecretProblem("   "));
		assert.throws(() => requireJwtSecret(undefined), /not set/);
	});

	it("refuses the published example secret", () => {
		assert.throws(() => requireJwtSecret("abcdefghijklmnopqrstuvwxyz1234567890"), /published example/);
		assert.throws(() => requireJwtSecret(" abcdefghijklmnopqrstuvwxyz1234567890\n"), /published example/);
	});

	it("accepts any other secret and returns it unchanged", () => {
		const secret = "f3c9a1d2e4b5a6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1";
		assert.strictEqual(jwtSecretProblem(secret), null);
		assert.strictEqual(requireJwtSecret(secret), secret);
	});

	it("never puts the secret in the error message", () => {
		try {
			requireJwtSecret("abcdefghijklmnopqrstuvwxyz1234567890");
			assert.fail("expected a throw");
		} catch (err) {
			assert.ok(!err.message.includes("abcdefghijklmnopqrstuvwxyz1234567890"));
		}
	});
});
