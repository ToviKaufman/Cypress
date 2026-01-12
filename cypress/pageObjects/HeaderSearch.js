class HeaderSearch {

  visit() {
    cy.visit('https://www.gov.il')
  }
  openSearchPanel(){
  cy.get('.wrap_search_button button')
     .contains('חפשו שירות או מידע')
      .should('be.visible')
      .click()
}
  typeSearchValue(value) {
    this.openSearchPanel()
    cy.get('#SearchInput')
      .should('be.visible')
      .clear()
      .type(value)
  }

  allResultsShouldContain(text) {
    cy.get('ul#search_results li')
      .should('be.visible')
      .each(($el) => {
        cy.wrap($el)
          .invoke('text')
          .should('include', text)
      })
  }

  resultsListHasNoResults(text) {
    cy.get('ul#search_results li')
  .should('have.length', 1)
  .and('contain.text', text)
  }

   visitNewDriverLicensePage() {
    cy.visit('https://www.gov.il/he/service/apply_for_new_driver_drivers_license');
  }
  pagesYouVisitedContains(pageTitle){
   this.openSearchPanel()
    cy.get('#PagesYouVisited ul')
  .find('li a[href="https://www.gov.il/he/service/apply_for_new_driver_drivers_license"]')
  .contains(pageTitle)
  }



}


export default HeaderSearch
