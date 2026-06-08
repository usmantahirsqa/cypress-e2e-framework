describe('Clear the Delegate Session',()=>{
    it('OutDelegate Test Script',()=>{
        cy.visit("https://syporeportalv2.hardstoneenterprises.com/auth");
        cy.get("input[placeholder='pat@example.com']").type("admin@sypore.com");
        cy.get("input[type='password']").type("SuperAdministrator1!");
        cy.get("button[color='primary']").click();
        cy.get(':nth-child(4) > .cdk-column-Action > span[_ngcontent-ng-cli-universal-c1560119025=""] > .mat-mdc-menu-trigger > .mdc-button__label').click();
  
        cy.get(':nth-child(3) > .mat-mdc-menu-item-text').click();
        cy.get('.ng-tns-c1521713850-0 > .mdc-button__label').click();
    })
    })