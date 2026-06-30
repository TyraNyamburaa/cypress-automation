/**
  Tables
  Target: https://automationexercise.com 
 */

describe('Tables', () => {
  
  describe('Cart Table', () => {
    
    beforeEach(() => {
      // Add a product to cart first
      cy.visit('/products')
      cy.get('.add-to-cart').first().click()
      cy.get('.modal-footer .btn-success').click()
      cy.visit('/view_cart')
    })

    it('should count cart items (rows)', () => {
      // Count the number of cart items
      cy.get('#cart_info_table tbody tr')
        .should('have.length.at.least', 1)
        .then(($rows) => {
          cy.log(`Number of cart items: ${$rows.length}`)
        })
    })

    it('should count columns in cart table', () => {
      // Count columns by checking th elements
      cy.get('#cart_info_table thead th')
        .should('have.length', 6)
        .then(($cols) => {
          cy.log(`Number of columns: ${$cols.length}`)
        })
    })

    it('should read data from a cart row', () => {
      cy.get('#cart_info_table tbody tr').first().within(() => {
        // Get item description
        cy.get('.cart_description p').invoke('text').then((text) => {
          cy.log(`Product name: ${text}`)
        })
        
        // Get price
        cy.get('.cart_price p').invoke('text').then((price) => {
          cy.log(`Price: ${price}`)
        })
        
        // Get quantity
        cy.get('.cart_quantity button').invoke('text').then((qty) => {
          cy.log(`Quantity: ${qty}`)
        })
        
        // Get total
        cy.get('.cart_total p').invoke('text').then((total) => {
          cy.log(`Total: ${total}`)
        })
      })
    })

    it('should click delete button inside a row', () => {
      // Verify item exists
      cy.get('#cart_info_table tbody tr').should('have.length.at.least', 1)
      
      // Click delete button
      cy.get('#cart_info_table .cart_quantity_delete').first().click()
      
      // Verify item is removed
      cy.get('#empty-cart').should('be.visible')
      cy.get('#empty-cart p').should('contain', 'Your cart is empty!')
    })

    it('should verify cart table contents', () => {
      // Verify table header
      cy.get('#cart_info_table thead').within(() => {
        cy.get('th').eq(0).should('contain', 'Item')
        cy.get('th').eq(1).should('contain', 'Description')
        cy.get('th').eq(2).should('contain', 'Price')
        cy.get('th').eq(3).should('contain', 'Quantity')
        cy.get('th').eq(4).should('contain', 'Total')
        cy.get('th').eq(5).should('contain', '')
      })
    })
  })
});