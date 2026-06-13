/**
 * Endpoint-level coverage: list, filtering, and negative / edge cases that a
 * record-management API should handle gracefully.
 */
describe("Booking endpoints: queries and edge cases", () => {
  it("GET /booking returns a non-empty list of booking ids", () => {
    cy.request("GET", "/booking").then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body).to.be.an("array");
      expect(res.body.length).to.be.greaterThan(0);
      expect(res.body[0]).to.have.property("bookingid");
    });
  });

  it("GET /booking filters by firstname & lastname", () => {
    // Seed a uniquely named booking, then query for it.
    const stamp = Date.now();
    cy.buildBooking({ firstname: `QA${stamp}`, lastname: "Filter" }).then((payload) => {
      cy.request("POST", "/booking", payload).then((create) => {
        const id = create.body.bookingid;
        cy.request("GET", `/booking?firstname=QA${stamp}&lastname=Filter`).then((res) => {
          expect(res.status).to.eq(200);
          const ids = res.body.map((b) => b.bookingid);
          expect(ids).to.include(id);
        });
      });
    });
  });

  it("GET /booking/:id for a non-existent id returns 404", () => {
    cy.request({
      method: "GET",
      url: "/booking/99999999",
      failOnStatusCode: false
    }).then((res) => {
      expect(res.status).to.eq(404);
    });
  });

  it("PUT /booking/:id without a token is forbidden", () => {
    cy.buildBooking().then((payload) => {
      cy.request("POST", "/booking", payload).then((create) => {
        cy.request({
          method: "PUT",
          url: `/booking/${create.body.bookingid}`,
          failOnStatusCode: false,
          body: payload // no auth header on purpose
        }).then((res) => {
          expect(res.status).to.eq(403);
        });
      });
    });
  });

  it("POST /booking with missing required fields is rejected", () => {
    cy.request({
      method: "POST",
      url: "/booking",
      failOnStatusCode: false,
      body: { firstname: "OnlyFirstName" }
    }).then((res) => {
      expect(res.status).to.eq(500);
    });
  });
});
