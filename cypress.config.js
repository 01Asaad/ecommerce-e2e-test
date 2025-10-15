const { defineConfig } = require("cypress");
require("dotenv").config()
module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
    },
    env : {
      DOMAIN : process.env.DOMAIN,
      API_DOMAIN : process.env.API_DOMAIN
    }
  },
});
