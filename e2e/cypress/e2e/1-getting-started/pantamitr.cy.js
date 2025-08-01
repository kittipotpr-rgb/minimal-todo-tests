describe('Test Register Form', () => {
    it('should register a new user successfully', () => {
      cy.visit('https://sawaddee-dev-test.d1vzhiz2x5qtbm.amplifyapp.com/')
      cy.xpath('//*[@id="login"]/div/div/form/div[1]/div[1]')
      .type('vrswd595186122');
      cy.xpath('//*[@id="login"]/div/div/form/div[2]/div[1]')
        .type('1111')
      cy.xpath('//*[@id="custom-btn-component"]')
        .click()
      cy.url().should('include', '/success')
      cy.contains('ลงทะเบียนสำเร็จ')
    })
  })
  