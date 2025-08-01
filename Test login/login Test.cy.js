describe('Test API script', () => {

  it('TC001_PostLogin', () => {
    cy.request({
      method: 'POST',
      url: 'https://api-players-dev.cueu77778887.com/account-api-auth', 
      header:{   
        "X-Exp-Signature": "64be2346a81a4d00137de59e"    
      },      
      body: {
        account_api: 'vrswd898151707',        
        password: '1111',
        brands_id: '606895c4fb6b030012c78e32',      
      },
    }).then((resp) => {      
      expect(resp.status).to.eq(201)
    })  
  })

  it('TC002_not User password', () => {
    cy.wait(3000)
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
    });  
  });

  it('TC003_not brandsId', () => {
    cy.wait(3000)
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
    });  
  });

  it('TC004_not X-Exp-Signature', () => {
      cy.request({
        method: 'POST',
        url: 'https://api-players-dev.cueu77778887.com/account-api-auth', 
        headers: {
          "X-Exp-Signature": ""
        },
        failOnStatusCode: false, 
        body: {
            account_api: 'vrswd898151707',        
            password: '1111',
            brands_id: '606895c4fb6b030012c78e32',
        },
      }).then((resp) => {      
        expect(resp.status).to.eq(429);
      });  
    });
   });