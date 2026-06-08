///<reference types = "Cypress"/>
///<reference types = "cypress-xpath"/>

describe('Multiple Email Account in Email Alert',()=>{
    it('Multiple Email Account in Email Alert Creation',()=>{
        cy.visit("https://syporeportalv2.hardstoneenterprises.com/auth");
        cy.get("input[placeholder='pat@example.com']").type("admin@sypore.com");
        cy.get("input[type='password']").type("SuperAdministrator1!");
        cy.get("button[color='primary']").click();
        //Delegate
        cy.get(':nth-child(4) > .cdk-column-Action > span[_ngcontent-ng-c1560119025=""] > .mat-mdc-menu-trigger > .mdc-button__label').click();
        cy.get(':nth-child(2) > .mat-mdc-menu-item-text').click();
        cy.get(':nth-child(2) > .mat-mdc-list-item > .mdc-list-item__content > .mat-mdc-list-item-unscoped-content > .menu-item-name').click();
        cy.get('#input_customer').click();
        cy.get('#option_customer_01943a2d-e833-40fa-a4ec-656894b28e8f > .mdc-list-item__primary-text').click()
        cy.get('#input_kpi').click();
        cy.get('#option_kpi_Chart1 > .mdc-list-item__primary-text').click();
        cy.get(':nth-child(2) > [data-mat-col="0"] > .mat-calendar-body-cell')
                cy.get(':nth-child(6) > [data-mat-col="2"] > .mat-calendar-body-cell').click();     
    });
});

