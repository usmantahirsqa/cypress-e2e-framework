///<reference types = "Cypress"/>
///<reference types = "cypress-xpath"/>
describe('Percentage Operation in Email Alert Test Suite',()=>{
it('Email alert received if given percentage condition matches with Graph Percentage Appeared',()=>{
   // Website Link
  cy.visit("https://syporeportalv2.hardstoneenterprises.com/auth");
    // Email
  cy.get("input[placeholder='pat@example.com']").type("admin@sypore.com");
    // Password
  cy.get("input[type='password']").type("SuperAdministrator1!");
  // Click on Login button
    cy.get("button[color='primary']").click();
    //Delegate
    cy.get(':nth-child(10) > .cdk-column-Action > span[_ngcontent-ng-cli-universal-c1560119025=""] > .mat-mdc-menu-trigger > .mdc-button__label').click();
    cy.get('.mat-mdc-menu-content > :nth-child(2)').click();
    // Customers Selection
    cy.get('mat-label.ng-tns-c3736059725-8').click();
    cy.get('#mat-option-2 > .mdc-list-item__primary-text').click();
    cy.get('.mat-mdc-select-value-text > .mat-mdc-select-min-line').should('contain','Elecon Medical Complex');
    // KPI Selection
    cy.get('mat-label.ng-tns-c3736059725-6').click();
    cy.get('#mat-option-17 > .mdc-list-item__primary-text').click();
    cy.get('#mat-select-value-1 > .mat-mdc-select-value-text > .mat-mdc-select-min-line').should('contain','Total Paid Amount'); 
    cy.get('mat-label.ng-tns-c3736059725-12').click();
// Date Range / Date Picker
    cy.get('.mat-datepicker-toggle > .mdc-icon-button > .mat-mdc-button-touch-target').click();
cy.get(':nth-child(2) > [data-mat-col="1"] > .mat-calendar-body-cell').click();
cy.get(':nth-child(6) > [data-mat-col="2"] > .mat-calendar-body-cell').click();
// Run Report
cy.get('[style="margin-left: auto;"] > div > :nth-child(2) > .mdc-button__label').click();
cy.wait(1000);
/*
cy.get('canvas')
  .should('have.prop', 'width')  // Ensure the canvas width is defined
  .and('have.prop', 'height')  // Ensure the canvas height is defined
  .trigger('mousemove', { x: 150, y: 100 })
  .wait(500)
  .get('.tooltip-class')
  .should('be.visible')
  .invoke('text')
  .then((text) => {
    cy.log(`Extracted text: ${text}`);
    expect(text.trim()).to.eq('100%');
  });
  */
//cy.get('[style="display: flex; justify-content: end; padding: 10px;"] > .mdc-button--raised > .mdc-button__label').click();

cy.get('[style="margin-left: auto;"] > div > :nth-child(2) > .mdc-button__label').click();
cy.get('[style="display: flex; justify-content: end; padding: 10px;"] > .mdc-button--raised > .mdc-button__label').click();
cy.get('[style="display: flex; align-items: center; align-content: center; justify-content: center; gap: 30px; margin-top: 15px;"] > :nth-child(4)').click();

cy.get("mat-dialog-actions[class='mat-mdc-dialog-actions mdc-dialog__actions'] button[class='mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base'] span[class='mdc-button__label']").click();

cy.get('#mat-mdc-form-field-label-10 > .mat-mdc-form-field-required-marker').type("Test 12Script Alert Testing 10");
//cy.get('mat-label.ng-tns-c3736059725-19').type("Test Script Alert Testing GENERATION123*");
cy.get('#mat-mdc-chip-list-input-0').type("usmantahirsqa@gmail.com{enter}");

cy.get('#mat-select-value-7').click();
cy.get('#mat-option-62 > .mdc-list-item__primary-text').click();
// Email Alert Name
cy.get('#mat-mdc-form-field-label-20 > .mat-mdc-form-field-required-marker').type('Total Reimbursement');
cy.get('.mat-expansion-panel-header-title').should('contain',"Total Reimbursement");

cy.get('#mat-mdc-form-field-label-24 > .mat-mdc-form-field-required-marker').click();

cy.get('#mat-mdc-form-field-label-22 > .mat-mdc-form-field-required-marker').click();

cy.get('#mat-option-52').click();
cy.get('#mat-option-52').should('contain','Greater Than');

// cy.get('#mat-option-43 > .mdc-list-item__primary-text').click();
// cy.get('#mat-select-value-9').should('contain','Greater Than')
//cy.get('mat-label.ng-tns-c3736059725-24').type("90");
cy.get('#mat-mdc-form-field-label-16 > .mat-mdc-form-field-required-marker').type("90");


cy.get('#mat-mdc-form-field-label-28 > .mat-mdc-form-field-required-marker').click();
cy.get('#mat-option-49 > .mdc-list-item__primary-text').click();

cy.get('#mat-select-value-13 > .mat-mdc-select-value-text > .mat-mdc-select-min-line').should('contain','Percentage');

cy.get('#mat-mdc-checkbox-19-input').check();
cy.get('.quill-div > .ng-untouched > .ng-star-inserted').type("Alert Generation")

cy.get("mat-dialog-actions[class='mat-mdc-dialog-actions mdc-dialog__actions'] button[class='mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base'] span[class='mdc-button__label']").click();

cy.get('.text-container > span').should('contain','Alert created successfully')
// Triggering of a Email Alert
cy.get(':nth-child(2) > .mat-mdc-list-item > .mdc-list-item__content > .mat-mdc-list-item-unscoped-content > .menu-item-name').click();
cy.get('[style="display: flex; align-items: baseline; gap: 10px; width: 30%;"] > .mdc-button > .mdc-button__label').click();
})
})
