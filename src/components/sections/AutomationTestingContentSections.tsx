// Server Components. Sections B, D, F and G of /automation-testing-services,
// added for the Batch 1 page-content brief (Dec 2026).
//
// They replace the framework slider and tool cards (per-tool "success rates"
// nobody could source, and every card linking to Selenium), the "2026 ROI gap"
// section, and the "frameworks don't break" cards (unsourced "80% faster" and
// "500+ tests" figures).
//
// Copy rules from the brief: no figure goes on this page unless it comes from
// Testriq's own project records. Prices and the AI-assisted-locator claim are
// left out until delivery confirms them — see the [CONFIRM] items in the brief.
import Link from "next/link";
import React from "react";
import { FaArrowRight, FaCheckCircle } from "react-icons/fa";

const linkClass = "text-brand-blue font-semibold underline hover:text-blue-800";

function SectionHeading({
  title,
  intro,
}: {
  title: React.ReactNode;
  intro?: React.ReactNode;
}) {
  return (
    <div className="text-center mb-10">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{title}</h2>
      {intro && (
        <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">{intro}</p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section B — What we automate                                        */
/* ------------------------------------------------------------------ */

const automationAreas: {
  what: string;
  detail: string;
  tools: string;
  links: { label: string; href: string }[];
}[] = [
  {
    what: "Web application testing",
    detail: "end-to-end user journeys, cross-browser runs",
    tools: "Selenium, Playwright, Cypress",
    links: [
      { label: "Selenium", href: "/selenium-testing-services" },
      { label: "Playwright", href: "/playwright-testing-services" },
      { label: "Cypress", href: "/cypress-testing-services" },
    ],
  },
  {
    what: "Mobile app testing",
    detail: "native and hybrid apps on Android and iOS",
    tools: "Appium, XCUITest",
    links: [{ label: "Appium mobile testing", href: "/appium-mobile-testing-services" }],
  },
  {
    what: "API testing",
    detail: "contracts, business logic and data integrity behind the UI",
    tools: "Postman, ReadyAPI",
    links: [{ label: "API testing", href: "/api-testing" }],
  },
  {
    what: "Regression and sanity suites",
    detail: "the checks that must pass before every release",
    tools: "Your chosen framework",
    links: [{ label: "Regression testing", href: "/regression-testing" }],
  },
  {
    what: "Performance test scripts",
    detail: "load and stress scenarios that run on schedule",
    tools: "JMeter, k6",
    links: [{ label: "Performance testing", href: "/performance-testing-services" }],
  },
  {
    what: "CI/CD integration",
    detail: "suites triggered on every commit, with results in your pull requests",
    tools: "Jenkins, GitLab CI, GitHub Actions, Azure DevOps",
    links: [
      { label: "Continuous testing", href: "/continuous-testing-services-cicd-pipeline" },
    ],
  },
];

export function AutomationWhatWeAutomate() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title={
            <>
              What we <span className="text-brand-blue">automate</span>
            </>
          }
          intro="We automate the checks that slow your releases down, and leave to people the testing that needs judgment."
        />

        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th scope="col" className="px-6 py-4 text-sm font-bold text-gray-900">
                  What we automate
                </th>
                <th scope="col" className="px-6 py-4 text-sm font-bold text-gray-900">
                  Typical tools
                </th>
                <th scope="col" className="px-6 py-4 text-sm font-bold text-gray-900">
                  Learn more
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {automationAreas.map((area) => (
                <tr key={area.what} className="align-top">
                  <td className="px-6 py-4 text-sm text-gray-700">
                    <span className="font-semibold text-gray-900">{area.what}</span> —{" "}
                    {area.detail}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">{area.tools}</td>
                  <td className="px-6 py-4 text-sm">
                    {area.links.map((l, i) => (
                      <React.Fragment key={l.href}>
                        {i > 0 && <span className="text-gray-400"> · </span>}
                        <Link href={l.href} className={linkClass}>
                          {l.label}
                        </Link>
                      </React.Fragment>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section D — Ways to work with us, and what affects cost             */
/* ------------------------------------------------------------------ */

const engagementModels = [
  {
    model: "Dedicated QA team",
    bestWhen: "You want the automation outcome owned end to end",
    href: "/dedicated-qa-team",
  },
  {
    model: "Hire an automation engineer",
    bestWhen: "Automation is a permanent part of your roadmap",
    href: "/hire-qa-engineer",
  },
  {
    model: "QA engineer on demand",
    bestWhen: "Work arrives in bursts, around releases",
    href: "/qa-engineer-on-demand",
  },
  {
    model: "Staff augmentation",
    bestWhen: "You run the process and need extra hands",
    href: "/staff-augmentation",
  },
];

export function AutomationWaysToWork() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-white">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title={
            <>
              Ways to work with us, and <span className="text-brand-blue">what affects cost</span>
            </>
          }
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {engagementModels.map((m) => (
            <Link
              key={m.href}
              href={m.href}
              className="group flex flex-col rounded-xl border border-gray-200 bg-gray-50 p-6 transition-shadow hover:shadow-md"
            >
              <span className="text-lg font-semibold text-gray-900 group-hover:text-brand-blue">
                {m.model}
              </span>
              <span className="mt-1 text-sm text-gray-600">Best when: {m.bestWhen}</span>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue">
                Learn more <FaArrowRight className="h-3 w-3" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-8 space-y-3 text-gray-700 leading-relaxed">
          <p>
            <strong className="text-gray-900">What drives the cost:</strong> the number of
            platforms (web, Android, iOS, API), the size of the regression suite you want
            automated, whether we start from scratch or repair an existing suite, CI/CD
            setup work, and how much ongoing maintenance you need.
          </p>
          <p>
            Tell us what you test manually today and we will send a fixed estimate.
          </p>
          <p>Every model runs under the same ISO 9001 and ISO/IEC 27001 controls.</p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section F — What to automate first, and what to keep manual         */
/* ------------------------------------------------------------------ */

const automateFirst = [
  "Smoke tests that decide whether a build is worth testing at all",
  "Regression checks on your most-used and highest-revenue flows: sign-up, login, checkout, payments",
  "API tests, because they are fast, stable and catch problems before the UI does",
  "Cross-browser and cross-device runs that are tedious to repeat by hand",
];

export function AutomationWhatToAutomateFirst() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title={
            <>
              What to automate first, and <span className="text-brand-blue">what to keep manual</span>
            </>
          }
          intro="Not everything should be automated. We usually start with:"
        />

        <ul className="space-y-3 bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
          {automateFirst.map((item) => (
            <li key={item} className="flex items-start gap-3 text-gray-700">
              <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-gray-700 leading-relaxed">
          We keep exploratory testing, usability and one-off checks manual, because a
          person finds those problems faster.{" "}
          <Link href="/manual-vs-automation-testing" className={linkClass}>
            See how we split the work
          </Link>{" "}
          ·{" "}
          <Link href="/manual-testing-services" className={linkClass}>
            Manual testing services
          </Link>
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section G — How we keep automated suites from breaking              */
/* ------------------------------------------------------------------ */

const stabilityPractices = [
  {
    title: "Page Object Model",
    text: "Test logic is separated from page locators, so a UI change means one fix, not fifty.",
  },
  {
    title: "Stable test data and environments",
    text: "Tests start from a known state every run.",
  },
  {
    title: "Parallel runs",
    text: "On Selenium Grid or BrowserStack, so the full suite finishes in your pipeline's time budget.",
  },
  {
    title: "Failure triage",
    text: "Every failure is classified as product bug, test bug or environment issue, and test bugs are fixed in the same sprint.",
  },
];

export function AutomationKeepSuitesStable() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-white">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title={
            <>
              How we keep automated suites <span className="text-brand-blue">from breaking</span>
            </>
          }
          intro="A suite that fails randomly gets ignored. We build to avoid that:"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stabilityPractices.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-blue-100 bg-blue-50 p-6"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{p.title}</h3>
              <p className="text-sm text-gray-700 leading-relaxed">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
