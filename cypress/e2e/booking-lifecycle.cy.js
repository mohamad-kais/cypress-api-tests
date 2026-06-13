// One booking through its full lifecycle: create -> read -> PUT -> PATCH -> delete -> 404.
// The same id is carried through every step so the data stays consistent.
describe("Booking lifecycle: create -> update -> delete", () => {
  const bookingSchema = {
    firstname: "string",
    lastname: "string",
    totalprice: "number",
    depositpaid: "boolean",
    bookingdates: "object",
    additionalneeds: "string"
  };

  let token;
  let bookingId;
  let original;

  before(() => {
    cy.getAuthToken().then((t) => (token = t));
  });

  it("1. creates a booking (POST /booking)", () => {
    cy.buildBooking().then((payload) => {
      original = payload;
      cy.request("POST", "/booking", payload).then((res) => {
        expect(res.status).to.eq(200);
        expect(res.body).to.have.property("bookingid").that.is.a("number");
        cy.wrap(res.body.booking).validateSchema(bookingSchema);
        expect(res.body.booking.firstname).to.eq(payload.firstname);
        bookingId = res.body.bookingid;
      });
    });
  });

  it("2. reads the created booking back (GET /booking/:id)", () => {
    cy.request("GET", `/booking/${bookingId}`).then((res) => {
      expect(res.status).to.eq(200);
      cy.wrap(res.body).validateSchema(bookingSchema);
      expect(res.body.totalprice).to.eq(original.totalprice);
      expect(res.body.depositpaid).to.eq(original.depositpaid);
    });
  });

  it("3. fully updates the booking (PUT /booking/:id)", () => {
    cy.buildBooking({ firstname: "Updated", totalprice: 999 }).then((updated) => {
      cy.request({
        method: "PUT",
        url: `/booking/${bookingId}`,
        headers: { Cookie: `token=${token}` },
        body: updated
      }).then((res) => {
        expect(res.status).to.eq(200);
        expect(res.body.firstname).to.eq("Updated");
        expect(res.body.totalprice).to.eq(999);
      });
    });
  });

  it("4. partially updates the booking (PATCH /booking/:id)", () => {
    cy.request({
      method: "PATCH",
      url: `/booking/${bookingId}`,
      headers: { Cookie: `token=${token}` },
      body: { additionalneeds: "Late checkout" }
    }).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body.additionalneeds).to.eq("Late checkout");
      // PATCH must not wipe untouched fields.
      expect(res.body.firstname).to.eq("Updated");
    });
  });

  it("5. deletes the booking (DELETE /booking/:id)", () => {
    cy.request({
      method: "DELETE",
      url: `/booking/${bookingId}`,
      headers: { Cookie: `token=${token}` }
    }).then((res) => {
      // Restful-Booker returns 201 on a successful delete.
      expect(res.status).to.eq(201);
    });
  });

  it("6. confirms the booking no longer exists (GET /booking/:id -> 404)", () => {
    cy.request({
      method: "GET",
      url: `/booking/${bookingId}`,
      failOnStatusCode: false
    }).then((res) => {
      expect(res.status).to.eq(404);
    });
  });
});
