/**
 * Authentication — POST /auth
 * Covers the happy path plus credential-failure handling.
 */
describe("Auth: POST /auth", () => {
  it("issues a token for valid credentials", () => {
    cy.request({
      method: "POST",
      url: "/auth",
      body: {
        username: Cypress.env("authUsername"),
        password: Cypress.env("authPassword")
      }
    }).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body).to.have.property("token");
      expect(res.body.token).to.be.a("string").and.have.length.greaterThan(0);
    });
  });

  it("rejects invalid credentials with a reason instead of a token", () => {
    cy.request({
      method: "POST",
      url: "/auth",
      failOnStatusCode: false,
      body: { username: "admin", password: "wrong-password" }
    }).then((res) => {
      // Restful-Booker returns 200 with a { reason } body on bad creds.
      expect(res.body).to.not.have.property("token");
      expect(res.body).to.have.property("reason", "Bad credentials");
    });
  });
});
