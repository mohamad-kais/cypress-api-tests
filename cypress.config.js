const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    // Public practice API. Override with CYPRESS_BASE_URL in CI/local if needed.
    baseUrl: "https://restful-booker.herokuapp.com",
    supportFile: "cypress/support/e2e.js",
    specPattern: "cypress/e2e/**/*.cy.js",
    video: false,
    screenshotOnRunFailure: false,
    defaultCommandTimeout: 15000,
    responseTimeout: 30000,
    retries: { runMode: 2, openMode: 0 },
    env: {
      // Documented credentials for the public Restful-Booker sandbox.
      authUsername: "admin",
      authPassword: "password123"
    }
  }
});
