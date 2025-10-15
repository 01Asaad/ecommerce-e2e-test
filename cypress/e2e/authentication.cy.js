const { apiHelpers } = require("../support/api")

describe('authentication', () => {
  const DOMAIN = Cypress.env("DOMAIN")
  const API_DOMAIN = Cypress.env("API_DOMAIN")
  
  beforeEach(() => {
    cy.clearDB()
  })
  it("should be able to navigate to /login from navbar", () => {
    cy.visit(DOMAIN)
    cy.location('pathname', { timeout: 20000 }).should('include', '/')
    cy.get("[data-cy='notAuthenticatedIcon']").click()
    cy.location('pathname', { timeout: 20000 }).should('include', '/login')

  })
  it('should signup successfully', () => {
    cy.visit(DOMAIN + "/signup")
    cy.location('pathname', { timeout: 20000 }).should('include', '/signup')
    cy.get("input[name='firstName']").type("john")
    cy.get("input[name='lastName']").type("doe")
    cy.get("input[name='email']").type("johndoe@kmail.com")
    cy.get("input[name='username']").type("johndoe")
    cy.get("input[name='password']").type("123456")
    cy.intercept({
      method: "POST",
      url: API_DOMAIN + `/api/auth/signup`,
      times: 1
    }).as("signupRequest")
    cy.contains("Signup").click()
    cy.wait("@signupRequest").then((interception) => {
      expect(interception.response.statusCode).to.equal(201)
    })
    cy.location('pathname', { timeout: 20000 }).should('match', /\/$/)
    cy.get("[data-cy='notAuthenticatedIcon']").should("not.exist")
  })
  it("should login successfully and remember session", () => {
    cy.fixture('users').then(data => {
      apiHelpers.signup(data.validUserInput)
    })
    cy.visit(DOMAIN + "/login")
    cy.location('pathname', { timeout: 20000 }).should('include', '/login')
    cy.get("input[name='email']").type("johndoe")
    cy.get("input[name='password']").type("123456")
    cy.intercept({
      method: "POST",
      url: API_DOMAIN + `/api/auth/login`,
      times: 1
    }).as("loginRequest")
    cy.contains("Login").click()
    cy.wait("@loginRequest").then((interception) => {
      expect(interception.response.statusCode).to.equal(200)
    })
    cy.location('pathname', { timeout: 20000 }).should('match', /\/$/)
    cy.get("[data-cy='notAuthenticatedIcon']").should("not.exist")
    cy.visit(DOMAIN)
    cy.location('pathname', { timeout: 20000 }).should('match', /\/$/)
    cy.get("[data-cy='notAuthenticatedIcon']").should("not.exist")
    
  })
})
