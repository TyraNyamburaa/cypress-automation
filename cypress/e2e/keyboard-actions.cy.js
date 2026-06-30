/**
  Keyboard Actions - Simulating keyboard input
  Target: https://automationexercise.com
 */

describe('Keyboard Actions', () => {

  beforeEach(() => {
    cy.visit('/login')
  })

  // Enter
  it('Submit form or move to next line', () => {
    // Type email and press Enter to submit
    cy.get('[data-qa="login-email"]').type('test@example.com{enter}')
    
    // Verify we're still on login (password required)
    cy.url().should('include', '/login')
  })

  // Tab
  it('Tab - Move to next focusable element', () => {
    // Type in email field and tab to password
    cy.get('[data-qa="login-email"]').type('test@example.com{tab}')
    
    // Verify focus moved to password field (it will have the value we're about to type)
    cy.focused().should('have.attr', 'data-qa', 'login-password')
  })

  // Escape
  it('Escape - Close modal or cancel action', () => {
    // Add a product to cart to trigger modal
    cy.visit('/products')
    cy.get('.add-to-cart').first().click()
    
    // Modal should be visible
    cy.get('.modal-title').should('be.visible')
    
    // Press Escape to close modal
    cy.get('body').type('{esc}')
  })

  // Arrow Up
   it('Arrow Up - Navigate up in lists or scroll', () => {
    // Type in a field and use arrow up
    cy.get('[data-qa="signup-name"]').type('{upArrow}')
    
    // Note: Arrow keys work best with contenteditable or specific widgets
    cy.log('Arrow Up: {upArrow}')
  })

  // Arrow Down
  it('Navigate down in lists or scroll', () => {
    // Type in a field and use arrow down
    cy.get('[data-qa="signup-name"]').type('{downArrow}')
    
    cy.log('Arrow Down: {downArrow}')
  })

  // Arrow Left
  it('Arrow Left - Move cursor left', () => {
    cy.get('[data-qa="signup-name"]').type('Test{leftArrow}{leftArrow}X')
    
    // The X should be inserted 2 characters from the end
    cy.get('[data-qa="signup-name"]').should('have.value', 'TeXst')
  })

  // Arrow Right
  it('Arrow Right - Move cursor right', () => {
    cy.get('[data-qa="signup-name"]').type('Test{leftArrow}{leftArrow}{rightArrow}X')
    
    cy.get('[data-qa="signup-name"]').should('have.value', 'TesXt')
  })

  // Delete
   it('Delete - Delete character after cursor', () => {
    cy.get('[data-qa="signup-name"]').type('Test{leftArrow}{del}')
    
    // Should delete the 't' at the end
    cy.get('[data-qa="signup-name"]').should('have.value', 'Tes')
  })

  // Backspace
  it('Backspace - Delete character before cursor', () => {
    cy.get('[data-qa="signup-name"]').type('Test{backspace}')
    
    // Should delete the 't' at the end
    cy.get('[data-qa="signup-name"]').should('have.value', 'Tes')
  })

  // Combination Keys
  describe('Combination Keys', () => {
    
    it('Select all', () => {
      cy.get('[data-qa="signup-name"]').type('Test Text')
      cy.get('[data-qa="signup-name"]').type('{ctrl}a')
      cy.get('[data-qa="signup-name"]').type('{del}')  // Delete selected text
      cy.get('[data-qa="signup-name"]').should('have.value', '')
    })

    it('Copy and Paste', () => {
      cy.get('[data-qa="signup-name"]').type('Test Text')
      cy.get('[data-qa="signup-name"]').type('{ctrl}a')
      cy.get('[data-qa="signup-name"]').type('{ctrl}c')  
    })

    it('Move to start/end of field', () => {
      cy.get('[data-qa="signup-name"]').type('Test{home}Start ')
      cy.get('[data-qa="signup-name"]').should('have.value', 'Start Test')
      
      cy.get('[data-qa="signup-name"]').type('{end} End')
      cy.get('[data-qa="signup-name"]').should('have.value', 'Start Test End')
    })
  })

  // Special Characters Reference
  describe('Keyboard Special Characters Reference', () => {
    
    it('should demonstrate all special key syntax', () => {
      cy.log('{enter} - Enter key')
      cy.log('{tab} - Tab key')
      cy.log('{esc} or {escape} - Escape key')
      cy.log('{upArrow} - Up arrow')
      cy.log('{downArrow} - Down arrow')
      cy.log('{leftArrow} - Left arrow')
      cy.log('{rightArrow} - Right arrow')
      cy.log('{del} or {delete} - Delete key')
      cy.log('{backspace} - Backspace key')
      cy.log('{home} - Home key')
      cy.log('{end} - End key')
      cy.log('{ctrl} - Control key (combine with others)')
      cy.log('{alt} - Alt key')
      cy.log('{shift} - Shift key')
      cy.log('{meta} - Meta/Command key')
      
      // This test always passes - just documentation
      expect(true).to.be.true
    })
  })
})