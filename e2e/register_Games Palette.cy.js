describe('Two Membership Options', () => {
  let randomNumber = ''; 
  let randombank ='';

  beforeEach(() => {
    Cypress.on('uncaught:exception', (err, runnable) => {
      if (err.message.includes('404')) {
        return false;
      }
    });

    cy.visit('https://sawaddee-dev.d1vzhiz2x5qtbm.amplifyapp.com/');

    randomNumber = Math.floor(100 + Math.random() * 900).toString();
    randombank = Math.floor(100000000 + Math.random() * 9000000000).toString();
  });

  it('Register true wallet', () => {
    cy.wait(5000);
    cy.xpath('(//*[@id="custom-btn-component"])[2]').click();
    cy.xpath('//*[@id="headlessui-dialog-panel-5"]', {timeout: 5000})
    .should('exist')
    .and('be.visible')
    cy.xpath('//*[@id="headlessui-dialog-panel-5"]/div[2]/div/div/div/div[1]').click();
    //กรอกเบอร์โทร
    cy.xpath('//*[@id="phone-number"]/div/div/input').type(`0913412${randomNumber}`);
    cy.xpath('//*[@id="headlessui-dialog-panel-5"]/div[2]/div/div/div/div[2]/label/div').click();
    cy.xpath('//*[@id="btn-send-otp"]').click();
    //กรอกพิน
    cy.xpath('//*[@id="headlessui-dialog-panel-5"]/div[2]/div/div/div/div/div/div/div[1]/input').type('1');
    cy.xpath('//*[@id="headlessui-dialog-panel-5"]/div[2]/div/div/div/div/div/div/div[2]/input').type('1');
    cy.xpath('//*[@id="headlessui-dialog-panel-5"]/div[2]/div/div/div/div/div/div/div[3]/input').type('1');
    cy.xpath('//*[@id="headlessui-dialog-panel-5"]/div[2]/div/div/div/div/div/div/div[4]/input').type('1');
    cy.xpath('//*[@id="btn-confirm-pincode"]').click();
    //กรอกข้อมูล
    cy.xpath('//*[@id="select-title-name"]').select('นาย');
    cy.xpath('//*[@id="fist-name"]/div/div/input').type(`สมัครเล่น${randomNumber}`);
    cy.xpath('//*[@id="lsit-name"]/div/div/input').type(`ดูนะ${randomNumber}`);
    cy.xpath('//*[@id="select-dropdown-5"]').select('SMS');
    cy.xpath('//*[@id="btn-next-step-info"]').click();
    //สมัครสำรเร็จ
    cy.xpath('//*[@id="btn-next-step-info"]', {timeout: 5000})
    .should('exist')
    .and('be.visible')
    cy.contains('สร้างบัญชีสำเร็จ')
    .should('exist')
    .and('be.visible')
    cy.log('✅ Register true wallet - Success');
  });

  it('Register Bank',() => {
    cy.wait(5000);
    cy.xpath('(//*[@id="custom-btn-component"])[2]').click();
    cy.xpath('//*[@id="headlessui-dialog-panel-5"]', {timeout: 5000})
    .should('exist')
    .and('be.visible')
    cy.xpath('//*[@id="headlessui-dialog-panel-5"]/div[2]/div/div/div/div[2]').click();
    //กรอกเบอร์โทร
    cy.xpath('//*[@id="phone-number"]/div/div/input').type(`0983123${randomNumber}`);
    cy.xpath('//*[@id="headlessui-dialog-panel-5"]/div[2]/div/div/div/div[2]/label/div').click();
    cy.xpath('//*[@id="btn-send-otp"]').click();
    //กรอกพิน
    cy.xpath('//*[@id="headlessui-dialog-panel-5"]/div[2]/div/div/div/div/div/div/div[1]/input').type('1');
    cy.xpath('//*[@id="headlessui-dialog-panel-5"]/div[2]/div/div/div/div/div/div/div[2]/input').type('1');
    cy.xpath('//*[@id="headlessui-dialog-panel-5"]/div[2]/div/div/div/div/div/div/div[3]/input').type('1');
    cy.xpath('//*[@id="headlessui-dialog-panel-5"]/div[2]/div/div/div/div/div/div/div[4]/input').type('1');
    cy.xpath('//*[@id="btn-confirm-pincode"]').click();
    //เลือกช่องทาง
    cy.xpath('//*[@id="select-dropdown-5"]').select('เพื่อนแนะนำ');
    cy.xpath('//*[@id="refer-code"]/div/div/input').type("J8cmCoZpGx");
    cy.xpath('//*[@id="btn-next-step-info"]').click();
    //เลือกธนาคาร
    cy.xpath('//*[@id="select-bank-dropdowm"]').select('ธนาคาร ไทยพาณิชย์ จำกัด (มหาชน)');
    cy.xpath('//*[@id="bank-number"]/div/div/input').type(randombank);
    cy.xpath('//*[@id="btn-next-step-info"]').click();
    cy.contains('คำนำหน้าชื่อ')
    .should('exist')
    .and('be.visible')
    cy.xpath('//*[@id="select-title-name"]').select('นางสาว');
    cy.xpath('//*[@id="fist-name"]/div/div/input').type(`มาเตง${randomNumber}`);
    cy.xpath('//*[@id="lsit-name"]/div/div/input').type(`สวย${randomNumber}`);
    cy.xpath('//*[@id="btn-next-step-info"]').click();
    //สมัครสำรเร็จ
    cy.xpath('//*[@id="btn-next-step-info"]', {timeout: 5000})
    .should('exist')
    .and('be.visible')
    cy.contains('สร้างบัญชีสำเร็จ')
    .should('exist')
    .and('be.visible')
    cy.log('✅ Register Bank - Success');
  });
});
