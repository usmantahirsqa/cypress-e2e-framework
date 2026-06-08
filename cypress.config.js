const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://syporeportalv2.hardstoneenterprises.com/auth',
  },
})
