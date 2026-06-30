/**
  Mini Project
  Complete automation scenario on Automation Exercise
  Target: https://automationexercise.com
 */

describe('Mini Project - Automation Exercise', () => {
  
  const timestamp = Date.now()
  const userData = {
    name: `MiniProject${timestamp}`,
    email: `mini${timestamp}@example.com`,
    password: 'MiniPass123!',
    title: 'Mr',
    firstName: 'Mini',
    lastName: `Project${timestamp}`,
    company: 'Mini Project Corp',
    address: '789 Project Avenue',
    address2: 'Floor 10',
    country: 'United States',
    state: 'New York',
    city: 'New York City',
    zipcode: '10001',
    mobileNumber: '5559876543',
    day: '20',
    month: 'June',
    year: '1992'
  }

  // Hook: Run before each test
  beforeEach(() => {
    cy.visit('/')
    // Verify homepage is loaded
    cy.get('.logo').should('be.visible')
  })

  // Test 1: Visit the website
  it('Step 1: Visit the website and verify homepage', () => {
    // ASSERTION 1: Verify URL
    cy.url().should('include', 'automationexercise.com')
    
    // ASSERTION 2: Verify title
    cy.title().should('include', 'Automation Exercise')
    
    // ASSERTION 3: Verify key elements exist
    cy.get('.logo').should('be.visible')
    cy.get('.nav.navbar-nav').should('be.visible')
    cy.get('footer').should('exist')
  })

  // Test 2: Fill out a form (Registration)
  it('Step 2: Fill out the registration form', () => {
    // Navigate to signup
    cy.contains('a', 'Signup / Login').click()
    cy.url().should('include', '/login')
    
    // Fill initial signup form
    cy.get('[data-qa="signup-name"]').type(userData.name)
    cy.get('[data-qa="signup-email"]').type(userData.email)
    cy.get('[data-qa="signup-button"]').click()
    
    // Verify on account creation page
    cy.get('h2.title').should('contain', 'Enter Account Information')
    
    // Fill account information
    cy.get(`#id_gender${userData.title === 'Mr' ? '1' : '2'}`).check()
    cy.get('[data-qa="password"]').type(userData.password)
    cy.get('[data-qa="days"]').select(userData.day)
    cy.get('[data-qa="months"]').select(userData.month)
    cy.get('[data-qa="years"]').select(userData.year)
    
    // Fill address information
    cy.get('[data-qa="first_name"]').type(userData.firstName)
    cy.get('[data-qa="last_name"]').type(userData.lastName)
    cy.get('[data-qa="company"]').type(userData.company)
    cy.get('[data-qa="address"]').type(userData.address)
    cy.get('[data-qa="address2"]').type(userData.address2)
    cy.get('[data-qa="country"]').select(userData.country)
    cy.get('[data-qa="state"]').type(userData.state)
    cy.get('[data-qa="city"]').type(userData.city)
    cy.get('[data-qa="zipcode"]').type(userData.zipcode)
    cy.get('[data-qa="mobile_number"]').type(userData.mobileNumber)
    
    // Submit
    cy.get('[data-qa="create-account"]').click()
    
    // ASSERTION 4: Verify account created
    cy.get('h2.title.text-center').should('contain', 'Account Created!')
  })

  // Test 3: Select values from a dropdown
  it('Step 3: Select values from dropdowns', () => {
    cy.visit('/login')
    
    // Fill initial signup
    cy.get('[data-qa="signup-name"]').type(`Dropdown${timestamp}`)
    cy.get('[data-qa="signup-email"]').type(`dropdown${timestamp}@example.com`)
    cy.get('[data-qa="signup-button"]').click()
    
    // Select from day dropdown
    cy.get('[data-qa="days"]').select('25')
    cy.get('[data-qa="days"]').should('have.value', '25')
    
    // Select from month dropdown
    cy.get('[data-qa="months"]').select('December')
    cy.get('[data-qa="months"]').should('have.value', '12')
    
    // Select from year dropdown
    cy.get('[data-qa="years"]').select('2000')
    cy.get('[data-qa="years"]').should('have.value', '2000')
    
    // Select from country dropdown
    cy.get('[data-qa="country"]').select('Canada')
    cy.get('[data-qa="country"]').should('have.value', 'Canada')
    
    // ASSERTION 5: Verify all dropdowns have correct values
    cy.get('[data-qa="days"]').should('have.value', '25')
    cy.get('[data-qa="months"]').should('have.value', '12')
    cy.get('[data-qa="years"]').should('have.value', '2000')
    cy.get('[data-qa="country"]').should('have.value', 'Canada')
  })

  // Test 4: Check and uncheck checkboxes
  it('Step 4: Check and uncheck checkboxes', () => {
    cy.visit('/login')
    
    cy.get('[data-qa="signup-name"]').type(`Checkbox${timestamp}`)
    cy.get('[data-qa="signup-email"]').type(`checkbox${timestamp}@example.com`)
    cy.get('[data-qa="signup-button"]').click()
    
    // Check newsletter
    cy.get('#newsletter').check()
    cy.get('#newsletter').should('be.checked')
    
    // Check optin
    cy.get('#optin').check()
    cy.get('#optin').should('be.checked')
    
    // Uncheck newsletter
    cy.get('#newsletter').uncheck()
    cy.get('#newsletter').should('not.be.checked')
    
    // Verify optin is still checked
    cy.get('#optin').should('be.checked')
    
    // Re-check newsletter
    cy.get('#newsletter').check()
    cy.get('#newsletter').should('be.checked')
  })

  // Test 5: Select radio buttons
  it('Step 5: Select radio buttons', () => {
    cy.visit('/login')
    
    cy.get('[data-qa="signup-name"]').type(`Radio${timestamp}`)
    cy.get('[data-qa="signup-email"]').type(`radio${timestamp}@example.com`)
    cy.get('[data-qa="signup-button"]').click()
    
    // Select Mr
    cy.get('#id_gender1').check()
    cy.get('#id_gender1').should('be.checked')
    cy.get('#id_gender2').should('not.be.checked')
    
    // Switch to Mrs
    cy.get('#id_gender2').check()
    cy.get('#id_gender2').should('be.checked')
    cy.get('#id_gender1').should('not.be.checked')
    
    // Switch back to Mr
    cy.get('#id_gender1').check()
    cy.get('#id_gender1').should('be.checked')
    cy.get('#id_gender2').should('not.be.checked')
  })

  // Test 6: Upload a file
  it('Step 6: Upload a file', () => {
    cy.visit('/contact_us')
    
    // Fill the contact form
    cy.get('[data-qa="name"]').type('File Upload Test')
    cy.get('[data-qa="email"]').type('file@example.com')
    cy.get('[data-qa="subject"]').type('Testing File Upload')
    cy.get('[data-qa="message"]').type('Please find attached test file.')
    
    // Upload file
    cy.get('input[name="upload_file"]').selectFile({
      contents: Cypress.Buffer.from('Mini Project File Upload Test Content'),
      fileName: 'mini-project-test.txt',
      mimeType: 'text/plain'
    })
    
    // Handle alert and submit
    cy.on('window:alert', () => true)
    cy.get('[data-qa="submit-button"]').click()
    
    // Verify success
    cy.get('.status.alert-success').should('be.visible')
  })

  // Test 7: Scroll to a hidden element
  it('Step 7: Scroll to a hidden element', () => {
    cy.visit('/products')
    
    // Scroll to bottom where footer is initially hidden
    cy.get('footer').scrollIntoView()
    
    // Verify footer is now visible
    cy.get('footer').should('be.visible')
    
    // Verify specific footer content
    cy.get('.footer-widget').should('be.visible')
    
    // Scroll back up
    cy.scrollTo('top')
    cy.get('.logo').should('be.visible')
  })

  // Test 8: Verify a success message (using contact form)
  it('Step 8: Verify a success message', () => {
    cy.visit('/contact_us')
    
    // Fill and submit contact form
    cy.get('[data-qa="name"]').type('Success Test')
    cy.get('[data-qa="email"]').type('success@example.com')
    cy.get('[data-qa="subject"]').type('Success Verification')
    cy.get('[data-qa="message"]').type('Testing success message verification.')
    
    // Handle alert
    cy.on('window:alert', () => true)
    
    // Submit
    cy.get('[data-qa="submit-button"]').click()
    
    // ASSERTION 6: Verify success message
    cy.get('.status.alert-success')
      .should('be.visible')
      .and('contain', 'Success!')
      .and('contain', 'Your details have been submitted successfully')
  })

  // Test 9: Complete end-to-end workflow
  it('Step 9: Complete end-to-end user workflow', () => {
    // 1. Visit homepage
    cy.url().should('include', 'automationexercise.com')
    
    // 2. Navigate to products
    cy.contains('Products').click()
    cy.url().should('include', '/products')
    
    // 3. View first product
    cy.get('.features_items .choose').first().click()
    cy.get('.product-information h2').should('be.visible')
    
    // 4. Add to cart
    cy.get('.cart').click()
    cy.get('.modal-title').should('contain', 'Added!')
    cy.get('.modal-footer .btn-success').click()
    
    // 5. View cart
    cy.get('.cart-menu').click()
    cy.url().should('include', '/view_cart')
    
    // 6. Verify item in cart
    cy.get('#cart_info_table tbody tr').should('have.length.at.least', 1)
    
    // 7. Proceed to checkout (if logged in, otherwise shows login)
    cy.get('.btn-checkout').click()
    
    // Verify we're on checkout or login page
    cy.url().should('satisfy', (url) => {
      expect(url).to.match(/(checkout|login)/)
    })
  })
})

// Bonus: Using before() hook for one-time setup
describe('Mini Project with before() Hook', () => {
  
  let homePageLoaded = false

  before(() => {
    // One-time setup: Verify site is accessible
    cy.request('/').then((response) => {
      expect(response.status).to.equal(200)
      homePageLoaded = true
    })
  })

  beforeEach(() => {
    cy.visit('/')
  })

  it('should confirm site was accessible during setup', () => {
    expect(homePageLoaded).to.be.true
    cy.get('.logo').should('be.visible')
  })

  it('should verify navigation works after setup', () => {
    cy.contains('Products').click()
    cy.url().should('include', '/products')
    cy.get('.features_items').should('be.visible')
  })
})