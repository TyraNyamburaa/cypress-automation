/**
  Browser Interactions
  Target: https://automationexercise.com
 */

describe('Browser Interactions', () => {

  beforeEach(() => {
    cy.visit('/')
  })

  // Browser Back
  describe('Browser Back', () => {
    
    it('should navigate back', () => {
      // Navigate to a page
      cy.visit('/products')
      cy.url().should('include', '/products')
      
      // Go back
      cy.go('back')
      cy.url().should('not.include', '/products')
    })

    it('should navigate back using cy.go(-1)', () => {
      cy.visit('/login')
      cy.url().should('include', '/login')
      
      cy.go(-1)  // Same as 'back'
      cy.url().should('not.include', '/login')
    })
  })

  // Browser Forward
  describe('Browser Forward', () => {
    
    it('should navigate forward', () => {
      cy.visit('/login')
      cy.go('back')
      cy.url().should('not.include', '/login')
      
      cy.go('forward')
      cy.url().should('include', '/login')
    })

    it('should navigate forward using cy.go(1)', () => {
      cy.visit('/products')
      cy.go('back')
      cy.go(1) 
      cy.url().should('include', '/products')
    })
  })

  // Reload
  describe('Reload', () => {
    
    it('should reload the page', () => {
      cy.get('.logo').should('be.visible')
      
      // Reload page
      cy.reload()
      
      // Verify page still works after reload
      cy.get('.logo').should('be.visible')
    })
  })

  // Open a new tab
    describe('Open a New Tab (How Cypress Handles This)', () => {

    it('should handle links that would open in new tab - method 1', () => {
      // Remove target attribute to prevent new tab
      cy.get('a[target="_blank"]').first().then(($link) => {
        const href = $link.attr('href')
        
        // Visit the URL directly instead of opening new tab
        cy.visit(href)
        
        // Verify we're on the right page
        cy.url().should('include', href)
      })
    })

    it('should handle links that would open in new tab - method 2', () => {
      // Invoke jQuery to remove target attribute
      cy.get('a[target="_blank"]').first().invoke('removeAttr', 'target').click()
    })
  })

  // Browser alerts
  describe('Browser Alerts', () => {

    it('should handle browser alert', () => {
      cy.visit('/contact_us')
      
      // Set up alert listener BEFORE triggering it
      cy.on('window:alert', (str) => {
        cy.log(`Alert text: ${str}`)
        expect(str).to.include('Success')
      })
      
      // Fill form and submit
      cy.get('[data-qa="name"]').type('Test User')
      cy.get('[data-qa="email"]').type('test@example.com')
      cy.get('[data-qa="subject"]').type('Subject')
      cy.get('[data-qa="message"]').type('Message')
      cy.get('[data-qa="submit-button"]').click()
    })

    it('should stub window.alert for testing', () => {
      const alertStub = cy.stub()
      
      cy.on('window:alert', alertStub)
      
      cy.log('Use cy.stub() to capture alert calls for assertion')
    })
  })

  // Confirmation dialogs
  describe('Confirmation Dialogs', () => {

    it('should accept confirmation dialog', () => {
      // Automatically accept the confirmation
      cy.on('window:confirm', () => true)
      
      cy.log('Returning true accepts the confirmation dialog')
    })

    it('should cancel confirmation dialog', () => {
      // Automatically cancel the confirmation
      cy.on('window:confirm', () => false)
      
      cy.log('Returning false cancels the confirmation dialog')
    })

    it('should assert on confirmation text', () => {
      cy.on('window:confirm', (str) => {
        expect(str).to.include('Are you sure')
        return true  // Accept
      })
      
      cy.log('You can assert on the confirmation message text')
    })
  })

  // Prompt dialogs
  describe('Prompt Dialogs', () => {

    it('should handle prompt dialog using window stub', () => {
      cy.window().then((win) => {
        // Stub the prompt function
        cy.stub(win, 'prompt').returns('Test input value')
      })
      
      cy.log('Use cy.stub() on window.prompt to handle prompt dialogs')
    })

    it('should cancel prompt dialog', () => {
      cy.window().then((win) => {
        cy.stub(win, 'prompt').returns(null)  // null = cancel
      })
      
      cy.log('Return null to simulate canceling the prompt')
    })
  })

  // Browser navigation workflow
  describe('Browser navigation', () => {
    
    it('should demonstrate back/forward/reload workflow', () => {
      // Start at home
      cy.url().should('include', 'automationexercise.com')
      
      // Navigate to products
      cy.visit('/products')
      cy.url().should('include', '/products')
      
      // Navigate to cart
      cy.visit('/view_cart')
      cy.url().should('include', '/view_cart')
      
      // Go back to products
      cy.go('back')
      cy.url().should('include', '/products')
      
      // Go back to home
      cy.go('back')
      cy.url().should('not.include', '/products')
      
      // Go forward to products
      cy.go('forward')
      cy.url().should('include', '/products')
      
      // Go forward to cart
      cy.go('forward')
      cy.url().should('include', '/view_cart')
      
      // Reload current page
      cy.reload()
      cy.url().should('include', '/view_cart')
    })
  })
})