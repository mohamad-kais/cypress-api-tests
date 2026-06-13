/**
 * Custom commands shared across the API specs.
 */

// Authenticate against POST /auth and yield the session token.
Cypress.Commands.add("getAuthToken", () => {
  return cy
    .request({
      method: "POST",
      url: "/auth",
      body: {
        username: Cypress.env("authUsername"),
        password: Cypress.env("authPassword")
      }
    })
    .then((res) => {
      expect(res.status, "auth status").to.eq(200);
      expect(res.body, "auth response").to.have.property("token");
      expect(res.body.token, "token").to.be.a("string").and.not.be.empty;
      return res.body.token;
    });
});

// Build a valid booking payload, allowing per-test overrides.
Cypress.Commands.add("buildBooking", (overrides = {}) => {
  return {
    firstname: "Mohamad",
    lastname: "Kais",
    totalprice: 250,
    depositpaid: true,
    bookingdates: { checkin: "2025-01-01", checkout: "2025-01-07" },
    additionalneeds: "Breakfast",
    ...overrides
  };
});

// Checks each field exists with the expected type. Didn't want to pull in ajv for something this small.
Cypress.Commands.add("validateSchema", { prevSubject: true }, (subject, schema) => {
  Object.entries(schema).forEach(([key, type]) => {
    expect(subject, `field "${key}" present`).to.have.property(key);
    expect(subject[key], `field "${key}" type`).to.be.a(type);
  });
  return cy.wrap(subject);
});
