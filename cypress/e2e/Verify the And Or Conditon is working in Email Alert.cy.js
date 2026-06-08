describe('Percentage Operation in Email Alert Test Suite',()=>{
    it('Email alert received if given percentage condition matches with Graph Percentage Appeared',()=>{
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
    cy.get('mat-label.ng-tns-c3736059725-19').type("Test Script Alert Testing GENERATION*");
    cy.get('#mat-mdc-chip-list-input-0').type("usmantahirsqa@gmail.com{enter}");
    cy.get('mat-label.ng-tns-c3736059725-21').type('Total Reimbursement');
    cy.get('mat-label.ng-tns-c3736059725-25').click();
    cy.get('#mat-option-41 > .mdc-list-item__primary-text').click();
    cy.get('#mat-select-value-7 > .mat-mdc-select-value-text > .mat-mdc-select-min-line').should('contain','Greater Than')
    cy.get('mat-label.ng-tns-c3736059725-22').type("90");
    cy.get('#mat-mdc-checkbox-3-input').check();
    cy.get('mat-label.ng-tns-c3736059725-27').click();
    cy.get('#mat-option-47').click();
    cy.get('mat-label.ng-tns-c3736059725-23').type('100');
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