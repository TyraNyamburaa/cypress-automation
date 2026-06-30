/**
  Automating form submission
  Target: https://automationexercise.com
 */

describe('Forms', () => {

  const timestamp = Date.now()
  const formData = {
    name: `TestUser${timestamp}`,
    email: `testuser${timestamp}@example.com`,
    password: 'TestPass123!',
    title: 'Mr',
    firstName: 'Test',
    lastName: `User${timestamp}`,
    company: 'Test Company Inc.',
    address: '123 Automation Street',
    address2: 'Suite 456',
    country: 'United States',
    state: 'California',
    city: 'Los Angeles',
    zipcode: '90001',
    mobileNumber: '5551234567',
    day: '15',
    month: 'March',
    year: '1995'
  }

  beforeEach(() => {
    cy.visit('/login')
  })

  it('should fill out and submit the registration form completely', () => {
    // Navigate to signup page
    cy.get('[data-qa="signup-name"]').type(formData.name)
    cy.get('[data-qa="signup-email"]').type(formData.email)
    cy.get('[data-qa="signup-button"]').click()
    
    // Verify we're on account creation page
    cy.get('h2.title').should('contain', 'Enter Account Information')
    
    // ACCOUNT INFORMATION SECTION 
    
    // Title 
    cy.get(`#id_gender${formData.title === 'Mr' ? '1' : '2'}`).check()
    cy.get(`#id_gender${formData.title === 'Mr' ? '1' : '2'}`).should('be.checked')
    
    // Password
    cy.get('[data-qa="password"]').type(formData.password)
    cy.get('[data-qa="password"]').should('have.value', formData.password)
    
    // Date of Birth 
    cy.get('[data-qa="days"]').select(formData.day)
    cy.get('[data-qa="days"]').should('have.value', formData.day)
    
    cy.get('[data-qa="months"]').select(formData.month)
    cy.get('[data-qa="months"]').should('have.value', '3')
    
    cy.get('[data-qa="years"]').select(formData.year)
    cy.get('[data-qa="years"]').should('have.value', formData.year)
    
    // Checkboxes
    cy.get('#newsletter').check()
    cy.get('#newsletter').should('be.checked')
    
    cy.get('#optin').check()
    cy.get('#optin').should('be.checked')
    
    //ADDRESS INFORMATION SECTION
    
    // First Name
    cy.get('[data-qa="first_name"]').type(formData.firstName)
    cy.get('[data-qa="first_name"]').should('have.value', formData.firstName)
    
    // Last Name
    cy.get('[data-qa="last_name"]').type(formData.lastName)
    cy.get('[data-qa="last_name"]').should('have.value', formData.lastName)
    
    // Company
    cy.get('[data-qa="company"]').type(formData.company)
    cy.get('[data-qa="company"]').should('have.value', formData.company)
    
    // Address Line 1
    cy.get('[data-qa="address"]').type(formData.address)
    cy.get('[data-qa="address"]').should('have.value', formData.address)
    
    // Address Line 2
    cy.get('[data-qa="address2"]').type(formData.address2)
    cy.get('[data-qa="address2"]').should('have.value', formData.address2)
    
    // Country
    cy.get('[data-qa="country"]').select(formData.country)
    cy.get('[data-qa="country"]').should('have.value', formData.country)
    
    // State
    cy.get('[data-qa="state"]').type(formData.state)
    cy.get('[data-qa="state"]').should('have.value', formData.state)
    
    // City
    cy.get('[data-qa="city"]').type(formData.city)
    cy.get('[data-qa="city"]').should('have.value', formData.city)
    
    // Zipcode
    cy.get('[data-qa="zipcode"]').type(formData.zipcode)
    cy.get('[data-qa="zipcode"]').should('have.value', formData.zipcode)
    
    // Mobile Number
    cy.get('[data-qa="mobile_number"]').type(formData.mobileNumber)
    cy.get('[data-qa="mobile_number"]').should('have.value', formData.mobileNumber)
    
    // SUBMIT
    cy.get('[data-qa="create-account"]').click()
    
    // VERIFY SUCCESS 
    cy.get('h2.title.text-center').should('contain', 'Account Created!')
    cy.get('.col-sm-9 p').should('contain', 'Congratulations!')
    
    // Click continue button
    cy.get('[data-qa="continue-button"]').click()
    
    // Verify logged in
    cy.get('.fa-user').parent().should('contain', formData.name)
  })

  it('should fill out contact us form', () => {
    cy.visit('/contact_us')
    
    // Name
    cy.get('[data-qa="name"]').type('John Doe')
    cy.get('[data-qa="name"]').should('have.value', 'John Doe')
    
    // Email
    cy.get('[data-qa="email"]').type('john@example.com')
    cy.get('[data-qa="email"]').should('have.value', 'john@example.com')
    
    // Subject
    cy.get('[data-qa="subject"]').type('Test Subject')
    cy.get('[data-qa="subject"]').should('have.value', 'Test Subject')
    
    // Message
    cy.get('[data-qa="message"]').type('This is a test message for the contact form.')
    cy.get('[data-qa="message"]').should('have.value', 'This is a test message for the contact form.')
    
    // Upload file
    cy.get('input[name="upload_file"]').selectFile({
      contents: Cypress.Buffer.from('Test file content'),
      fileName: 'test.txt',
      mimeType: 'text/plain'
    })
    
    // Submit
    cy.get('[data-qa="submit-button"]').click()
    
    // Handle alert
    cy.on('window:alert', (str) => {
      expect(str).to.include('Success')
    })
    
    // Verify success
    cy.get('.status.alert-success').should('contain', 'Success! Your details have been submitted successfully.')
  })

  it('should attempt login with invalid credentials', () => {
    // Email
    cy.get('[data-qa="login-email"]').type('invalid@example.com')
    cy.get('[data-qa="login-email"]').should('have.value', 'invalid@example.com')
    
    // Password
    cy.get('[data-qa="login-password"]').type('wrongpassword')
    cy.get('[data-qa="login-password"]').should('have.value', 'wrongpassword')
    
    // Submit
    cy.get('[data-qa="login-button"]').click()
    
    // Verify error message
    cy.get('.login-form p').should('contain', 'Your email or password is incorrect!')
  })
})