import { defineConfig } from 'cypress'

// End-to-end tests. Start the app first (npm run dev), then:
//   npm run cy:open  -> interactive runner (good for screenshots)
//   npm run cy:run   -> headless run that RECORDS A VIDEO in cypress/videos
export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    viewportWidth: 1440,
    viewportHeight: 900,
  },
  video: true,
  screenshotOnRunFailure: true,
})
