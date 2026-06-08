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