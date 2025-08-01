describe('Test API script', () => {
    it('TC003_brandsId', () => {
      cy.request({
        method: 'POST',
        url: 'https://api-players-dev.cueu77778887.com/account-api-auth', 
        headers: {
          "X-Exp-Signature": "64be2346a81a4d00137de59e"
        },
        failOnStatusCode: false, 
        body: {
            account_api: 'vrswd83608436',        
            password: '1111',
        },
      }).then((resp) => {      
        expect(resp.status).to.eq(400);
        const expectedError = { "brands_id": "is_not_empty" };
        expect(resp.body.errors).to.deep.equal(expectedError);; 
        cy.log("resp = " + JSON.stringify(resp.body));
      });  
    });
  });
  