/**
   Working with Elements
  Interacting with different form elements
  Target: https://automationexercise.com
 */

describe('Working with Elements', () => {

  // Buttons
  describe('Buttons', () => {
    
    it('should click a submit button', () => {
      cy.visit('/login')
      cy.get('[data-qa="login-button"]').click()
    })

    it('should click a button by text', () => {
      cy.visit('/')
      cy.contains('a', 'Signup / Login').click()
      cy.url().should('include', '/login')
    })

    it('should verify button is enabled', () => {
      cy.visit('/login')
      cy.get('[data-qa="login-button"]').should('be.enabled')
    })

    it('should click add to cart button', () => {
      cy.visit('/products')
      cy.get('.add-to-cart').first().click()
      cy.get('.modal-title').should('contain', 'Added!')
    })
  })

  // Text fields
  describe('Text Fields', () => {
    
    beforeEach(() => {
      cy.visit('/login')
    })

    it('should type into text field', () => {
      cy.get('[data-qa="signup-name"]').type('John Doe')
      cy.get('[data-qa="signup-name"]').should('have.value', 'John Doe')
    })

    it('should clear and retype in text field', () => {
      cy.get('[data-qa="signup-name"]').type('Wrong Name')
      cy.get('[data-qa="signup-name"]').clear()
      cy.get('[data-qa="signup-name"]').type('Correct Name')
      cy.get('[data-qa="signup-name"]').should('have.value', 'Correct Name')
    })

    it('should type with special characters', () => {
      cy.get('[data-qa="signup-name"]').type('Test!@#$%^&*()')
    })
  })

  // Password fields
  describe('Password Fields', () => {
    
    it('should type into password field', () => {
      cy.visit('/login')
      cy.get('[data-qa="login-password"]').type('MySecurePassword123!')
      cy.get('[data-qa="login-password"]').should('have.value', 'MySecurePassword123!')
    })

    it('should verify password field type', () => {
      cy.visit('/login')
      cy.get('[data-qa="login-password"]').should('have.attr', 'type', 'password')
    })
  })

  // Checkboxes
  describe('Checkboxes', () => {
    
    beforeEach(() => {
      cy.visit('/login')
      cy.get('[data-qa="signup-name"]').type('Test User')
      cy.get('[data-qa="signup-email"]').type(`test${Date.now()}@example.com`)
      cy.get('[data-qa="signup-button"]').click()
    })

    it('should check a checkbox', () => {
      cy.get('#newsletter').check()
      cy.get('#newsletter').should('be.checked')
    })

    it('should uncheck a checkbox', () => {
      cy.get('#newsletter').check()
      cy.get('#newsletter').uncheck()
      cy.get('#newsletter').should('not.be.checked')
    })

    it('should check multiple checkboxes', () => {
      cy.get('#newsletter').check()
      cy.get('#optin').check()
      cy.get('#newsletter').should('be.checked')
      cy.get('#optin').should('be.checked')
    })
  })

  // Radio buttons
  describe('Radio Buttons', () => {
    
    beforeEach(() => {
      cy.visit('/login')
      cy.get('[data-qa="signup-name"]').type('Test User')
      cy.get('[data-qa="signup-email"]').type(`test${Date.now()}@example.com`)
      cy.get('[data-qa="signup-button"]').click()
    })

    it('should select Mr radio button', () => {
      cy.get('#id_gender1').check()
      cy.get('#id_gender1').should('be.checked')
      cy.get('#id_gender2').should('not.be.checked')
    })

    it('should select Mrs radio button', () => {
      cy.get('#id_gender2').check()
      cy.get('#id_gender2').should('be.checked')
      cy.get('#id_gender1').should('not.be.checked')
    })

    it('should only allow one radio selection', () => {
      cy.get('#id_gender1').check()
      cy.get('#id_gender2').check()  // This unchecks the first one
      cy.get('#id_gender1').should('not.be.checked')
      cy.get('#id_gender2').should('be.checked')
    })
  })

  // Dropdowns
  describe('Dropdowns', () => {
    
    beforeEach(() => {
      cy.visit('/login')
      cy.get('[data-qa="signup-name"]').type('Test User')
      cy.get('[data-qa="signup-email"]').type(`test${Date.now()}@example.com`)
      cy.get('[data-qa="signup-button"]').click()
    })

    it('should select day from dropdown', () => {
      cy.get('[data-qa="days"]').select('15')
      cy.get('[data-qa="days"]').should('have.value', '15')
    })

    it('should select month from dropdown', () => {
      cy.get('[data-qa="months"]').select('March')
      cy.get('[data-qa="months"]').should('have.value', '3')
    })

    it('should select year from dropdown', () => {
      cy.get('[data-qa="years"]').select('1995')
      cy.get('[data-qa="years"]').should('have.value', '1995')
    })

    it('should select country from dropdown', () => {
      cy.get('[data-qa="country"]').select('United States')
      cy.get('[data-qa="country"]').should('have.value', 'United States')
    })
  })

  // Text areas
  describe('Text Areas', () => {
    
    it('should type into text area', () => {
      cy.visit('/contact_us')
      
      cy.get('[data-qa="message"]').type('This is a test message for the contact form.')
      cy.get('[data-qa="message"]').should('have.value', 'This is a test message for the contact form.')
    })

    it('should clear and retype in text area', () => {
      cy.visit('/contact_us')
      
      cy.get('[data-qa="message"]').type('Wrong message')
      cy.get('[data-qa="message"]').clear()
      cy.get('[data-qa="message"]').type('Correct message')
      cy.get('[data-qa="message"]').should('have.value', 'Correct message')
    })

    it('should type multiline text', () => {
      cy.visit('/contact_us')
      
      const multilineText = 'Line 1\nLine 2\nLine 3'
      cy.get('[data-qa="message"]').type(multilineText, { parseSpecialCharSequences: false })
    })
  })

  // Links
  describe('Links', () => {
    
    it('should click link by text', () => {
      cy.contains('a', 'Products').click()
      cy.url().should('include', '/products')
    })

    it('should click link and verify navigation', () => {
      cy.contains('a', 'Cart').click()
      cy.url().should('include', '/view_cart')
    })

    it('should verify link has correct href', () => {
      cy.get('a[href="/products"]').should('have.attr', 'href', '/products')
    })

    it('should verify link opens correct page', () => {
      cy.get('a[href="/test_cases"]').click()
      cy.url().should('include', '/test_cases')
      cy.get('.title').should('contain', 'Test Cases')
    })
  })

  // Images
  describe('Images', () => {
    
    it('should verify image is visible', () => {
      cy.get('.logo img').should('be.visible')
    })

    it('should verify image has alt text', () => {
      cy.get('.logo img').should('have.attr', 'alt', 'Website for automation practice')
    })

    it('should verify image has src attribute', () => {
      cy.get('.logo img').should('have.attr', 'src').and('include', '.png')
    })

    it('should verify product images exist', () => {
      cy.get('.features_items img').first().should('be.visible')
      cy.get('.features_items img').first().should('have.attr', 'src')
    })
  })
})