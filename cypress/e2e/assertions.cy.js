/**
  Assertions Practice
  Practicing various assertion types
  Target: https://automationexercise.com
 */

describe('Assertions Practice', () => {

  beforeEach(() => {
    cy.visit('/')
  })

  // be.visible
  it('be.visible - Element is visible on page', () => {
    cy.get('.logo').should('be.visible')
    cy.get('.nav.navbar-nav').should('be.visible')
    cy.get('#slider-carousel').should('be.visible')
  })

 // exist
  it('exist - Element exists in DOM (may not be visible)', () => {
    cy.get('.logo').should('exist')
    cy.get('footer').should('exist')
    // Element might exist but be hidden
    cy.get('head').should('exist')
  })

  // contain
  it('contain - Element contains specific text', () => {
    cy.get('.logo').should('contain', 'Automation Exercise')
    cy.get('.nav.navbar-nav').should('contain', 'Home')
    cy.get('h2').first().should('contain', 'Features items')
  })

  // have.text
  it('have.text - Element has exact text', () => {
    cy.get('.logo a').should('have.text', 'Automation Exercise')
    
    // have.text checks exact text including whitespace
    // contain is more forgiving for partial matches
  })

  // have.value
  it('have.value - Input has specific value', () => {
    cy.visit('/login')
    
    cy.get('[data-qa="login-email"]').type('test@example.com')
    cy.get('[data-qa="login-email"]').should('have.value', 'test@example.com')
    
    cy.get('[data-qa="login-password"]').type('password123')
    cy.get('[data-qa="login-password"]').should('have.value', 'password123')
  })

  // have.length
  it('have.length - Collection has specific number of elements', () => {
    // Navigation items
    cy.get('.nav.navbar-nav > li').should('have.length.at.least', 5)
    
    // Products
    cy.get('.features_items .single-products').should('have.length.at.least', 1)
  })

  // be.enabled
  it('be.enabled - Element is enabled/interactable', () => {
    cy.visit('/login')
    
    cy.get('[data-qa="login-email"]').should('be.enabled')
    cy.get('[data-qa="login-password"]').should('be.enabled')
    cy.get('[data-qa="login-button"]').should('be.enabled')
  })

  // be.disabled
  it('be.disabled - Element is disabled', () => {
    // This would be used for elements that are intentionally disabled
    // Many sites don't have disabled elements visible by default
    // Here we demonstrate the syntax
    
    cy.get('body').then(($body) => {
      if ($body.find('input:disabled').length > 0) {
        cy.get('input:disabled').first().should('be.disabled')
      } else {
        cy.log('No disabled inputs found on this page')
      }
    })
  })

  // be.checked
  it('be.checked - Checkbox/radio is checked', () => {
    cy.visit('/login')
    
    // Navigate to signup
    cy.get('[data-qa="signup-name"]').type('Test User')
    cy.get('[data-qa="signup-email"]').type('testchecked@example.com')
    cy.get('[data-qa="signup-button"]').click()
    
    // Check a radio button
    cy.get('#id_gender1').check()
    cy.get('#id_gender1').should('be.checked')
    
    // Verify other option is not checked
    cy.get('#id_gender2').should('not.be.checked')
    
    // Check a checkbox
    cy.get('#newsletter').check()
    cy.get('#newsletter').should('be.checked')
  })

  // have.attr
  it('have.attr - Element has specific attribute', () => {
    // Check href attribute
    cy.get('.logo a').should('have.attr', 'href', '/')
    
    // Check alt attribute on image
    cy.get('.logo img').should('have.attr', 'alt', 'Website for automation practice')
    
    // Check that attribute exists (without checking value)
    cy.get('.logo img').should('have.attr', 'src')
    
    // Check type attribute
    cy.visit('/login')
    cy.get('[data-qa="login-email"]').should('have.attr', 'type', 'email')
    cy.get('[data-qa="login-password"]').should('have.attr', 'type', 'password')
  })

  // Combining multiple assertions
  it('should combine multiple assertions', () => {
    cy.get('.logo a')
      .should('be.visible')
      .and('have.attr', 'href', '/')
      .and('contain', 'Automation Exercise')
      .and('exist')
  })

  // Negative assertions
  it('should use negative assertions', () => {
    cy.get('.logo').should('not.be.hidden')
    cy.get('.logo').should('not.have.class', 'non-existent-class')
    cy.get('.logo').should('not.have.attr', 'data-nonexistent')
  })

  // Chaining assertions with expect
  it('should use expect for complex assertions', () => {
    cy.get('.nav.navbar-nav > li').then(($items) => {
      expect($items.length).to.be.at.least(5)
      expect($items.first().text()).to.include('Home')
    })
    
    cy.title().then((title) => {
      expect(title).to.be.a('string')
      expect(title).to.include('Automation')
      expect(title.length).to.be.above(10)
    })
  })
})