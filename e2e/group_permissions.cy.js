describe('Test API Groups', () => {
    let token; 
    it('Login to get token', () => {
        cy.request({
            method: 'POST',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/login',
            body: {
                username: 'jojoqa',
                password: 'P@ssw0rd'
            }
        }).then((response) => {
            expect(response.status).to.eq(307);
            expect(response.body).to.have.property('access_token');
            token = response.body.access_token;
        });
    });

    //Get// 
    it('Get Group list',() => {
        cy.wait(1000)
        cy.request({
            method: 'GET',
            url: 'http://admin-gateway.pokebeta.development.pkd.internal/admin/v1/group-permissions',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.have.property('data');
            response.body.data.forEach(customer => {
            expect(customer).to.have.property('id');})
        });
    });