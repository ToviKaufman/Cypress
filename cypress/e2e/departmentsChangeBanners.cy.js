import banner from "../fixtures/banner.json";

describe("change banners", () => {
  it("change responseData to responseData of mainBanner;", () => {
    cy.intercept(
      "GET",
      "**/govil-landing-page-api/he/api/offices/get/prime_ministers_office",
      (req) => {
        req.reply((res) => {
          res.body.mainBanner = banner;
        });
      }
    ).as("banner");
    cy.visit(
      "https://www.gov.il/he/departments/prime_ministers_office/govil-landing-page"
    );
  });
});
