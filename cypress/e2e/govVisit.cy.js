import govVisitServices from "../fixtures/govVisitServices.json";

describe("gov visit - check services", () => {
  beforeEach(() => {
    cy.visit("https://govisit.gov.il/he/authorities/authority/262");
    cy.contains("הצג עוד").click({ multiple: true });
  });
  const services = govVisitServices.data.categories
    .map((category) => category.services)
    .flat();
  services
    .filter((service) => service.appointmentCanBeMade)
    .forEach((service) => {
      it(`check service: ${service.name.he}`, () => {
        cy.contains('[id*="svc_"]', service.name.he.trim()).click();
        cy.url()
          .should(
            "not.eq",
            "https://govisit.gov.il/he/authorities/authority/262"
          )
          .then((url) => {
            expect(url).to.include("appointment");
          });
      });
    });
});
