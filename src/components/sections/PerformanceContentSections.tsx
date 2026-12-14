// Server Components. Sections B–I of /performance-testing-services, from the
// Batch 3 page-content brief (Dec 2026). They replace "The 5 Biggest Global
// Challenges in Performance Testing", the test-type slider with its "Success
// Rate" labels and five identical "Explore Load Testing Services" buttons, the
// latency widget with sample timings and its "sub-50ms P95" guarantee, the
// three repeated methodology blocks, the success-metric counters (600+, 85%,
// 10,000+, 99.9%) and the "Global Standards & Compliance" cards.
//
// [CONFIRM] items use the brief's fallbacks:
//  - LoadRunner: not confirmed, so not listed.
//  - Starting price: none; the "quoted after a scoping call" text instead.
//  - ISO / SOC 2: Testriq is not ISO certified and holds no SOC 2 report, so
//    only the data-masking line from the old compliance block is kept.
import Link from "next/link";
import React from "react";

import {
  AreaTable,
  CaseStudyCards,
  CheckList,
  SectionHeading,
  StepList,
  linkClass,
} from "./ServiceContentBlocks";

/* Section B — Types of performance testing */
export function PerformanceTestTypes() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title={
            <>
              Types of <span className="text-brand-blue">performance testing</span>
            </>
          }
        />
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th scope="col" className="px-6 py-4 text-sm font-bold text-gray-900">Test</th>
                <th scope="col" className="px-6 py-4 text-sm font-bold text-gray-900">The question it answers</th>
                <th scope="col" className="px-6 py-4 text-sm font-bold text-gray-900">What we do</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {testTypes.map((t) => (
                <tr key={t.test} className="align-top">
                  <th scope="row" className="px-6 py-4 text-sm font-semibold text-gray-900">{t.test}</th>
                  <td className="px-6 py-4 text-sm text-gray-700">{t.question}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">
                    {t.what}
                    {t.href && (
                      <>
                        {" "}
                        <Link href={t.href} className={linkClass}>
                          {t.linkLabel}
                        </Link>
                      </>
                    )}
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

const testTypes: {
  test: string;
  question: string;
  what: string;
  href?: string;
  linkLabel?: string;
}[] = [
  {
    test: "Load testing",
    question: "Does the system meet its SLA at expected traffic?",
    what: "Simulate your normal and peak concurrent users and measure response times and errors",
  },
  {
    test: "Stress testing",
    question: "Where does it break, and does it recover?",
    what: "Increase load past the limit, find the breaking point, and check that the system degrades and recovers cleanly",
  },
  {
    test: "Spike testing",
    question: "Can it survive a sudden surge?",
    what: "Jump from normal to peak load in seconds, as in a sale, a launch or a campaign",
  },
  {
    test: "Soak (endurance) testing",
    question: "Does it stay stable for hours?",
    what: "Hold steady load for a long period to expose memory leaks and slow resource exhaustion",
  },
  {
    test: "Scalability testing",
    question: "Does adding servers add capacity?",
    what: "Measure how throughput changes as instances or nodes are added, and check auto-scaling rules",
  },
  {
    test: "Volume testing",
    question: "Does it cope with large data?",
    what: "Test with production-size databases and heavy queries",
  },
  {
    test: "API and latency testing",
    question: "Which step in a request is slow?",
    what: "Break response time into DNS, TLS, gateway, service and database time.",
    href: "/performance-testing-services/latency-testing",
    linkLabel: "Latency testing",
  },
];

/* Section C — What we measure */
export function PerformanceWhatWeMeasure() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-white">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title={
            <>
              What we <span className="text-brand-blue">measure</span>
            </>
          }
        />
        <CheckList
          items={[
            "Response time at the median and at the slow end (P95 and P99), because averages hide the users who wait longest",
            "Throughput: requests or transactions per second",
            "Error rate under load, and the load level where errors begin",
            "Resource use: CPU, memory, database connections, queue depth and cache hit rate on every tier",
            "Saturation point: the load at which response times rise sharply, which sets your real capacity",
          ]}
        />
        <p className="mt-6 text-gray-700 leading-relaxed">
          Every number is reported against the target you set, such as &ldquo;95% of
          checkout requests under 2 seconds at 5,000 users&rdquo;.
        </p>
      </div>
    </section>
  );
}

/* Section D — How a performance testing engagement works */
export function PerformanceEngagementSteps() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title={
            <>
              How a performance testing <span className="text-brand-blue">engagement works</span>
            </>
          }
        />
        <StepList
          steps={[
            {
              title: "Targets and traffic model",
              text: "We agree the SLAs, the critical journeys (log-in, search, checkout, API calls), and a traffic model built from your analytics.",
            },
            {
              title: "Environment and tools",
              text: "We choose JMeter, k6 or Gatling to fit your stack, and confirm that the test environment is close enough to production for the results to mean something.",
            },
            {
              title: "Realistic scripts",
              text: "Journeys with think time and varied test data, so the load behaves like people rather than a single repeated request.",
            },
            {
              title: "Execution",
              text: "Load generated from cloud servers, in more than one region where your users are spread out, while we monitor every tier.",
            },
            {
              title: "Analysis and re-test",
              text: "Bottlenecks traced to their cause, fixes recommended, and the test re-run to prove the fix worked.",
            },
          ]}
        />
      </div>
    </section>
  );
}

/* Section E — Tools */
export function PerformanceTools() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-white">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title={
            <>
              <span className="text-brand-blue">Tools</span> we use
            </>
          }
        />
        <AreaTable
          areaLabel="Purpose"
          rows={[
            {
              area: "Load generation",
              check: "Apache JMeter, k6, Gatling, RedLine13 on AWS",
              href: "/jmeter-performance-testing-services",
              linkLabel: "JMeter performance testing",
            },
            {
              area: "Monitoring and diagnosis",
              check: "New Relic, Dynatrace, Grafana and Prometheus, or the APM you already use",
            },
            {
              area: "CI/CD",
              check: "k6 or JMeter performance checks run in Jenkins, GitHub Actions or GitLab CI, with fail thresholds on key journeys",
            },
          ]}
        />
        <p className="mt-6 text-gray-700 leading-relaxed">
          Not sure which tool fits?{" "}
          <Link href="/jmeter-vs-k6" className={linkClass}>
            Compare JMeter and k6
          </Link>
          .
        </p>
      </div>
    </section>
  );
}

/* Section F — What you receive */
export function PerformanceDeliverables() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title={
            <>
              What you <span className="text-brand-blue">receive</span>
            </>
          }
        />
        <CheckList
          items={[
            "The test plan: scenarios, user mix, ramp-up profile and pass/fail targets",
            "Results against each target, with response-time percentiles, throughput and error rates",
            "A bottleneck list, each item traced to its cause, with evidence and a recommended fix",
            "A capacity statement: the load your system handled within the SLA, and where it failed",
            "A re-test after fixes, compared with the first run",
          ]}
        />
        <p className="mt-6 text-gray-700 leading-relaxed">
          Test data is masked so no personal data is used in load tests.
        </p>
      </div>
    </section>
  );
}

/* Section G — Performance testing results (#performance-results) */
export function PerformanceResults() {
  return (
    <section
      id="performance-results"
      aria-labelledby="performance-results-heading"
      className="py-16 px-8 md:px-12 lg:px-24 bg-white scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          id="performance-results-heading"
          title={
            <>
              Performance testing <span className="text-brand-blue">results</span>
            </>
          }
        />
        <CaseStudyCards
          items={[
            {
              client: "RC Pets",
              focus: "10,000 concurrent users before a growth push",
              text: "After acquiring RC Pets, ASC Creative needed to know whether the store could handle the expected surge in traffic. Testriq validated the scripts with 100 users on local machines, then used RedLine13 on AWS to generate 10,000 concurrent users from servers in several locations. The application supported 10,000 concurrent users with an average page load time under 5 seconds, and the bottlenecks found along the way were fixed.",
              href: "/rc-pets-case-study",
            },
            {
              client: "WorkSocial",
              focus: "Load testing alongside functional and compatibility testing",
              text: "Testriq load-tested the WorkSocial platform with Apache JMeter up to 1,000 concurrent users, and tested it on web, Android, iOS and Mac desktops in the same engagement.",
              href: "/worksocial-case-study",
            },
            {
              client: "LeadoConnect",
              focus: "A B2B platform under heavy user load",
              text: "Load, stress and scalability testing with Apache JMeter showed how the lead-generation platform behaved under heavy load and as it grew, with regression testing keeping later releases stable.",
              href: "/leadoconnect-case-study",
            },
          ]}
        />
      </div>
    </section>
  );
}

/* Section H — Performance testing by industry */
export function PerformanceByIndustry() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title={
            <>
              Performance testing <span className="text-brand-blue">by industry</span>
            </>
          }
        />
        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">E-commerce</h3>
            <p className="text-gray-700 leading-relaxed">
              Sale-day and launch traffic, checkout and payment stability, and search
              under load.
            </p>
            <p className="mt-4 text-sm">
              <Link href="/e-commerce-testing-services" className={linkClass}>
                E-commerce testing services
              </Link>{" "}
              ·{" "}
              <Link href="/blog/post/performance-load-testing-for-e-commerce-sites" className={linkClass}>
                Load testing for e-commerce sites
              </Link>
            </p>
          </article>
          <article className="rounded-2xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">SaaS</h3>
            <p className="text-gray-700 leading-relaxed">
              Multi-tenant load, API rate limits, and noisy-neighbour effects between
              tenants.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

/* Section I — What performance testing costs */
export function PerformancePricing() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-white">
      <div className="max-w-3xl mx-auto">
        <SectionHeading
          title={
            <>
              What performance testing <span className="text-brand-blue">costs</span>
            </>
          }
        />
        <p className="text-center text-gray-700 leading-relaxed">
          Every performance test is quoted after a 30-minute scoping call, because the
          cost depends on the number of journeys, the user load and the environment.
          You get a fixed price before work starts.
        </p>
      </div>
    </section>
  );
}
