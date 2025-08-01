describe('Test login data json', () => {
    it('login data json', async () => {
        try {
            const response = await fetch('user.json');
            const data = await response.json();
            const postData = {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Exp-Signature': '64be2346a81a4d00137de59e'
                },
                body: JSON.stringify({
                    account_api: data.account_api,
                    password: data.password,
                    brands_id: '606895c4fb6b030012c78e32'
                })
            };
            const apiResponse = await fetch('https://api-players-dev.cueu77778887.com/account-api-auth', postData);
            const apiData = await apiResponse.json();
            expect(apiResponse.status).to.equal(201); 
            expect(apiData.codeEXP).to.equal("001"); 
            cy.log("resp = "+JSON.stringify(resp.body))
        } catch (error) {
            console.error('Error:', error);
        }
    });
});
