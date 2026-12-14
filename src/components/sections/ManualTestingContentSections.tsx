// Server Components. Two sections the Batch 3 page-content brief (Dec 2026)
// adds to /manual-testing-services: when manual testing is the right choice
// (after the nine service cards) and what it costs (before the FAQs).
import Link from "next/link";
import React from "react";

import { CheckList, SectionHeading, linkClass } from "./ServiceContentBlocks";

export function ManualTestingWhenToUse() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-white">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title={
            <>
              When manual testing is the <span className="text-brand-blue">right choice</span>
            </>
          }
        />
        <p className="text-lg text-gray-700 mb-6">Manual testing is the better choice when:</p>
        <CheckList
          items={[
            <>
              <strong>The feature is new or still changing.</strong> A test that changes every
              sprint costs more to automate than to run by hand.
            </>,
            <>
              <strong>The question is &quot;is this good?&quot;, not &quot;does this work?&quot;</strong>{" "}
              Usability, wording, visual layout and first-time-user confusion need a person.
            </>,
            <>
              <strong>The risk is in the unexpected.</strong> Exploratory testing finds the
              defects no written test case anticipated.
            </>,
            <>
              <strong>The release is a one-off.</strong> A launch, a migration or an audit does
              not repay an automation build.
            </>,
          ]}
        />
        <p className="text-lg text-gray-700 mt-6 leading-relaxed">
          Automation is the better choice for stable checks that must run on every build, such as
          regression, smoke tests and data-heavy checks. Most products need both, and we tell you
          where the line is for yours. See{" "}
          <Link href="/manual-vs-automation-testing" className={linkClass}>
            manual vs automation testing
          </Link>{" "}
          and our{" "}
          <Link href="/automation-testing-services" className={linkClass}>
            automation testing services
          </Link>
          .
        </p>
      </div>
    </section>
  );
}

// The $400 bundle, the 5–10 business days and the two bug-verification cycles
// come from the live /pricing page (Web App Testing bundle, checked 11 Dec
// 2026). Keep the two pages in step if prices change. The dedicated and
// on-demand rates are not confirmed, so they read "On request".
const pricingRows = [
  {
    model: "Fixed-scope project",
    bestFor: "One release, launch or audit",
    price: (
      <>
        From $400 for a mid-size web app (10–20 screens), 5–10 business days, including two
        bug-verification cycles.{" "}
        <Link href="/pricing" className={linkClass}>
          See pricing
        </Link>
      </>
    ),
  },
  {
    model: "Dedicated tester or team",
    bestFor: "Products releasing every sprint",
    price: "Monthly, by team size. On request.",
  },
  {
    model: "On-demand hours",
    bestFor: "Work that arrives in bursts",
    price: "Hourly, from a pre-qualified bench. On request.",
  },
];

export function ManualTestingCosts() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title={
            <>
              What manual testing <span className="text-brand-blue">costs</span>
            </>
          }
          intro="The price depends on scope, not a fixed rate per test case. Three ways to buy it:"
        />
        <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white">
          <table className="w-full text-left text-sm md:text-base">
            <thead className="bg-gray-100 text-gray-900">
              <tr>
                <th scope="col" className="px-5 py-4 font-semibold">Model</th>
                <th scope="col" className="px-5 py-4 font-semibold">Best for</th>
                <th scope="col" className="px-5 py-4 font-semibold">Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {pricingRows.map((row) => (
                <tr key={row.model} className="align-top">
                  <th scope="row" className="px-5 py-4 font-semibold text-gray-900">
                    {row.model}
                  </th>
                  <td className="px-5 py-4 text-gray-700">{row.bestFor}</td>
                  <td className="px-5 py-4 text-gray-700">{row.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-gray-700 mt-6 text-center">
          For an estimate based on your own test scope, use the{" "}
          <Link href="/test-case-estimator" className={linkClass}>
            test case estimator
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
