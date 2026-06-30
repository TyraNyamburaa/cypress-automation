// Test structure
describe("E-commerce Tests", () => {
  before(() => {
    // Create a test user in the database via API
    cy.request("POST", "/api/test-users", {
      username: "testuser",
      password: "Test123!"
    });
  });

  it("should login with test user", () => {
    cy.visit("/login");
    cy.get("#username").type("testuser");
    cy.get("#password").type("Test123!");
    cy.get("#login-btn").click();
  });
});