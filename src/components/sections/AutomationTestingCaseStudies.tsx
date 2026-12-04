// Server Component. Section E of /automation-testing-services — "Automation
// results from real projects" (anchor #automation-results, the hero's second
// button points here).
//
// Rewritten for the Batch 1 page-content brief (Dec 2026). The three anonymous
// "success stories" (Fortune 500 / financial institution / healthcare, with
// figures like "85% Enhancement" and "100% HIPAA Compliant") were replaced by
// Testriq's own named case studies. Every fact below is restated from those
// case-study pages. Add a measured result for Luep or Digiboxx only once
// delivery confirms one.
import Link from "next/link";
import React from "react";
import { FaArrowRight, FaTrophy } from "react-icons/fa";

const caseStudies = [
  {
    client: "Phyllo",
    focus: "API test automation",
    summary:
      "Phyllo's API had more than 5,000 test cases, and testing was stretching release cycles beyond 10 days. Testriq automated the API test suite with ReadyAPI, validating data integrity and the connections to creator platforms and live data feeds.",
    result: "Release cycles came down to two days.",
    href: "/phyllo-case-study",
  },
  {
    client: "Luep",
    focus: "Cross-platform regression automation",
    summary:
      "Luep's frequent updates were creating growing regression demand, and manual testing was slowing releases across web, Android and iOS. Testriq built automated functional and regression suites with Selenium, Appium and XCUITest.",
    result: "Consistent behaviour across all three platforms, and faster, more reliable releases.",
    href: "/luep-case-study",
  },
  {
    client: "Digiboxx",
    focus: "Sanity and regression automation",
    summary:
      "For the cloud-storage platform Digiboxx, Testriq automated the sanity and regression suites in Selenium (Java) alongside manual usability testing.",
    result: "Every code change was regression-checked before release.",
    href: "/digiboxx-case-study",
  },
];

const AutomationTestingCaseStudies: React.FC = () => {
  return (
    <section
      id="automation-results"
      aria-labelledby="automation-results-heading"
      className="py-16 px-8 md:px-12 lg:px-24 bg-gray-50 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center bg-brand-blue gap-2 text-white px-3 py-2 rounded-full mb-5">
            <FaTrophy aria-hidden="true" />
            <span className="text-sm">Case studies</span>
          </div>
          <h2
            id="automation-results-heading"
            className="text-3xl md:text-4xl font-bold text-gray-900"
          >
            Automation results from <span className="text-brand-blue">real projects</span>
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {caseStudies.map((study) => (
            <article
              key={study.client}
              className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm"
            >
              <h3 className="text-2xl font-bold text-gray-900">{study.client}</h3>
              <p className="text-brand-blue font-medium mb-4">{study.focus}</p>
              <p className="text-gray-700 leading-relaxed flex-grow">{study.summary}</p>
              <p className="mt-4 rounded-xl bg-green-50 px-4 py-3 text-sm font-semibold text-green-800">
                {study.result}
              </p>
              <Link
                href={study.href}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue hover:underline"
              >
                Read the {study.client} case study
                <FaArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AutomationTestingCaseStudies;
