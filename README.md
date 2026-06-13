# Cypress API tests

API tests for the Restful-Booker demo API (https://restful-booker.herokuapp.com), written with `cy.request`.

The main spec walks a booking through its whole life: create it, read it back, update it with PUT, change one field with PATCH, delete it, then confirm it's gone. Separate specs cover auth, the `/ping` health check, and a handful of negative cases (404s, a missing-token 403, bad payloads).

## Running

```bash
npm install
npm test            # headless
npm run test:open   # interactive
```

Base URL and creds are in `cypress.config.js`. Override if you point it elsewhere:

```bash
CYPRESS_BASE_URL=https://your-api npm test
```

A few notes:
- The auth token is grabbed once with a custom command (`cy.getAuthToken`) and reused for the write calls.
- `validateSchema` is a tiny field/type check — pulling in ajv felt like overkill for this.
- DELETE returns 201 here, not 204. That's a Restful-Booker quirk, not a bug.

CI runs the suite on every push.
