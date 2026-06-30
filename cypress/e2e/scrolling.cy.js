/**
 * Scrolling
 * Target: https://automationexercise.com
 */

describe('Scrolling', () => {

  // Scroll to the bottom of a page
  it('should scroll to the bottom of a page', () => {
    cy.visit('/products')
    
    // Using scrollTo with 'bottom'
    cy.scrollTo('bottom')
    
    // Verify we can see footer
    cy.get('footer').should('be.visible')
  })

  it('should scroll to bottom with duration', () => {
    cy.visit('/products')
    
    // Scroll to bottom with animation duration
    cy.scrollTo('bottom', { duration: 1000 })
    
    cy.get('footer').should('be.visible')
  })

  // Scroll to the top
  it('should scroll to the top', () => {
    cy.visit('/products')
    
    // First scroll to bottom
    cy.scrollTo('bottom')
    
    // Then scroll back to top
    cy.scrollTo('top')
    
    // Verify header is visible
    cy.get('header').should('be.visible')
    cy.get('.logo').should('be.visible')
  })

  // Scroll to a specific element
  it('should scroll to a specific element using scrollIntoView', () => {
    cy.visit('/products')
    
    // Scroll to footer
    cy.get('footer').scrollIntoView()
    cy.get('footer').should('be.visible')
  })

  it('should scroll to a specific element using scrollTo with element', () => {
    cy.visit('/products')
    
    // Scroll until element is at top
    cy.get('footer').scrollTo('top')
    cy.get('footer').should('be.visible')
  })

  it('should scroll to specific product', () => {
    cy.visit('/products')
    
    // Get the last product and scroll to it
    cy.get('.features_items .single-products').last().scrollIntoView()
    cy.get('.features_items .single-products').last().should('be.visible')
  })

  // Verify the element becomes visible
  it('should verify element becomes visible after scrolling', () => {
    cy.visit('/products')
    
    // Scroll to make it visible
    cy.get('footer').scrollIntoView()
    
    // Now verify it's visible
    cy.get('footer').should('be.visible')
    
    // Also verify a specific element within footer
    cy.get('.footer-widget').should('be.visible')
  })

  it('should scroll and interact with element', () => {
    cy.visit('/products')
    
    // Scroll to a specific product
    cy.get('.features_items .single-products').eq(5).scrollIntoView()
    
    // Now interact with it
    cy.get('.features_items .single-products').eq(5)
      .find('.add-to-cart')
      .should('be.visible')
  })
})