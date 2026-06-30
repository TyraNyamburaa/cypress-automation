/**
  Locators
  Understanding how Cypress locates elements
  Target: https://automationexercise.com
 */

describe('Locators', () => {

  beforeEach(() => {
    cy.visit('/')
  })

  // cy.get() - Select elements by CSS selector
  describe('cy.get()', () => {
    
    /**
      Purpose: Gets one or more DOM elements by selector
      Syntax: cy.get(selector)
      Returns: A jQuery-wrapped DOM element(s)
     */
    
    it('should get element by ID', () => {
      // IDs are most reliable
      cy.get('#slider-carousel').should('exist')
    })

    it('should get element by class', () => {
      cy.get('.logo').should('be.visible')
    })

    it('should get element by attribute', () => {
      cy.get('[data-qa="login-email"]')  // Note: this is on login page
    })

    it('should get element by combined selectors', () => {
      cy.get('header .logo a').should('have.attr', 'href', '/')
    })

    it('should get multiple elements', () => {
      cy.get('.features_items .col-sm-4').should('have.length.at.least', 1)
    })
  })

  // cy.contains() - Find by text content
  describe('cy.contains()', () => {
    
    /**
      Purpose: Gets DOM element containing specific text
      Syntax: cy.contains(text) or cy.contains(selector, text)
      Returns: First element containing the text
     */
    
    it('should find element by exact text', () => {
      cy.contains('Signup / Login').click()
    })

    it('should find element by partial text', () => {
      cy.contains('Signup').should('exist')
    })

    it('should find element with selector and text', () => {
      cy.contains('h2', 'Features items').should('be.visible')
    })

    it('should use regex for text matching', () => {
      cy.contains(/features/i).should('exist')
    })
  })

  // .find() - Find descendants
  describe('.find()', () => {
    
    /**
      Purpose: Gets descendants of each element in the current set
      Syntax: .find(selector)
      Returns: Descendant elements matching selector
     */
    
    it('should find child elements within a parent', () => {
      cy.get('.features_items')
        .find('.single-products')
        .should('have.length.at.least', 1)
    })

    it('should find links within navigation', () => {
      cy.get('.nav.navbar-nav')
        .find('a')
        .should('have.length.at.least', 5)
    })

    it('should find inputs within a form', () => {
      cy.visit('/login')
      cy.get('.login-form')
        .find('input')
        .should('have.length', 3)  // email, password, button
    })
  })

  // .children() - Get direct children
  describe('.children()', () => {
    
    /**
      Purpose: Gets the direct children of each element
      Syntax: .children(selector) or .children()
      Returns: Only direct children (not all descendants)
     */
    
    it('should get direct children only', () => {
      cy.get('.features_items')
        .children()
        .should('have.length.at.least', 1)
    })

    it('should filter children by selector', () => {
      cy.get('.nav.navbar-nav')
        .children('li')
        .should('have.length.at.least', 5)
    })
  })

  // .parent() - Get parent element
  describe('.parent()', () => {
    
    /**
      Purpose: Gets the parent DOM element of each element
      Syntax: .parent(selector) or .parent()
      Returns: Direct parent element
     */
    
    it('should get parent of an element', () => {
      cy.get('.logo img')
        .parent()
        .should('have.class', 'logo')
    })

    it('should get parent matching selector', () => {
      cy.get('.logo img')
        .parent('a')
        .should('have.attr', 'href', '/')
    })
  })

 // .closest() - Get first ancestor matching selector
  describe('.closest()', () => {
    
    /**
      Purpose: Gets the first ancestor element matching the selector
      Syntax: .closest(selector)
      Returns: First matching ancestor (traverses up the DOM)
     */
    
    it('should find closest ancestor', () => {
      cy.get('.add-to-cart')
        .first()
        .closest('.product-image-wrapper')
        .should('exist')
    })

    it('should find closest form ancestor', () => {
      cy.visit('/login')
      cy.get('[data-qa="login-email"]')
        .closest('form')
        .should('have.class', 'login-form')
    })
  })

  // .eq() - Get element at specific index
  describe('.eq()', () => {
    
    /**
      Purpose: Gets a specific element from a set by index
      Syntax: .eq(index)
      Returns: Element at the specified index (0-based)
     */
    
    it('should get first product', () => {
      cy.get('.features_items .col-sm-4')
        .eq(0)
        .should('be.visible')
    })

    it('should get second product', () => {
      cy.get('.features_items .col-sm-4')
        .eq(1)
        .should('be.visible')
    })

    it('should get last product using negative index', () => {
      cy.get('.features_items .col-sm-4')
        .eq(-1)
        .should('be.visible')
    })
  })

  // .first() - Get first element
  describe('.first()', () => {
    
    /**
      Purpose: Gets the first element in a set
      Syntax: .first()
      Returns: First matching element
     */
    
    it('should get first navigation item', () => {
      cy.get('.nav.navbar-nav li')
        .first()
        .should('contain', 'Home')
    })

    it('should get first product', () => {
      cy.get('.single-products')
        .first()
        .should('be.visible')
    })
  })

  // .last() - Get last element
  describe('.last()', () => {
    
    /**
      Purpose: Gets the last element in a set
      Syntax: .last()
      Returns: Last matching element
     */
    
    it('should get last navigation item', () => {
      cy.get('.nav.navbar-nav li')
        .last()
        .should('be.visible')
    })

    it('should get last product', () => {
      cy.get('.single-products')
        .last()
        .should('be.visible')
    })
  })

  // .within() - Scope to a specific element
  describe('.within()', () => {
    
    /**
      Purpose: Scopes all subsequent cy.get() calls to within this element
      Syntax: .within(callback)
      Returns: Executes callback with scoped subject
     */
    
    it('should scope within login form', () => {
      cy.visit('/login')
      
      cy.get('.login-form').within(() => {
        // All gets are now scoped to .login-form
        cy.get('input[type="email"]').should('exist')
        cy.get('input[type="password"]').should('exist')
        cy.get('button[type="submit"]').should('exist')
      })
    })

    it('should scope within signup form', () => {
      cy.visit('/login')
      
      cy.get('.signup-form').within(() => {
        cy.get('input[type="text"]').should('exist')
        cy.get('input[type="email"]').should('exist')
        cy.get('button[type="submit"]').should('exist')
      })
    })

    it('should scope within a product card', () => {
      cy.get('.features_items .col-sm-4').first().within(() => {
        cy.get('.productinfo').should('exist')
        cy.get('.add-to-cart').should('exist')
      })
    })
  })

  // Locator Best Practices Questions
  describe('Locator Best Practices', () => {
    
    /**
      WHY ARE IDs PREFERRED?
      - IDs are unique by HTML specification
      - Fastest selector for browsers to find
      - Less likely to break with design changes
      - Example: #email, #password, #submit-btn
     */

    it('demonstrates ID selector reliability', () => {
      cy.visit('/login')
      // ID selectors are fast and reliable
      cy.get('#id_gender1').should('exist')
    })

    /**
      WHAT ARE CSS SELECTORS?
      - Patterns used to select elements based on HTML structure
      - Examples: 
        - .class → select by class
        - #id → select by ID
        - tag → select by tag name
        - [attribute] → select by attribute
        - parent > child → direct child
        - ancestor descendant → any descendant
     */

    it('demonstrates various CSS selectors', () => {
      // By tag
      cy.get('header').should('exist')
      
      // By class
      cy.get('.logo').should('exist')
      
      // By attribute
      cy.get('[alt="Website for automation practice"]').should('exist')
      
      // By descendant
      cy.get('header .logo img').should('exist')
      
      // By direct child
      cy.get('.nav > li').should('have.length.at.least', 1)
    })

    /**
      WHAT ARE DATA ATTRIBUTES (data-cy, data-testid)?
      - Custom HTML attributes created specifically for testing
      - Decouple tests from CSS/styling concerns
      - Examples: data-cy="submit-btn", data-testid="user-name"
      - Best practice for test automation
     */

    it('demonstrates data attribute usage (automationexercise uses data-qa)', () => {
      cy.visit('/login')
      // Automation Exercise uses data-qa instead of data-cy
      cy.get('[data-qa="login-email"]').should('exist')
      cy.get('[data-qa="login-password"]').should('exist')
      cy.get('[data-qa="login-button"]').should('exist')
    })

    /**
      WHY ARE LONG CSS SELECTORS DISCOURAGED?
      - Brittle: Break easily with minor DOM changes
      - Hard to read: Difficult to understand what they target
      - Hard to maintain: Changes cascade through tests
      - Slow: Complex selectors take longer to evaluate
      
      BAD: div.container > div.row > div.col-md-6 > form > div.form-group > input[type="email"]
      GOOD: [data-qa="email"] or #email
     */

    it('shows difference between long and short selectors', () => {
      // AVOID: Long chained selectors
      // cy.get('div.container > div.row > div.col-sm-9 > div.shop-menu > ul.nav > li:nth-child(4) > a')
      
      // PREFER: Short, specific selectors
      cy.contains('a', 'Signup / Login').click()
      cy.url().should('include', '/login')
    })
  })
})