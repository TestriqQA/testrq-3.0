// Server Components. Sections B, D, E, F, G and H of /qa-outsourcing-services,
// added for the Batch 1 page-content brief (Dec 2026). They add what page-1
// competitors show and this page lacked: a buyer-first "is this right for you",
// onboarding steps, working-hours detail, security, an India section and case
// studies.
//
// Left out until delivery confirms them (see the brief's [CONFIRM] list):
//  - the IP-ownership bullet in Security ("test cases, scripts and reports we
//    create for you are yours") and its FAQ;
//  - any claim that the two-week timeline applies to every model and market.
//    The day-by-day steps themselves match the London page.
import Link from "next/link";
import React from "react";
import { FaArrowRight, FaCheckCircle } from "react-icons/fa";

const linkClass = "text-brand-blue font-semibold underline hover:text-blue-800";

function SectionHeading({
  id,
  title,
  intro,
}: {
  id?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
}) {
  return (
    <div className="text-center mb-10">
      <h2 id={id} className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
        {title}
      </h2>
      {intro && (
        <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">{intro}</p>
      )}
    </div>
  );
}

function CheckList({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 text-gray-700 leading-relaxed">
          <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Section B — Is outsourcing QA right for your team?                  */
/* ------------------------------------------------------------------ */

export function QAOutsourcingIsItRight() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-white">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title={
            <>
              Is outsourcing QA <span className="text-brand-blue">right for your team</span>?
            </>
          }
          intro="Outsourcing QA usually pays off when one or more of these is true:"
        />
        <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 md:p-8">
          <CheckList
            items={[
              "Developers are testing their own code, and bugs keep reaching customers",
              "Releases wait for QA, because hiring testers takes months",
              "Testing load spikes around releases and drops between them",
              "You need specialist skills occasionally — performance, security or mobile device coverage — that do not justify a full-time hire",
              "You want an independent view of quality before a major launch",
            ]}
          />
        </div>
        <p className="mt-6 text-gray-700 leading-relaxed">
          It is usually not the right move if your product is still a prototype that
          changes every week, or if regulation requires testers on your premises. In that
          case, a short consultation is more useful than a contract.
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section D — Your first two weeks (#first-two-weeks)                 */
/* ------------------------------------------------------------------ */

const firstTwoWeeks = [
  {
    when: "Day 1",
    title: "Kick-off",
    text: "We agree your release calendar, environments, access, and the requirements that apply to your market.",
  },
  {
    when: "Days 2–3",
    title: "Risk review",
    text: "We review the product and send you a written test approach to sign off.",
  },
  {
    when: "Days 4–8",
    title: "Build",
    text: "Testers join your Jira, Slack and CI/CD. We write test cases, build the first automated regression and API checks in your repository, and run exploratory sessions on the riskiest user journeys.",
  },
  {
    when: "Day 9",
    title: "First full run",
    text: "Against your staging build. Defects go into your tracker with reproduction steps.",
  },
  {
    when: "Days 10–14",
    title: "Settle in",
    text: "We agree the reporting rhythm and the coverage targets for the next sprint.",
  },
];

export function QAOutsourcingFirstTwoWeeks() {
  return (
    <section
      id="first-two-weeks"
      aria-labelledby="first-two-weeks-heading"
      className="py-16 px-8 md:px-12 lg:px-24 bg-gray-50 scroll-mt-24"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          id="first-two-weeks-heading"
          title={
            <>
              Your <span className="text-brand-blue">first two weeks</span>
            </>
          }
        />
        <ol className="space-y-4">
          {firstTwoWeeks.map((step) => (
            <li
              key={step.when}
              className="flex flex-col gap-2 rounded-2xl border border-gray-200 bg-white p-6 sm:flex-row sm:gap-6"
            >
              <span className="text-sm font-bold uppercase tracking-wide text-brand-blue sm:w-28 sm:flex-shrink-0 sm:pt-0.5">
                {step.when}
              </span>
              <span className="text-gray-700 leading-relaxed">
                <strong className="text-gray-900">{step.title}.</strong> {step.text}
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm text-gray-600">
          This matches the onboarding described on our{" "}
          <Link href="/software-qa-testing-services-in-london" className={linkClass}>
            London page
          </Link>
          .
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section E — Working hours that overlap with yours                   */
/* ------------------------------------------------------------------ */

export function QAOutsourcingWorkingHours() {
  const regions = [
    {
      title: "UK and EU teams",
      body: (
        <>
          India Standard Time is 4½ hours ahead of the UK in British Summer Time and 5½
          hours ahead the rest of the year, so our working day covers your morning and
          early afternoon. Stand-ups, defect triage and release calls fit inside that
          window.{" "}
          <Link href="/software-qa-testing-services-in-london" className={linkClass}>
            UK details
          </Link>
        </>
      ),
    },
    {
      title: "US teams",
      body: (
        <>
          We run an overnight cycle. Your CI publishes a build at the end of your day, our
          engineers in Mumbai review every failure and verify fixes while you sleep, and
          the results are in your tracker when you start.{" "}
          <Link href="/software-qa-testing-services-in-new-york" className={linkClass}>
            US East Coast details
          </Link>
        </>
      ),
    },
    {
      title: "UAE and India",
      body: <>Our hours overlap fully with Gulf and Indian working days.</>,
    },
  ];

  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-white">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title={
            <>
              Working hours that <span className="text-brand-blue">overlap with yours</span>
            </>
          }
        />
        <div className="grid gap-6 md:grid-cols-3">
          {regions.map((r) => (
            <div key={r.title} className="rounded-2xl border border-indigo-100 bg-indigo-50 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{r.title}</h3>
              <p className="text-sm text-gray-700 leading-relaxed">{r.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section F — Security, confidentiality and IP                        */
/* ------------------------------------------------------------------ */

export function QAOutsourcingSecurity() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title={
            <>
              {/* Brief's heading is "Security, confidentiality and IP" — restore
                  "and IP" together with the IP bullet once terms are confirmed. */}
              Security and <span className="text-brand-blue">confidentiality</span>
            </>
          }
        />
        <div className="rounded-2xl border border-gray-200 bg-white p-6 md:p-8">
          <CheckList
            items={[
              "We sign an NDA before we see your product.",
              "Our processes are aligned with ISO 9001 and ISO/IEC 27001, and SOC 2-aligned for handling your data.",
              "Access to your systems and test data is granted per person and removed at the end of the engagement.",
            ]}
          />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section G — Outsourcing QA to India: what to expect                 */
/* ------------------------------------------------------------------ */

export function QAOutsourcingIndia() {
  const points = [
    {
      title: "Cost",
      text: "Lower than an in-house team in the US, UK or EU, mainly because you avoid hiring, training, tooling and infrastructure costs.",
    },
    {
      title: "Communication",
      text: "Your testers write in your tracker, join your stand-ups if you want them to, and report in English on a schedule you set.",
    },
    {
      title: "Time zones",
      text: "Covered above: real-time overlap for UK, EU, UAE and India; an overnight cycle for the US.",
    },
    {
      title: "Quality of testers",
      text: "Our engineers hold ISTQB certifications, and the people named on this page work on client projects.",
    },
  ];

  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-white">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title={
            <>
              Outsourcing QA to India: <span className="text-brand-blue">what to expect</span>
            </>
          }
          intro="Our team is based in Mumbai. For teams outsourcing to India for the first time, the questions we hear most are:"
        />
        <dl className="grid gap-6 sm:grid-cols-2">
          {points.map((p) => (
            <div key={p.title} className="rounded-2xl border border-gray-200 bg-gray-50 p-6">
              <dt className="text-lg font-semibold text-gray-900 mb-2">{p.title}</dt>
              <dd className="text-sm text-gray-700 leading-relaxed">{p.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Section H — Results from outsourced QA engagements                  */
/* ------------------------------------------------------------------ */

const results = [
  {
    client: "Ragnar",
    focus: "Ongoing QA for a sports-events platform",
    text: "Testriq provided continuous QA across the CMS, Team Center, Hub and mobile apps, including a data migration from legacy files, while the new platform was built in two to three months.",
    href: "/ragnar-sports-platform",
  },
  {
    client: "LeadoConnect",
    focus: "Long-term QA partner for a B2B platform",
    text: "In an ongoing partnership, Testriq ran functional, performance, security and regression testing, using JMeter, OWASP ZAP and Jenkins, so each update shipped without breaking existing features.",
    href: "/leadoconnect-case-study",
  },
  {
    client: "Phyllo",
    focus: "API automation that cut release cycles",
    text: "More than 5,000 test cases had stretched releases beyond 10 days; automating the API suite brought them down to two days.",
    href: "/phyllo-case-study",
  },
];

export function QAOutsourcingResults() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title={
            <>
              Results from <span className="text-brand-blue">outsourced QA engagements</span>
            </>
          }
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {results.map((r) => (
            <article
              key={r.client}
              className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm"
            >
              <h3 className="text-2xl font-bold text-gray-900">{r.client}</h3>
              <p className="text-brand-blue font-medium mb-4">{r.focus}</p>
              <p className="text-gray-700 leading-relaxed flex-grow">{r.text}</p>
              <Link
                href={r.href}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue hover:underline"
              >
                Read the {r.client} case study
                <FaArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
