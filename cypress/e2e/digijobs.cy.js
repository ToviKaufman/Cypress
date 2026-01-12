describe("digijobs tests", () => {
  function removeInvisibleChars(text) {
    return text
      .replace(/\u00a0/g, " ") // החלפת &nbsp; ברווח רגיל
      .replace(/\s+/g, " ") // החלפת כל רווח רציף ברווח אחד
      .trim(); // הסרת רווחים בתחילת וסוף
  }

  function checkJob($li, job) {
    cy.wrap($li).within(() => {
      // כותרת
      cy.get('[class*="itemTitle"]').should("contain.text", job.title);

      if (job.content) {
        cy.get(".mst-photoListView-itemDesc")
          .invoke("text")
          .then((liText) => {
            const contentWithSpaces = job.content.replace(/&nbsp;/g, " ");
            const textContent = contentWithSpaces.replace(/<[^>]+>/g, ""); // מסיר HTML
            const liClean = removeInvisibleChars(liText);
            const jobClean = removeInvisibleChars(textContent);
            expect(liClean).to.include(jobClean);
          });
      }

      // תמונה
      if (job.image?.url) {
        cy.get("img").should("have.attr", "src").and("include", job.image.url);
      }

      // כפתור
      if (job.link?.url) {
        cy.get("a")
          .should("have.attr", "href", job.link.url)
          .and("contain.text", job.link.title);
      }
    });
  }

  function checkJobsList(jobs, listIndex) {
    cy.get("ul.list-group")
      .eq(listIndex)
      .find("li")
      .each(($li) => {
        cy.wrap($li).within(() => {
          cy.get('[class*="itemTitle"]')
            .invoke("text")
            .then((liTitle) => {
              // מוצאים את המשרה המתאימה לפי כותרת
              const job = jobs.find((j) => j.title === liTitle);
              if (!job) {
                console.log(`liTitle: ${liTitle}`);
              }
              cy.wrap(job, { log: false }).should("exist");
              checkJob($li, job);
            });
        });
      });
  }
  beforeEach(() => {
    cy.intercept(
      {
        method: "POST",
        url: "**/umbraco/api/ContentShow/GetContentItems",
        middleware: true,
      },
      (req) => {
        if (req.body?.id === "12778") {
          req.alias = "getDigitalJobs";
        }

        if (req.body?.id === "99638") {
          req.alias = "getGeneralJobs";
        }
      }
    );
    cy.visit(
      "https://govextra.gov.il/national-digital-agency/jobs/home/?utm_source=go.gov.il&utm_medium=referral"
    );
  });

  it("check each job contains all details", () => {
    const digitalJobsListIndex = 0;
    const generalJobsListIndex = 1;
    cy.wait("@getDigitalJobs").then((interception) => {
      const jobs = interception.response.body.results;

      checkJobsList(jobs, digitalJobsListIndex);
    });

    cy.wait("@getGeneralJobs").then((interception) => {
      const jobs = interception.response.body.results;
      checkJobsList(jobs, generalJobsListIndex);
    });
  });
});
