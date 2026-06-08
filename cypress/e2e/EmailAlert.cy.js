///<reference types = "Cypress"/>
///<reference types = "cypress-xpath"/>
describe('Email Alerts',()=>{
    it('Create Email Alert',()=>{
      cy.visit("https://syporeportalv2.hardstoneenterprises.com/auth");
      cy.get("input[placeholder='pat@example.com']").type("admin@sypore.com");
      cy.get("input[type='password']").type("SuperAdministrator1!");
      cy.get("button[color='primary']").click();
      //cy.wait(4000);
      
    cy.get(':nth-child(10) > .cdk-column-Action > span[_ngcontent-ng-cli-universal-c1560119025=""] > .mat-mdc-menu-trigger > .mdc-button__label').click();
    cy.get('.mat-mdc-menu-content > :nth-child(2)').click();
    cy.get('mat-label.ng-tns-c3736059725-8').click();
    cy.get('#mat-option-2 > .mdc-list-item__primary-text').click();
    cy.get('.mat-mdc-select-value-text > .mat-mdc-select-min-line').should('contain','Elecon Medical Complex');
    cy.get('mat-label.ng-tns-c3736059725-6').click();
    cy.get('#mat-option-17 > .mdc-list-item__primary-text').click();
    cy.get('#mat-select-value-1 > .mat-mdc-select-value-text > .mat-mdc-select-min-line').should('contain','Total Paid Amount');
    cy.get('mat-label.ng-tns-c3736059725-12').click();
// // Open the calendar for start date
// cy.get('mat-label.ng-tns-c3736059725-12').click();

// // Select a specific start date (e.g., 2023-01-01)
// cy.contains('mat-label.ng-tns-c3736059725-12', '1').click(); // Assumes day buttons have the text of the date

// // Open the calendar for end date
// cy.get('.end-date-picker-trigger').click();

// // Select a specific end date (e.g., 2023-01-31)
// cy.contains('mat-label.ng-tns-c3736059725-12', '30').click();

// // Apply the filter
// cy.get('#apply-date-range').click();

// // Assert the selected date range
// cy.get('.selected-date-range').should('contain', '04-01-2024 - 04-30-2024');+
cy.get('.mat-datepicker-toggle > .mdc-icon-button > .mat-mdc-button-touch-target').click();

//cy.get('mat-label.ng-tns-c3736059725-12').type('04-01-2024');

//cy.get('mat-label.ng-tns-c3736059725-12').type('04-30-2024');
cy.get(':nth-child(2) > [data-mat-col="1"] > .mat-calendar-body-cell').click();
cy.get(':nth-child(6) > [data-mat-col="2"] > .mat-calendar-body-cell').click();
//cy.get('.cancelable-date-range > .mat-mdc-text-field-wrapper > .mat-mdc-form-field-flex > .mat-mdc-form-field-infix').should('contain', '04/02/2024 - 04/30/2024');
//cy.get('[style="margin-left: auto;"] > div > [mat-ripple-loader-uninitialized=""] > .mdc-button__label').click();
//cy.get('[mat-ripple-loader-uninitialized=""] > .mdc-button__label').first().click(); // Click the first matching element
cy.wait(4000);
//cy.get('[style="margin-left: auto;"] > div > :nth-child(2) > .mat-mdc-button-touch-target').click();
//cy.get('[style="margin-left: auto;"] > div > :nth-child(3) > .mdc-button__label').click();  
// cy.get('.mat-form-field-hide-placeholder > .mat-mdc-text-field-wrapper').click();
// cy.get(':nth-child(2) > [data-mat-col="1"] > .mat-calendar-body-cell').click();
// cy.get(':nth-child(6) > [data-mat-col="2"] > .mat-calendar-body-cell').click();
// cy.get('[style="margin-left: auto;"] > div > :nth-child(3) > .mdc-button__label').click();
cy.get('[style="margin-left: auto;"] > div > :nth-child(2) > .mdc-button__label').click();
cy.get('[style="display: flex; justify-content: end; padding: 10px;"] > .mdc-button--raised > .mdc-button__label').click();
cy.get('mat-label.ng-tns-c3736059725-18').type("Alert Testing GENERATION123");
cy.get('#mat-mdc-chip-list-input-0').type("usmantahirsqa@gmail.com{enter}");
cy.get('mat-label.ng-tns-c3736059725-20').type('Total Reimbursement');
cy.get('mat-label.ng-tns-c3736059725-24').click();
cy.get('#mat-option-41 > .mdc-list-item__primary-text').click();
cy.get('#mat-select-value-7 > .mat-mdc-select-value-text > .mat-mdc-select-min-line').should('contain','Greater Than')
cy.get('mat-label.ng-tns-c3736059725-21').type("90");
cy.get('#mat-select-value-11 > .mat-mdc-select-placeholder').click();
cy.get('#mat-option-38 > .mdc-list-item__primary-text').click();
cy.get('#mat-select-value-11').should('contain','Percentage');
//cy.get('.mat-mdc-dialog-actions > .mat-primary > .mat-mdc-button-touch-target').click();

//cy.get('.mat-mdc-dialog-actions > .mat-primary > .mat-mdc-button-touch-target').click();
//cy.get('mat-dialog-actions[class='mat-mdc-dialog-actions mdc-dialog__actions'] button[class='mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base'] span[class='mdc-button__label']').click();
//cy.xpath("//span[normalize-space()='Save']").click();
cy.get('.quill-div > .ng-untouched > .ng-star-inserted').type("Alert Generation")
cy.get("mat-dialog-actions[class='mat-mdc-dialog-actions mdc-dialog__actions'] button[class='mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base'] span[class='mdc-button__label']").click();
/*
cy.get(':nth-child(2) > .mat-mdc-list-item > .mdc-list-item__content > .mat-mdc-list-item-unscoped-content > .menu-item-name').click();

cy.get('[style="display: flex; align-items: baseline; gap: 10px; width: 30%;"] > .mdc-button > .mdc-button__label').click();
*/
})
})

describe('Email Alerts',()=>{
  it('Existing Email Alert / Email Template Name Already Exists ',()=>{
    cy.visit("https://syporeportalv2.hardstoneenterprises.com/auth");
    cy.get("input[placeholder='pat@example.com']").type("admin@sypore.com");
    cy.get("input[type='password']").type("SuperAdministrator1!");
    cy.get("button[color='primary']").click();
    //cy.wait(4000);
    
  cy.get(':nth-child(10) > .cdk-column-Action > span[_ngcontent-ng-cli-universal-c1560119025=""] > .mat-mdc-menu-trigger > .mdc-button__label').click();
  cy.get('.mat-mdc-menu-content > :nth-child(2)').click();
  cy.get('mat-label.ng-tns-c3736059725-8').click();
  cy.get('#mat-option-2 > .mdc-list-item__primary-text').click();
  cy.get('.mat-mdc-select-value-text > .mat-mdc-select-min-line').should('contain','Elecon Medical Complex');
  cy.get('mat-label.ng-tns-c3736059725-6').click();
  cy.get('#mat-option-17 > .mdc-list-item__primary-text').click();
  cy.get('#mat-select-value-1 > .mat-mdc-select-value-text > .mat-mdc-select-min-line').should('contain','Total Paid Amount');
  cy.get('mat-label.ng-tns-c3736059725-12').click();
// // Open the calendar for start date
// cy.get('mat-label.ng-tns-c3736059725-12').click();

// // Select a specific start date (e.g., 2023-01-01)
// cy.contains('mat-label.ng-tns-c3736059725-12', '1').click(); // Assumes day buttons have the text of the date

// // Open the calendar for end date
// cy.get('.end-date-picker-trigger').click();

// // Select a specific end date (e.g., 2023-01-31)
// cy.contains('mat-label.ng-tns-c3736059725-12', '30').click();

// // Apply the filter
// cy.get('#apply-date-range').click();

// // Assert the selected date range
// cy.get('.selected-date-range').should('contain', '04-01-2024 - 04-30-2024');+
cy.get('.mat-datepicker-toggle > .mdc-icon-button > .mat-mdc-button-touch-target').click();

//cy.get('mat-label.ng-tns-c3736059725-12').type('04-01-2024');

//cy.get('mat-label.ng-tns-c3736059725-12').type('04-30-2024');
cy.get(':nth-child(2) > [data-mat-col="1"] > .mat-calendar-body-cell').click();
cy.get(':nth-child(6) > [data-mat-col="2"] > .mat-calendar-body-cell').click();
//cy.get('.cancelable-date-range > .mat-mdc-text-field-wrapper > .mat-mdc-form-field-flex > .mat-mdc-form-field-infix').should('contain', '04/02/2024 - 04/30/2024');
//cy.get('[style="margin-left: auto;"] > div > [mat-ripple-loader-uninitialized=""] > .mdc-button__label').click();
//cy.get('[mat-ripple-loader-uninitialized=""] > .mdc-button__label').first().click(); // Click the first matching element
cy.wait(4000);
//cy.get('[style="margin-left: auto;"] > div > :nth-child(2) > .mat-mdc-button-touch-target').click();
//cy.get('[style="margin-left: auto;"] > div > :nth-child(3) > .mdc-button__label').click();  
// cy.get('.mat-form-field-hide-placeholder > .mat-mdc-text-field-wrapper').click();
// cy.get(':nth-child(2) > [data-mat-col="1"] > .mat-calendar-body-cell').click();
// cy.get(':nth-child(6) > [data-mat-col="2"] > .mat-calendar-body-cell').click();
// cy.get('[style="margin-left: auto;"] > div > :nth-child(3) > .mdc-button__label').click();
cy.get('[style="margin-left: auto;"] > div > :nth-child(2) > .mdc-button__label').click();
cy.get('[style="display: flex; justify-content: end; padding: 10px;"] > .mdc-button--raised > .mdc-button__label').click();
cy.get('mat-label.ng-tns-c3736059725-18').type("Alert Testing GENERATION");
cy.get('#mat-mdc-chip-list-input-0').type("usmantahirsqa@gmail.com{enter}");
cy.get('mat-label.ng-tns-c3736059725-20').type('Total Reimbursement');
cy.get('mat-label.ng-tns-c3736059725-24').click();
cy.get('#mat-option-41 > .mdc-list-item__primary-text').click();
cy.get('#mat-select-value-7 > .mat-mdc-select-value-text > .mat-mdc-select-min-line').should('contain','Greater Than')
cy.get('mat-label.ng-tns-c3736059725-21').type("90");
cy.get('#mat-select-value-11 > .mat-mdc-select-placeholder').click();
cy.get('#mat-option-38 > .mdc-list-item__primary-text').click();
cy.get('#mat-select-value-11').should('contain','Percentage');
//cy.get('.mat-mdc-dialog-actions > .mat-primary > .mat-mdc-button-touch-target').click();

//cy.get('.mat-mdc-dialog-actions > .mat-primary > .mat-mdc-button-touch-target').click();
//cy.get('mat-dialog-actions[class='mat-mdc-dialog-actions mdc-dialog__actions'] button[class='mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base'] span[class='mdc-button__label']').click();
//cy.xpath("//span[normalize-space()='Save']").click();
cy.get('.quill-div > .ng-untouched > .ng-star-inserted').type("Alert Generation")
//Save button
//cy.get("mat-dialog-actions[class='mat-mdc-dialog-actions mdc-dialog__actions'] button[class='mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base'] span[class='mdc-button__label']").click();

//cy.get(':nth-child(2) > .mat-mdc-list-item > .mdc-list-item__content > .mat-mdc-list-item-unscoped-content > .menu-item-name').click();

//cy.get('[style="display: flex; align-items: baseline; gap: 10px; width: 30%;"] > .mdc-button > .mdc-button__label').click();
//cy.get('#mat-mdc-error-7').getText();
// Error Assertion
cy.wait(4000);
//cy.get('.mat-mdc-dialog-actions').should('be.disabled');
//cy.get("mat-dialog-actions[class='mat-mdc-dialog-actions mdc-dialog__actions'] button[class='mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base'] span[class='mdc-button__label']").should('be.disabled');
    cy.get('#mat-select-value-1 > .mat-mdc-select-value-text > .mat-mdc-select-min-line').should('contain','Total Paid Amount');
  // cy.get("mat-dialog-actions[class='mat-mdc-dialog-actions mdc-dialog__actions'] button[class='mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base'] span[class='mdc-button__label']").should('be.enabled');
  //Existing Email Alert
    cy.get('mat-label.ng-tns-c3736059725-18').type("Alert Testing GENERATION");
    cy.get("mat-dialog-actions button.mat-primary span.mdc-button__label").should('be.visible');
   // cy.get("mat-dialog-actions[class='mat-mdc-dialog-actions mdc-dialog__actions'] button[class='mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base'] span[class='mdc-button__label']").should('be.disabled');
   cy.get('#mat-mdc-error-7').should('contain','Request is already created with this');
   //cy.get("mat-dialog-actions button.mat-primary span.mdc-button__label").should('not.be.visible');
   //cy.xpath("//span[normalize-space()='Save']").should('not.be,visible');
  })
})

describe('Email Alerts',()=>{
  it('Manually Triggering Email Alerts ',()=>{

    // Login
    cy.visit("https://syporeportalv2.hardstoneenterprises.com/auth");
    cy.get("input[placeholder='pat@example.com']").type("admin@sypore.com");
    cy.get("input[type='password']").type("SuperAdministrator1!");
    cy.get("button[color='primary']").click();
// Delegate 
    cy.get(':nth-child(10) > .cdk-column-Action > span[_ngcontent-ng-cli-universal-c1560119025=""] > .mat-mdc-menu-trigger > .mdc-button__label').click();
    cy.get('.mat-mdc-menu-content > :nth-child(2)').click();
    cy.get(':nth-child(2) > .mat-mdc-list-item > .mdc-list-item__content > .mat-mdc-list-item-unscoped-content > .menu-item-name').click();

    cy.get('[style="display: flex; align-items: baseline; gap: 10px; width: 30%;"] > .mdc-button > .mdc-button__label').click();
 
  })
})

describe('Percentage Operation in Email Alert Test Suite',()=>{
  it('if the Percentage Operation Successfully Run (Matches)',()=>{
      cy.visit("https://syporeportalv2.hardstoneenterprises.com/auth");
      cy.get("input[placeholder='pat@example.com']").type("admin@sypore.com");
      cy.get("input[type='password']").type("SuperAdministrator1!");
      cy.get("button[color='primary']").click();
      //Delegate
      cy.get(':nth-child(10) > .cdk-column-Action > span[_ngcontent-ng-cli-universal-c1560119025=""] > .mat-mdc-menu-trigger > .mdc-button__label').click();
      cy.get('.mat-mdc-menu-content > :nth-child(2)').click();
      cy.get('mat-label.ng-tns-c3736059725-8').click();
      cy.get('#mat-option-2 > .mdc-list-item__primary-text').click();
      cy.get('.mat-mdc-select-value-text > .mat-mdc-select-min-line').should('contain','Elecon Medical Complex');
      cy.get('mat-label.ng-tns-c3736059725-6').click();
      cy.get('#mat-option-17 > .mdc-list-item__primary-text').click();
      cy.get('#mat-select-value-1 > .mat-mdc-select-value-text > .mat-mdc-select-min-line').should('contain','Total Paid Amount');
      cy.get('mat-label.ng-tns-c3736059725-12').click();
  
      cy.get('.mat-datepicker-toggle > .mdc-icon-button > .mat-mdc-button-touch-target').click();
  
  cy.get(':nth-child(2) > [data-mat-col="1"] > .mat-calendar-body-cell').click();
  cy.get(':nth-child(6) > [data-mat-col="2"] > .mat-calendar-body-cell').click();
  cy.get('[style="margin-left: auto;"] > div > :nth-child(2) > .mdc-button__label').click();
  cy.wait(4000);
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
  cy.get('mat-label.ng-tns-c3736059725-19').type("Test Script Alert Testing GENERATION*");
  cy.get('#mat-mdc-chip-list-input-0').type("usmantahirsqa@gmail.com{enter}");
  cy.get('mat-label.ng-tns-c3736059725-21').type('Total Reimbursement');
  cy.get('mat-label.ng-tns-c3736059725-25').click();
  cy.get('#mat-option-41 > .mdc-list-item__primary-text').click();
  cy.get('#mat-select-value-7 > .mat-mdc-select-value-text > .mat-mdc-select-min-line').should('contain','Greater Than')
  cy.get('mat-label.ng-tns-c3736059725-22').type("90");
  cy.get('#mat-select-value-11 > .mat-mdc-select-placeholder').click();
  cy.get('#mat-option-38 > .mdc-list-item__primary-text').click();
  cy.get('#mat-select-value-11').should('contain','Percentage');
  cy.get('.quill-div > .ng-untouched > .ng-star-inserted').type("Alert Generation")
  cy.get("mat-dialog-actions[class='mat-mdc-dialog-actions mdc-dialog__actions'] button[class='mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base'] span[class='mdc-button__label']").click();
  cy.get('.text-container > span').should('contain','Alert created successfully')
  
  cy.get(':nth-child(2) > .mat-mdc-list-item > .mdc-list-item__content > .mat-mdc-list-item-unscoped-content > .menu-item-name').click();
    
  cy.get('[style="display: flex; align-items: baseline; gap: 10px; width: 30%;"] > .mdc-button > .mdc-button__label').click();
  })
  })

  describe('Percentage Operation in Email Alert Test Suite',()=>{
    it('Email alert received if given percentage condition not matches with Graph Percentage Appeared',()=>{
        cy.visit("https://syporeportalv2.hardstoneenterprises.com/auth");
        cy.get("input[placeholder='pat@example.com']").type("admin@sypore.com");
        cy.get("input[type='password']").type("SuperAdministrator1!");
        cy.get("button[color='primary']").click();
        //Delegate
        cy.get(':nth-child(10) > .cdk-column-Action > span[_ngcontent-ng-cli-universal-c1560119025=""] > .mat-mdc-menu-trigger > .mdc-button__label').click();
        cy.get('.mat-mdc-menu-content > :nth-child(2)').click();
        cy.get('mat-label.ng-tns-c3736059725-8').click();
        cy.get('#mat-option-2 > .mdc-list-item__primary-text').click();
        cy.get('.mat-mdc-select-value-text > .mat-mdc-select-min-line').should('contain','Elecon Medical Complex');
        cy.get('mat-label.ng-tns-c3736059725-6').click();
        cy.get('#mat-option-17 > .mdc-list-item__primary-text').click();
        cy.get('#mat-select-value-1 > .mat-mdc-select-value-text > .mat-mdc-select-min-line').should('contain','Total Paid Amount');
        cy.get('mat-label.ng-tns-c3736059725-12').click();
    
        cy.get('.mat-datepicker-toggle > .mdc-icon-button > .mat-mdc-button-touch-target').click();
    
    cy.get(':nth-child(2) > [data-mat-col="1"] > .mat-calendar-body-cell').click();
    cy.get(':nth-child(6) > [data-mat-col="2"] > .mat-calendar-body-cell').click();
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
    cy.get('mat-label.ng-tns-c3736059725-19').type("Test Script Alert Testing GENERATION1235454*");
    cy.get('#mat-mdc-chip-list-input-0').type("usmantahirsqa@gmail.com{enter}");
    cy.get('mat-label.ng-tns-c3736059725-21').type('Total Reimbursement');
    cy.get('mat-label.ng-tns-c3736059725-25').click();
    cy.get('#mat-option-43 > .mdc-list-item__primary-text').click();
    cy.wait(1000);
    cy.get('#mat-select-value-7 > .mat-mdc-select-value-text > .mat-mdc-select-min-line').should('contain','Greater Than Or Equal To')
    cy.get('mat-label.ng-tns-c3736059725-22').type("150");
    cy.get('#mat-select-value-11 > .mat-mdc-select-placeholder').click();
    cy.get('#mat-option-38 > .mdc-list-item__primary-text').click();
    cy.get('#mat-select-value-11').should('contain','Percentage');
    cy.get('.quill-div > .ng-untouched > .ng-star-inserted').type("Alert Generation")
    cy.get("mat-dialog-actions[class='mat-mdc-dialog-actions mdc-dialog__actions'] button[class='mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base'] span[class='mdc-button__label']").click();
    cy.get('.text-container > span').should('contain','Alert created successfully')
    // Triggering of a Email Alert
    cy.get(':nth-child(2) > .mat-mdc-list-item > .mdc-list-item__content > .mat-mdc-list-item-unscoped-content > .menu-item-name').click();
    cy.get('[style="display: flex; align-items: baseline; gap: 10px; width: 30%;"] > .mdc-button > .mdc-button__label').click();
    
})
    })

    describe('Percentage Operation in Email Alert Test Suite',()=>{
      it('Email alert received if given sum operation condition matches with Graph Percentage Appeared',()=>{
          cy.visit("https://syporeportalv2.hardstoneenterprises.com/auth");
          cy.get("input[placeholder='pat@example.com']").type("admin@sypore.com");
          cy.get("input[type='password']").type("SuperAdministrator1!");
          cy.get("button[color='primary']").click();
          //Delegate
          cy.get(':nth-child(10) > .cdk-column-Action > span[_ngcontent-ng-cli-universal-c1560119025=""] > .mat-mdc-menu-trigger > .mdc-button__label').click();
          cy.get('.mat-mdc-menu-content > :nth-child(2)').click();
          cy.get('mat-label.ng-tns-c3736059725-8').click();
          cy.get('#mat-option-2 > .mdc-list-item__primary-text').click();
          cy.get('.mat-mdc-select-value-text > .mat-mdc-select-min-line').should('contain','Elecon Medical Complex');
          cy.get('mat-label.ng-tns-c3736059725-6').click();
          cy.get('#mat-option-17 > .mdc-list-item__primary-text').click();
          cy.get('#mat-select-value-1 > .mat-mdc-select-value-text > .mat-mdc-select-min-line').should('contain','Total Paid Amount');
          cy.get('mat-label.ng-tns-c3736059725-12').click();
      
          cy.get('.mat-datepicker-toggle > .mdc-icon-button > .mat-mdc-button-touch-target').click();
      
      cy.get(':nth-child(2) > [data-mat-col="1"] > .mat-calendar-body-cell').click();
      cy.get(':nth-child(6) > [data-mat-col="2"] > .mat-calendar-body-cell').click();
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
      cy.get('mat-label.ng-tns-c3736059725-19').type("Test Script Alert Testing GENERATION112121");
      cy.get('#mat-mdc-chip-list-input-0').type("usmantahirsqa@gmail.com{enter}");
      cy.get('mat-label.ng-tns-c3736059725-21').type('Total Reimbursement');
      cy.get('mat-label.ng-tns-c3736059725-25').click();
      cy.get('#mat-option-41 > .mdc-list-item__primary-text').click();
      cy.get('#mat-select-value-7 > .mat-mdc-select-value-text > .mat-mdc-select-min-line').should('contain','Greater Than')
      cy.get('mat-label.ng-tns-c3736059725-22').type("90");
      cy.get('#mat-select-value-11 > .mat-mdc-select-placeholder').click();
      cy.get('#mat-option-37 > .mdc-list-item__primary-text').click();
      cy.get('#mat-option-37').should('contain','Sum');
      cy.get('.quill-div > .ng-untouched > .ng-star-inserted').type("Alert Generation")
      cy.get("mat-dialog-actions[class='mat-mdc-dialog-actions mdc-dialog__actions'] button[class='mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base'] span[class='mdc-button__label']").click();
      cy.get('.text-container > span').should('contain','Alert created successfully')
      // Triggering of a Email Alert
      cy.get(':nth-child(2) > .mat-mdc-list-item > .mdc-list-item__content > .mat-mdc-list-item-unscoped-content > .menu-item-name').click();
      cy.get('[style="display: flex; align-items: baseline; gap: 10px; width: 30%;"] > .mdc-button > .mdc-button__label').click();
      })
      })

      describe('Percentage Operation in Email Alert Test Suite',()=>{
        it('Email alert received if given sum operation condition is not matches with Graph Percentage Appeared',()=>{
            cy.visit("https://syporeportalv2.hardstoneenterprises.com/auth");
            cy.get("input[placeholder='pat@example.com']").type("admin@sypore.com");
            cy.get("input[type='password']").type("SuperAdministrator1!");
            cy.get("button[color='primary']").click();
            //Delegate
            cy.get(':nth-child(10) > .cdk-column-Action > span[_ngcontent-ng-cli-universal-c1560119025=""] > .mat-mdc-menu-trigger > .mdc-button__label').click();
            cy.get('.mat-mdc-menu-content > :nth-child(2)').click();
            cy.get('mat-label.ng-tns-c3736059725-8').click();
            cy.get('#mat-option-2 > .mdc-list-item__primary-text').click();
            cy.get('.mat-mdc-select-value-text > .mat-mdc-select-min-line').should('contain','Elecon Medical Complex');
            cy.get('mat-label.ng-tns-c3736059725-6').click();
            cy.get('#mat-option-17 > .mdc-list-item__primary-text').click();
            cy.get('#mat-select-value-1 > .mat-mdc-select-value-text > .mat-mdc-select-min-line').should('contain','Total Paid Amount');
            cy.get('mat-label.ng-tns-c3736059725-12').click();
        
            cy.get('.mat-datepicker-toggle > .mdc-icon-button > .mat-mdc-button-touch-target').click();
        
        cy.get(':nth-child(2) > [data-mat-col="1"] > .mat-calendar-body-cell').click();
        cy.get(':nth-child(6) > [data-mat-col="2"] > .mat-calendar-body-cell').click();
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
        cy.get('mat-label.ng-tns-c3736059725-19').type("Test Script Alert Testing GENERATION11212112");
        cy.get('#mat-mdc-chip-list-input-0').type("usmantahirsqa@gmail.com{enter}");
        cy.get('mat-label.ng-tns-c3736059725-21').type('Total Reimbursement');
        cy.get('mat-label.ng-tns-c3736059725-25').click();
        cy.get('#mat-option-39 > .mdc-list-item__primary-text').click();
        cy.get('#mat-select-value-7 > .mat-mdc-select-value-text > .mat-mdc-select-min-line').should('contain','Equal To')
        cy.get('mat-label.ng-tns-c3736059725-22').type("90");
        cy.get('#mat-select-value-11 > .mat-mdc-select-placeholder').click();
        cy.get('#mat-option-37 > .mdc-list-item__primary-text').click();
        cy.get('#mat-option-37').should('contain','Sum');
        cy.get('.quill-div > .ng-untouched > .ng-star-inserted').type("Alert Generation")
        cy.get("mat-dialog-actions[class='mat-mdc-dialog-actions mdc-dialog__actions'] button[class='mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base'] span[class='mdc-button__label']").click();
        cy.get('.text-container > span').should('contain','Alert created successfully')
        // Triggering of a Email Alert
        cy.get(':nth-child(2) > .mat-mdc-list-item > .mdc-list-item__content > .mat-mdc-list-item-unscoped-content > .menu-item-name').click();
        cy.get('[style="display: flex; align-items: baseline; gap: 10px; width: 30%;"] > .mdc-button > .mdc-button__label').click();
        })
        })

        describe('Multiple Email Account in Email Alert Creation',()=>{
          it('Multiple Email Account in Email Alert Creation',()=>{
              cy.visit("https://syporeportalv2.hardstoneenterprises.com/auth");
              cy.get("input[placeholder='pat@example.com']").type("admin@sypore.com");
              cy.get("input[type='password']").type("SuperAdministrator1!");
              cy.get("button[color='primary']").click();
              //Delegate
              cy.get(':nth-child(10) > .cdk-column-Action > span[_ngcontent-ng-cli-universal-c1560119025=""] > .mat-mdc-menu-trigger > .mdc-button__label').click();
              cy.get('.mat-mdc-menu-content > :nth-child(2)').click();
              cy.get('mat-label.ng-tns-c3736059725-8').click();
              cy.get('#mat-option-2 > .mdc-list-item__primary-text').click();
              cy.get('.mat-mdc-select-value-text > .mat-mdc-select-min-line').should('contain','Elecon Medical Complex');
              cy.get('mat-label.ng-tns-c3736059725-6').click();
              cy.get('#mat-option-17 > .mdc-list-item__primary-text').click();
              cy.get('#mat-select-value-1 > .mat-mdc-select-value-text > .mat-mdc-select-min-line').should('contain','Total Paid Amount');
              cy.get('mat-label.ng-tns-c3736059725-12').click();
          
              cy.get('.mat-datepicker-toggle > .mdc-icon-button > .mat-mdc-button-touch-target').click();
          
          cy.get(':nth-child(2) > [data-mat-col="1"] > .mat-calendar-body-cell').click();
          cy.get(':nth-child(6) > [data-mat-col="2"] > .mat-calendar-body-cell').click();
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
          cy.get('mat-label.ng-tns-c3736059725-19').type("Test Script Alert Testing GENERATION11121212*");
          cy.get('#mat-mdc-chip-list-input-0').type("usmantahirsqa@gmail.com{enter}");
          cy.get('#mat-mdc-chip-list-input-0').type("usmantahir471@gmail.com{enter}");
          cy.get('#mat-mdc-chip-list-input-0').type("usman.tahir@hardstoneenterprises.com{enter}");
          cy.get('mat-label.ng-tns-c3736059725-21').type('Total Reimbursement');
          cy.get('mat-label.ng-tns-c3736059725-25').click();
          cy.get('#mat-option-41 > .mdc-list-item__primary-text').click();
          cy.get('#mat-select-value-7 > .mat-mdc-select-value-text > .mat-mdc-select-min-line').should('contain','Greater Than')
          cy.get('mat-label.ng-tns-c3736059725-22').type("90");
          cy.get('#mat-select-value-11 > .mat-mdc-select-placeholder').click();
          cy.get('#mat-option-38 > .mdc-list-item__primary-text').click();
          cy.get('#mat-select-value-11').should('contain','Percentage');
          cy.get('.quill-div > .ng-untouched > .ng-star-inserted').type("Alert Generation")
          cy.get("mat-dialog-actions[class='mat-mdc-dialog-actions mdc-dialog__actions'] button[class='mdc-button mdc-button--unelevated mat-mdc-unelevated-button mat-primary mat-mdc-button-base'] span[class='mdc-button__label']").click();
          cy.get('.text-container > span').should('contain','Alert created successfully')
          // Triggering of a Email Alert
          cy.get(':nth-child(2) > .mat-mdc-list-item > .mdc-list-item__content > .mat-mdc-list-item-unscoped-content > .menu-item-name').click();
          cy.get('[style="display: flex; align-items: baseline; gap: 10px; width: 30%;"] > .mdc-button > .mdc-button__label').click();
          })
          })