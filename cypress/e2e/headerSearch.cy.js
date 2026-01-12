import HeaderSearch from "../pageObjects/HeaderSearch";

describe("Header Search – Gov.il", () => {
  const headerSearch = new HeaderSearch();

  beforeEach(() => {
    headerSearch.visit();
  });

  it("shows relevant results for a valid search value", () => {
    const searchValue = "מכס";

    headerSearch.typeSearchValue(searchValue);
    headerSearch.allResultsShouldContain(searchValue);
  });

  it("shows no results for a non-existing value", () => {
    const searchValue = "טקסט לא קיים";

    headerSearch.typeSearchValue(searchValue);
    headerSearch.resultsListHasNoResults(searchValue);
  });

  it("shows pages that were previously visited", () => {
    const pageTitle = "הוצאת רישיון נהיגה";

    headerSearch.visitNewDriverLicensePage();
    headerSearch.navigateToHomePage();
    headerSearch.pagesYouVisitedContains(pageTitle);
  });
});
