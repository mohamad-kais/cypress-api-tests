/**
 * Health check — verifies the API is reachable before the functional suites run.
 */
describe("Health: GET /ping", () => {
  it("returns 201 Created", () => {
    cy.request("GET", "/ping").then((res) => {
      expect(res.status).to.eq(201);
    });
  });
});
