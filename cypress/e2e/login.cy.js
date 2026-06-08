
describe('Login Test Suites',()=>{
  it('Login Test Script',()=>{
     cy.visit("https://syporeportalv2.hardstoneenterprises.com/auth");
     cy.get("input[placeholder='pat@example.com']").type("admin@sypore.com");
     cy.get("input[type='password']").type("SuperAdministrator1!");
     cy.get("button[color='primary']").click();
  })
})
