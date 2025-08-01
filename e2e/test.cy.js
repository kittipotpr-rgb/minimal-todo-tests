describe('Login Page Test', () => {
    beforeEach(() => {
        cy.visit('https://www.setportal.set.or.th/setdd/index.jsp');
    });
  
    it('Login_001 - SuccessFlow with valid credentials (test001 / 1234A!)', () => {
      cy.get('input[name="loginName"]').type('test001');
      cy.get('input[name="password"]').type('1234A!');
      cy.get('input[type="submit"]').click();
      cy.url().should('include', '/dashboard');
      cy.log('Login_001 - Success');
    });
  
    it('Login_002 - SuccessFlow with valid credentials (test002 / 1234!)', () => {
      cy.get('input[name="loginName"]').type('test002');
      cy.get('input[name="password"]').type('1234!');
      cy.get('input[type="submit"]').click();
      cy.url().should('include', '/dashboard');
      cy.log('Login_002 - Success');
    });
  
    it('Login_003 - FailFlow with empty username', () => {
      cy.get('input[name="loginName"]').clear();
      cy.get('input[name="password"]').type('1234A!');
      cy.get('input[type="submit"]').click();
      cy.get('.alert-danger').should('be.visible').and('contain', 'Invalid login name');
      cy.log('Login_003 - Failed: Username is empty');
    });
  
    it('Login_004 - FailFlow with empty password', () => {
      cy.get('input[name="loginName"]').type('test001');
      cy.get('input[name="password"]').clear();
      cy.get('input[type="submit"]').click();
      cy.get('.alert-danger').should('be.visible').and('contain', 'Invalid login name');
      cy.log('Login_004 - Failed: Password is empty');
    });
  
    it('Login_005 - FailFlow with incorrect username', () => {
      cy.get('input[name="loginName"]').type('test00 1');
      cy.get('input[name="password"]').type('1234A!');
      cy.get('input[type="submit"]').click();
      cy.get('.alert-danger').should('be.visible').and('contain', 'Invalid login name');
      cy.log('Login_005 - Failed: Incorrect username');
    });
  
    it('Login_006 - FailFlow with incorrect password format', () => {
      cy.get('input[name="loginName"]').type('test001');
      cy.get('input[name="password"]').type('1234A !');
      cy.get('input[type="submit"]').click();
      cy.get('.alert-danger').should('be.visible').and('contain', 'Invalid login name');
      cy.log('Login_006 - Failed: Incorrect password format');
    });
  });
  