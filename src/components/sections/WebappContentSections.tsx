// Server Components. Sections B–F (and the estimate note under H) of
// /web-application-testing-services, from the Batch 2 page-content brief
// (Dec 2026). They replace the "2026 Web QA Landscape" statistics, the
// compliance cards (SOC2 Type II / GDPR / CCPA claims), the tech-stack slider,
// the duplicated four-phase methodology with its stuck progress bars, and
// "Why Choose Our Web App Testing Services?".
//
// [CONFIRM] items still open are handled as the owner asked: keep what the
// live page already says, add nothing unconfirmed.
//  - Cloud device platforms: named as on the previous page (Sauce Labs,
//    BrowserStack, LambdaTest) until the owner confirms which are used.
//  - "Written test plan in the first week": no timeframe stated.
//  - Starting price: none; the brief's "fixed estimate" sentence instead.
import React from "react";

import { testimonials } from "@/lib/client-testimonials";
import {
  AreaTable,
  CaseStudyCards,
  ClientQuote,
  EstimateNote,
  SectionHeading,
  StepList,
} from "./ServiceContentBlocks";

/* Section B — What we test in a web application */
export function WebappWhatWeTest() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title={
            <>
              What we test in a <span className="text-brand-blue">web application</span>
            </>
          }
        />
        <AreaTable
          rows={[
            {
              area: "Functional and UI",
              check: "Every user journey against the acceptance criteria: sign-up, search, forms, payments, dashboards, roles and permissions",
              href: "/functional-testing-services",
              linkLabel: "Functional testing",
            },
            {
              area: "Cross-browser and responsive",
              check: "Layout and behaviour on Chrome, Safari, Firefox and Edge, on desktop, tablet and phone screen sizes",
              href: "/compatibility-testing-services",
              linkLabel: "Compatibility testing",
            },
            {
              area: "Accessibility",
              check: "WCAG 2.2 AA: automated scans plus manual keyboard and screen-reader passes",
              href: "/accessibility-testing-services",
              linkLabel: "Accessibility testing",
            },
            {
              area: "Security",
              check: "OWASP Top 10 checks, authentication and session handling, and input validation such as SQL injection and cross-site scripting",
              href: "/security-testing",
              linkLabel: "Security testing",
            },
            {
              area: "Performance",
              check: "Page and API response times under realistic load, and where the slowdown starts",
              href: "/performance-testing-services",
              linkLabel: "Performance testing",
            },
            {
              area: "APIs and integrations",
              check: "The APIs behind the UI, plus third-party services such as payments, email and maps",
              href: "/api-testing",
              linkLabel: "API testing",
            },
            {
              area: "Regression automation",
              check: "An automated suite that re-checks core journeys on every build",
              href: "/automation-testing-services",
              linkLabel: "Automation testing",
            },
            {
              area: "Usability",
              check: "Whether real users can complete tasks without help",
              href: "/usability-testing-services",
              linkLabel: "Usability testing",
            },
          ]}
        />
      </div>
    </section>
  );
}

/* Section C — Browser and device coverage */
const browsers = [
  { browser: "Chrome", desktop: "Windows, macOS", mobile: "Android" },
  { browser: "Safari", desktop: "macOS", mobile: "iOS (iPhone and iPad)" },
  { browser: "Firefox", desktop: "Windows, macOS", mobile: "Android" },
  { browser: "Edge", desktop: "Windows", mobile: "—" },
];

export function WebappBrowserCoverage() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-white">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title={
            <>
              Browser and <span className="text-brand-blue">device coverage</span>
            </>
          }
        />
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th scope="col" className="px-6 py-4 text-sm font-bold text-gray-900">Browser</th>
                <th scope="col" className="px-6 py-4 text-sm font-bold text-gray-900">Desktop</th>
                <th scope="col" className="px-6 py-4 text-sm font-bold text-gray-900">Mobile</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {browsers.map((b) => (
                <tr key={b.browser}>
                  <th scope="row" className="px-6 py-4 text-sm font-semibold text-gray-900">{b.browser}</th>
                  <td className="px-6 py-4 text-sm text-gray-700">{b.desktop}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{b.mobile}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-gray-700 leading-relaxed">
          We agree the exact browser versions and devices with you, based on your own
          analytics, so testing effort goes where your users are. Automated
          cross-browser runs use cloud device platforms such as BrowserStack, Sauce Labs
          and LambdaTest, and the riskiest journeys are also checked by hand.
        </p>
      </div>
    </section>
  );
}

/* Section D — How a web testing engagement works */
export function WebappEngagementSteps() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title={
            <>
              How a web testing <span className="text-brand-blue">engagement works</span>
            </>
          }
        />
        <StepList
          steps={[
            {
              title: "Requirements and risk review",
              text: "We read your product, its architecture and recent defect history, and identify the high-risk areas: checkout, payments, permissions, data imports.",
            },
            {
              title: "Written test plan",
              text: "You receive and sign off a plan covering scope, browsers and devices, test types and what is out of scope.",
            },
            {
              title: "Testing inside your sprint",
              text: "Functional, cross-browser and exploratory testing on each build, with defects logged in your tracker with steps, screenshots and environment details.",
            },
            {
              title: "Regression automation",
              text: "Once core journeys are stable, we automate them in Playwright, Cypress or Selenium and run them in your CI pipeline.",
            },
            {
              title: "Performance and security checks",
              text: "Before major releases.",
            },
            {
              title: "Release sign-off",
              text: "A clear go/no-go position for each release, with open defects ranked by severity.",
            },
          ]}
        />
      </div>
    </section>
  );
}

/* Section E — Web testing results (#web-results) */
export function WebappResults() {
  return (
    <section
      id="web-results"
      aria-labelledby="web-results-heading"
      className="py-16 px-8 md:px-12 lg:px-24 bg-white scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          id="web-results-heading"
          title={
            <>
              Web testing <span className="text-brand-blue">results</span>
            </>
          }
        />
        <CaseStudyCards
          items={[
            {
              client: "Homefacts",
              focus: "Real-estate search and data accuracy",
              text: "Homefacts had imprecise search results and data-accuracy issues across modules, and needed new features integrated safely. Testriq ran end-to-end QA from analysis to deployment, covering search accuracy, data integrity and the new features. After the release, daily registrations grew by about 50%.",
              href: "/home-facts-case-study",
            },
            {
              client: "RealtyTrac",
              focus: "Search, map views and mobile responsiveness",
              text: "Testriq tested RealtyTrac's improved search, new map views and mobile-responsive pages, and supported the launch of its sister sites HomeDisclosure, Bright and Trends.",
              href: "/realtytrac-case-study",
            },
            {
              client: "Canva",
              focus: "Frequent releases across web and apps",
              text: "Testriq has tested Canva's design platform since 2018 through major UI changes and feature launches, across web, Android and iOS, with full QA documentation.",
              href: "/canva-design-platform",
            },
          ]}
        />
        <div className="mt-10">
          <ClientQuote {...testimonials.canva} />
        </div>
      </div>
    </section>
  );
}

/* Section F — Tools we use */
const tools = [
  { group: "UI automation", list: "Playwright, Cypress, Selenium" },
  { group: "Performance", list: "Apache JMeter, k6" },
  { group: "Security", list: "OWASP ZAP, Burp Suite" },
  { group: "API", list: "Postman, REST Assured" },
  { group: "Cross-browser", list: "BrowserStack, Sauce Labs, LambdaTest" },
];

export function WebappTools() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title={
            <>
              Tools <span className="text-brand-blue">we use</span>
            </>
          }
        />
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((t) => (
            <div key={t.group} className="rounded-xl border border-gray-200 bg-white p-5">
              <dt className="text-sm font-semibold uppercase tracking-wide text-brand-blue">{t.group}</dt>
              <dd className="mt-1 text-gray-800">{t.list}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-center text-gray-700">
          We work in your existing tracker and CI (Jira, GitHub Actions, GitLab CI,
          Jenkins, Azure DevOps).
        </p>
      </div>
    </section>
  );
}

/* Under Section H — no price published yet */
export function WebappEstimateNote() {
  return (
    <EstimateNote>
      Share your platform and release cadence and we will send a fixed estimate.
    </EstimateNote>
  );
}
