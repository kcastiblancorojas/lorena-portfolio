// End-to-end test: a visitor walks through the portfolio like a real user.
// The backend must be running (npm run dev starts Vite + Express together).

describe('Lorena portfolio — visitor journey', () => {
  it('loads the home page with the hero and the navigation', () => {
    cy.visit('/')
    cy.contains('WELCOME TO THE WORLD OF').should('be.visible')
    cy.get('h1.hero-name').should('contain', 'Lorena')
    cy.get('.id-card').should('contain', 'Karen Lorena Castiblanco Rojas')
    cy.get('nav').contains('About').should('be.visible')
    cy.get('nav').contains('Projects').should('be.visible')
    cy.get('nav').contains('Contact').should('be.visible')
  })

  it('scrolls through the laptop animation and reaches the welcome section', () => {
    cy.visit('/')
    cy.scrollTo(0, 1500, { duration: 1500 })
    cy.get('.laptop-layer').should('have.class', 'active')
    cy.get('.index-card').should('be.visible')
    cy.get('.welcome').scrollIntoView({ duration: 1000 })
    cy.contains('My mission').should('be.visible')
  })

  it('opens every page from the navbar', () => {
    cy.visit('/')
    const pages = [
      { link: 'About', url: '/about', heading: 'About me' },
      { link: 'Projects', url: '/projects', heading: 'All projects' },
      { link: 'Education', url: '/education', heading: 'Education' },
      { link: 'Services', url: '/services', heading: 'Services' },
      { link: 'Contact', url: '/contact', heading: 'Send me a letter' },
    ]
    pages.forEach(({ link, url, heading }) => {
      cy.get('header nav').contains(link).click()
      cy.location('pathname').should('eq', url)
      cy.get('h1').should('contain', heading)
    })
  })

  it('shows the projects loaded from MongoDB with images', () => {
    cy.visit('/projects')
    cy.get('.folder').should('have.length.at.least', 3)
    cy.get('.folder img').first().should('be.visible')
    cy.contains('.folder', 'Fridge Rescue').should('exist')
  })

  it('shows the legal name and the resume link on About', () => {
    cy.visit('/about')
    cy.contains('Karen Lorena Castiblanco Rojas').should('be.visible')
    cy.contains('a', 'View my resume').should('have.attr', 'href', '/Resume.pdf')
  })

  it('sends a message from the contact form and returns to Home', () => {
    // Fake the API answer so the test does not fill the real database with test messages
    cy.intercept('POST', '**/api/contacts', { statusCode: 201, body: { _id: 'test' } }).as('sendMessage')

    cy.visit('/contact')
    cy.get('input[name="firstName"]').type('Cypress')
    cy.get('input[name="lastName"]').type('Tester')
    cy.get('input[name="email"]').type('cypress@test.com')
    cy.get('input[name="phone"]').type('4165551234')
    cy.get('textarea[name="message"]').type('Hi Lorena, this is an automated E2E test!')
    cy.contains('button', 'Seal & send').click()

    cy.wait('@sendMessage').its('request.body').should('include', {
      firstname: 'Cypress',
      lastname: 'Tester',
      email: 'cypress@test.com',
    })
    cy.location('pathname').should('eq', '/')
    cy.contains('Thanks for reaching out!').should('be.visible')
  })

  it('validates the sign in form before calling the server', () => {
    cy.visit('/signin')
    cy.get('form').contains('button', 'Sign In').click()
    cy.contains('Email is required').should('be.visible')
    cy.contains('Password is required').should('be.visible')
  })

  it('shows an error for wrong credentials', () => {
    cy.visit('/signin')
    cy.get('input[name="email"]').type('nobody@example.com')
    cy.get('input[name="password"]').type('wrongpassword')
    cy.get('form').contains('button', 'Sign In').click()
    cy.get('.form-error').should('be.visible')
  })
})
