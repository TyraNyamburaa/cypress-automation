/**
  Basic Cypress Commands
  Action → Command → Example mapping
  Target: https://automationexercise.com
 */

describe('Basic Cypress Commands', () => {

  // Visit a page
  it('cy.visit() - Visit a page', () => {
    /**
      Command: cy.visit()
      Purpose: Navigates to a URL
     */
    cy.visit('/')                    // Visit base URL
    cy.visit('/login')               // Visit relative path
    cy.visit('https://automationexercise.com/products')  // Visit absolute URL
    
    // Verify page loaded
    cy.url().should('include', 'automationexercise.com')
  })

  // Type into a textbox
  it('cy.type() - Type into a textbox', () => {
    cy.visit('/login')
    
    // Basic typing
    cy.get('[data-qa="login-email"]').type('test@example.com')
    
    // Typing with delay (simulates real user)
    cy.get('[data-qa="login-password"]').type('password123', { delay: 50 })
    
    // Typing special characters
    cy.get('[data-qa="signup-name"]').type('Test User!@#$%')
  })

  // Click a button
  it('cy.click() - Click a button', () => {
    cy.visit('/login')
    
    // Click by selector
    cy.get('[data-qa="login-button"]').click()
    
    // Click with options
    cy.visit('/')
    cy.get('.logo a').click({ force: true })  // Force click even if obscured
    
    // Click on text
    cy.contains('Signup / Login').click()
  })

   // Clear a field
  it('cy.clear() - Clear a field', () => {
    cy.visit('/login')
    
    // Type something
    cy.get('[data-qa="login-email"]').type('wrong@email.com')
    
    // Clear the field
    cy.get('[data-qa="login-email"]').clear()
    
    // Type correct value
    cy.get('[data-qa="login-email"]').type('correct@email.com')
    
    // Verify field is cleared and retyped
    cy.get('[data-qa="login-email"]').should('have.value', 'correct@email.com')
  })

  // Check a checkbox
  it('cy.check() - Check a checkbox', () => {
    cy.visit('/login')
    
    // Navigate to signup to see checkboxes
    cy.get('[data-qa="signup-name"]').type('Test User')
    cy.get('[data-qa="signup-email"]').type('testcheckbox@example.com')
    cy.get('[data-qa="signup-button"]').click()
    
    // Check a radio button (gender selection)
    cy.get('#id_gender1').check()
    cy.get('#id_gender1').should('be.checked')
    
    // Check newsletter checkbox
    cy.get('#newsletter').check()
    cy.get('#newsletter').should('be.checked')
    
    // Check special offers checkbox
    cy.get('#optin').check()
    cy.get('#optin').should('be.checked')
  })

  // Uncheck a checkbox
  it('cy.uncheck() - Uncheck a checkbox', () => {
    cy.visit('/login')
    
    cy.get('[data-qa="signup-name"]').type('Test User')
    cy.get('[data-qa="signup-email"]').type('testuncheck@example.com')
    cy.get('[data-qa="signup-button"]').click()
    
    // Check first
    cy.get('#newsletter').check()
    cy.get('#newsletter').should('be.checked')
    
    // Then uncheck
    cy.get('#newsletter').uncheck()
    cy.get('#newsletter').should('not.be.checked')
  })

  // Select from a dropdown
  it('cy.select() - Select from a dropdown', () => {
    cy.visit('/login')
    
    cy.get('[data-qa="signup-name"]').type('Test User')
    cy.get('[data-qa="signup-email"]').type('testselect@example.com')
    cy.get('[data-qa="signup-button"]').click()
    
    // Select by visible text
    cy.get('[data-qa="days"]').select('15')
    cy.get('[data-qa="days"]').should('have.value', '15')
    
    // Select by value
    cy.get('[data-qa="months"]').select('3')
    cy.get('[data-qa="months"]').should('have.value', '3')
    
    // Select year
    cy.get('[data-qa="years"]').select('1995')
    cy.get('[data-qa="years"]').should('have.value', '1995')
  })

  // Scroll to an element
  it('cy.scrollTo() and .scrollIntoView() - Scroll to an element', () => {
    cy.visit('/products')
    
    // Scroll to bottom of page
    cy.scrollTo('bottom')
    
    // Scroll to top
    cy.scrollTo('top')
    
    // Scroll to specific position
    cy.scrollTo(0, 500)  // x, y coordinates
    
    // Scroll to a specific element
    cy.get('footer').scrollIntoView()
    cy.get('footer').should('be.visible')
  })

  // Upload a file
  it('cy.selectFile() - Upload a file', () => {
    cy.visit('/contact_us')
    
    // Upload a file using selectFile (Cypress 12+)
    cy.get('input[name="upload_file"]').selectFile({
      contents: Cypress.Buffer.from('file content'),
      fileName: 'test-file.txt',
      mimeType: 'text/plain'
    })
  })

  // Hover over an element
  it('.trigger() - Hover over an element', () => {
    cy.visit('/')
    
    // Hover using trigger
    cy.get('.nav.navbar-nav li').first().trigger('mouseover')
    
    // Hover using realHover (requires cypress-real-events plugin)
    // cy.get('.nav.navbar-nav li').first().realHover()
  })

  // Right click
  it('.rightclick() - Right click', () => {
    cy.visit('/products')
    
    // Right click on a product
    cy.get('.single-products').first().rightclick()
  })

  // Double click
  it('.dblclick() - Double click', () => {
    cy.visit('/')
    
    // Double click on an element
    cy.get('.logo').dblclick()
  })

  // Press keyboard keys
  it('.type() with special keys - Press keyboard keys', () => {
    cy.visit('/login')
    
    // Type and press Enter
    cy.get('[data-qa="login-email"]').type('test@example.com{enter}')
    
    // Type and press Tab
    cy.get('[data-qa="login-email"]').clear().type('test@example.com{tab}')
    
    // Press Escape
    cy.get('body').type('{esc}')
    
    // Combination of keys
    cy.get('[data-qa="login-email"]').type('{ctrl}a')  // Select all
    cy.get('[data-qa="login-email"]').type('{del}')    // Delete selected
  })
})