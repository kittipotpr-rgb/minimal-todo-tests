describe('Login Page Test',() =>{
     beforeEach(() => {
        cy.visit('http://the-internet.herokuapp.com/login');
    });

    it('Loing_01 - SuccessFlow',() => {
        cy.get('#username').type('tomsmith');
        cy.get('#password').type('SuperSecretPassword!');
        cy.get('button[type="submit"]').click();
        cy.get('#flash')
        .should('contain', 'You logged into a secure area!');
        cy.contains('Logout').click();
        cy.get('#flash').should('include.text', 'You logged out of the secure area!');
        cy.log('✅ Loing_01 - SuccessFlow');
    });

    it('Loing_02 - FailFlow Password incorrect',() => {
        cy.get('#username').type('tomsmith');
        cy.get('#password').type('Password!')
        cy.get('button[type="submit"]').click();
        cy.get('#flash')
        .should('contain', 'Your password is invalid!');
        cy.log('❌ Loing_02 - FailFlow Password incorrect');
    });

    it('Loing_03 - FailFlow Username incorrect',() => {
        cy.get('#username').type('tomholland');
        cy.get('#password').type('Password!')
        cy.get('button[type="submit"]').click();
        cy.get('#flash')
        .should('contain', 'Your username is invalid!');
        cy.log('❌ Loing_03 - FailFlow Username incorrect');
    });

})