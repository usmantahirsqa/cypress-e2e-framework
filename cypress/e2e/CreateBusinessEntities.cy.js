describe('Create Business Entities Test Suites',()=>{
    it('Create Business Entities Test Script',()=>{
      cy.visit("https://syporeportalv2.hardstoneenterprises.com/auth");
      cy.get("input[placeholder='pat@example.com']").type("admin@sypore.com");
      cy.get("input[type='password']").type("SuperAdministrator1!");
      cy.get("button[color='primary']").click();
     // cy.get("//mat-row[7]//mat-cell[9]//span[1]//button[1]//span[4]").click();
      cy.xpath("//button[@class='mat-mdc-tooltip-trigger fab-button mdc-fab mat-mdc-fab mat-primary mat-mdc-button-base']//span[@class='mat-mdc-button-touch-target']").click();
      cy.get('.professional-card > :nth-child(5) > .button').click();
      cy.wait(4000);
      cy.get('mat-label.ng-tns-c3736059725-26').type('Testing Company123');
      cy.wait(4000);
      cy.get('mat-label.ng-tns-c3736059725-27').type('Testing Addres123s');
  cy.wait(4000);
     // cy.get('mat-label.ng-tns-c3736059725-2').select('#mat-option-4');
     //cy.get('#mat-select-value-3 > .mat-mdc-select-placeholder').select('10-20');
     cy.get('mat-label.ng-tns-c3736059725-28').click();
    // cy.wait(4000);
     cy.get('#mat-option-6').click();
     // Step 2: Select the desired option
     //cy.wait(4000);
     // Step 3: Assert the selected value (if applicable)
     cy.get('#mat-select-value-3').should('contain', '50-100');
  cy.wait(100);
  cy.get('mat-label.ng-tns-c3736059725-30').click();
  
  cy.get('#mat-option-10').click();
  
  //cy.get('#mat-select-value-3').should('contain', '50-100');
  cy.get('#mat-select-value-5').should('contain','3-5');
  
  cy.get('mat-label.ng-tns-c3736059725-32').type('Testing first name');
  
  cy.get('mat-label.ng-tns-c3736059725-33').type('Testing last name')
  cy.wait(100);
  cy.get('#mat-input-7').type('nerdoyastus@gufum.com');
  cy.wait(100);
  cy.get('#mat-input-8').type('123456565444655');
  cy.get('.mat-primary > .mdc-button__label').click();
  
    })
  })