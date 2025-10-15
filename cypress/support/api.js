const API_DOMAIN = Cypress.env("API_DOMAIN")
export const apiHelpers = {
	signup(userData = {email:"",password:"",username:"",firstName:"",lastName:""}) {
		return cy.request('POST', API_DOMAIN + '/api/auth/signup', userData);
	},
	createProduct(productData) {
		return cy.request('POST', '/api/products', productData);
	}
}