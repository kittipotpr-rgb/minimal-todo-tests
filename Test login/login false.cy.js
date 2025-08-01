describe('Test API script', () => {
    it('TC002_Invalid data', () => {
      cy.request({
        method: 'POST',
        url: 'https://api-players-dev.cueu77778887.com/account-api-auth', 
        headers: {
          "X-Exp-Signature": "64be2346a81a4d00137de59e"
        },
        failOnStatusCode: false, 
        body: {
          brands_id: '606895c4fb6b030012c78e32',
        },
      }).then((resp) => {      
        expect(resp.status).to.eq(400);
        expect(resp.body.message).to.eq("Invalid data"); 
        cy.log("resp = " + JSON.stringify(resp.body));
      });  
    });
  });
  