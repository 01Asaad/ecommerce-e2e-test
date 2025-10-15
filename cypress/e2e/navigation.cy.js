describe('navigation', () => {
  const DOMAIN = Cypress.env("DOMAIN")
  const API_DOMAIN = Cypress.env("API_DOMAIN")
  const APIResponses = {}
  beforeEach(() => {
    cy.fixture('apiResponses').then(responses => {
      APIResponses.getMeUser = responses.getMeUser
    })
  })
  it('navigate to Products from nav bar', () => {
    cy.intercept({
      method: "GET",
      url: API_DOMAIN + `/api/auth/user`,
      times: 1
    }).as("authenticationInitialFetch")
    cy.visit(DOMAIN)
    cy.location('pathname', { timeout: 20000 }).should('include', '/')
    cy.get('@authenticationInitialFetch.all').then((interceptions) => {
      if (interceptions.length > 0) {
        cy.log("waiting for authenticationInitialFetch")
        cy.wait("@authenticationInitialFetch");
      }
    });
    cy.get("header").within(() => {
      cy.get("a[href='/products']").click()
    })
    cy.location('pathname', { timeout: 20000 }).should('match', /\/products$/)
  })
  it('can access /products directly', () => {
    cy.intercept({
      method: "GET",
      url: API_DOMAIN + `/api/auth/user`,
      times: 1
    }).as("authenticationInitialFetch")
    cy.visit(DOMAIN + "/products")
    cy.location('pathname', { timeout: 20000 }).should('match', /\/products$/)
    cy.get('@authenticationInitialFetch.all').then((interceptions) => {
      if (interceptions.length > 0) {
        cy.log("waiting for authenticationInitialFetch")
        cy.wait("@authenticationInitialFetch");
      }
    });
    cy.location('pathname', { timeout: 20000 }).should('match', /\/products$/)
  })
  it("should redirect to /login if accessing /products/add while not logged in", () => {
    cy.intercept({
      method: "GET",
      url: API_DOMAIN + `/api/auth/user`,
      times: 1
    }).as("authenticationInitialFetch")
    cy.visit(DOMAIN + "/products/add")
    cy.get('@authenticationInitialFetch.all').then((interceptions) => {
      if (interceptions.length > 0) {
        cy.log("waiting for authenticationInitialFetch")
        cy.wait("@authenticationInitialFetch");
      }
    });
    cy.location('pathname', { timeout: 20000 }).should('match', /\/login$/)
  })
  it("should not redirect to /login if accessing /products/add while logged in", () => {
    cy.window().then((win) => {
      win.localStorage.setItem('user', JSON.stringify({"token": "abc" }));
    });
    cy.intercept({
      method: "GET",
      url: API_DOMAIN + `/api/auth/user`,
      // times: 1
    }, {
      statusCode: 200,
      body: APIResponses.getMeUser
    }).as("authenticationInitialFetch")
    cy.visit(DOMAIN + "/products/add")
    cy.wait("@authenticationInitialFetch");
    cy.location('pathname', { timeout: 20000 }).should('match', /\/products\/add$/)
  });
  it("should redirect to / if accessing /login while logged in", () => {
    cy.window().then((win) => {
      win.localStorage.setItem('user', JSON.stringify({"token": "abc" }));
    });
    cy.intercept({
      method: "GET",
      url: API_DOMAIN + `/api/auth/user`,
      // times: 1
    }, {
      statusCode: 200,
      body: APIResponses.getMeUser
    }).as("authenticationInitialFetch")
    cy.visit(DOMAIN + "/login")
    cy.wait("@authenticationInitialFetch");
    cy.location('pathname', { timeout: 20000 }).should('match', /\/$/)
  });
})
