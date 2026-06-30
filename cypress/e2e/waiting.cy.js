/**
  Waiting
  Understanding Cypress waiting mechanisms
  Target: https://automationexercise.com
 */

describe('Waiting', () => {

  // Automatic Waiting
  describe('Automatic Waiting', () => {
    
    /**
      AUTOMATIC WAITING:
      Cypress automatically waits for:
      - Elements to exist in the DOM
      - Elements to become visible
      - Elements to be actionable (not disabled, not covered)
      - Animations to complete
      - Assertions to pass
      
      Cypress will retry for up to defaultCommandTimeout (4000ms)
     */

    it('should automatically wait for element to appear', () => {
      cy.visit('/')
      
      // Cypress will automatically wait for this element
      // even if it takes a moment to render
      cy.get('#slider-carousel').should('be.visible')
    })

    it('should automatically wait for navigation', () => {
      cy.visit('/')
      cy.contains('Products').click()
      
      // No explicit wait needed - Cypress waits for the new page
      cy.get('.features_items').should('be.visible')
    })
  })

  // Retry-ability
  describe('Retry-ability', () => {
    
    /**
      RETRY-ABILITY:
      Cypress commands and assertions automatically retry:
      - If element not found → retry
      - If assertion fails → retry
      - If element not visible → retry
      - Until timeout or assertion passes
      
      This eliminates flaky tests from timing issues
     */

    it('should retry until assertion passes', () => {
      cy.visit('/products')
      
      // This will keep retrying until the element is visible
      // or until the default timeout is reached
      cy.get('.features_items')
        .should('be.visible')
        .and('contain', 'Features items')
    })

    it('should retry chained assertions', () => {
      cy.visit('/')
      
      // All these assertions retry together
      cy.get('.logo')
        .should('be.visible')
        .and('have.attr', 'href', '/')
    })
  })

  // cy.wait()
  describe('cy.wait()', () => {
    
    /**
      cy.wait() USAGE:
      - cy.wait(time) - Wait for specific milliseconds (AVOID!)
      - cy.wait(alias) - Wait for aliased route (PREFERRED!)
     */

    it('should wait for aliased API call (GOOD)', () => {
      // Set up alias before action that triggers the call
      cy.intercept('GET', '**/api/productsList').as('getProducts')
      
      cy.visit('/products')
      
      // Wait for the API call to complete
      cy.wait('@getProducts').then((interception) => {
        expect(interception.response.statusCode).to.equal(200)
      })
    })

    it('should wait with hardcoded time (BAD PRACTICE - for demo only)', () => {
      cy.visit('/')
      
      // BAD PRACTICE: This is what NOT to do
      // cy.wait(5000)  // Arbitrary wait
      
      // INSTEAD: Use assertions that Cypress will retry
      cy.get('.logo').should('be.visible')
    })
  })

  // Waiting for API Requests
  describe('Waiting for API Requests', () => {
    
    it('should wait for API request using intercept', () => {
      // Intercept the request
      cy.intercept('GET', '**/api/productsList').as('productsApi')
      
      cy.visit('/products')
      
      // Wait for the specific request
      cy.wait('@productsApi', { timeout: 15000 })
      
      // Verify response
      cy.get('@productsApi').its('response.statusCode').should('eq', 200)
    })

    it('should wait for multiple API requests', () => {
      cy.intercept('GET', '**/api/brandsList').as('brands')
      cy.intercept('GET', '**/api/categoriesList').as('categories')
      
      cy.visit('/')
      
      // Wait for both requests
      cy.wait(['@brands', '@categories'], { timeout: 15000 })
    })
  })

  // Waiting for Page Loading
  describe('Waiting for Page Loading', () => {
    
    it('should wait for page load by asserting on elements', () => {
      cy.visit('/')
      
      // Assert on elements that indicate page is loaded
      cy.get('.logo').should('be.visible')
      cy.get('.nav.navbar-nav').should('be.visible')
      cy.get('footer').should('be.visible')
    })

    it('should wait for specific content to load', () => {
      cy.visit('/products')
      
      // Wait for products to be loaded
      cy.get('.features_items .single-products', { timeout: 15000 })
        .should('have.length.at.least', 1)
    })

    it('should use custom timeout for slow elements', () => {
      cy.visit('/')
      
      // Increase timeout for specific element
      cy.get('.features_items', { timeout: 20000 }).should('be.visible')
    })
  })

  // Best Practices
  describe('Waiting Best Practices', () => {
    
    /**
      WHY IS cy.wait(5000) CONSIDERED BAD PRACTICE?
      
      1. WASTEFUL: If element appears in 500ms, you still wait 5000ms
      2. FLAKY: If element takes 5001ms, test fails
      3. SLOW: Adds unnecessary time to test suite
      4. BRITTLE: Different environments may have different speeds
      5. NO REAL VERIFICATION: Doesn't verify anything actually loaded
      
      WHAT IS A BETTER ALTERNATIVE?
      
      1. ASSERTIONS: cy.get().should('be.visible') - Cypress retries automatically
      2. INTERCEPTS: cy.wait('@alias') - Wait for specific network requests
      3. CUSTOM TIMEOUTS: cy.get('selector', { timeout: 10000 }) - For slow elements
      4. EXIST CHECKS: cy.get().should('exist') - For DOM existence
     */

    it('BAD: Using hardcoded wait', () => {
      cy.visit('/')
      // BAD - Don't do this!
      // cy.wait(3000)
      cy.log('NEVER use cy.wait() with hardcoded times')
    })

    it('GOOD: Using assertions for waiting', () => {
      cy.visit('/')
      // GOOD - Cypress will retry until this passes or times out
      cy.get('.logo').should('be.visible')
    })

    it('GOOD: Using intercepts for API waiting', () => {
      cy.intercept('GET', '**/*').as('anyRequest')
      cy.visit('/')
      cy.wait('@anyRequest')
    })

    it('GOOD: Using increased timeout for slow elements', () => {
      cy.visit('/products')
      cy.get('.features_items', { timeout: 15000 }).should('be.visible')
    })
  })
})