describe("government-service-branches", () => {
  it("Intercept requests", () => {
    cy.intercept("https://www.govmap.gov.il/govmap/api/govmap.api.js").as(
      "govMap"
    );
    cy.intercept("https://www.gov.il/govilHF/api/GetServices?culture=he").as(
      "getServices"
    );
    cy.intercept(
      "https://www.gov.il/he/BureausWebApi/bureaus/GetAggregationForOffices"
    ).as("bureausWebApi");

    cy.visit("https://www.gov.il/he/government-service-branches");

    cy.wait("@govMap").its("response.statusCode").should("eq", 200);
    cy.wait("@getServices").its("response.statusCode").should("eq", 200);
    cy.wait("@bureausWebApi").its("response.statusCode").should("eq", 200);
  });
});
