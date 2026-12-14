// Server Component. "Manual testing results" — Batch 3 page-content brief
// (Dec 2026), Change 8.
//
// This replaces three anonymous success stories ("Global Retail Corporation",
// "Medical Software Company", "Regional Banking Institution") whose quotes
// were signed only with initials. A testimonial that cannot be traced to a
// real customer is the riskiest claim a page can make, so they were removed
// rather than reworded. Every case below has a published case study, and the
// three quotes are the named ones already on the homepage, copied verbatim
// from src/lib/client-testimonials.ts.
import Link from "next/link";
import React from "react";

import { testimonials, type ClientTestimonial } from "@/lib/client-testimonials";
import { SectionHeading, linkClass } from "./ServiceContentBlocks";

interface ManualCase {
  client: string;
  headline: string;
  text: string;
  href: string;
  quote?: ClientTestimonial;
}

const cases: ManualCase[] = [
  {
    client: "Canva",
    headline: "Years of releases across web, Android and iOS",
    text: "Testriq has supported Canva's releases since 2018 through major UI changes and new features, keeping releases free of serious defects and QA documentation complete across platforms.",
    href: "/canva-design-platform",
    quote: testimonials.canva,
  },
  {
    client: "Ragnar",
    headline: "An ongoing dedicated QA team",
    text: "A global sports and fitness platform that runs marathons and virtual races. Testriq provides QA across its web platform, mobile app and virtual race features, including data migration from older systems.",
    href: "/ragnar-sports-platform",
    quote: testimonials.ragnar,
  },
  {
    client: "Digiboxx",
    headline: "Manual testing alongside automation",
    text: "Manual testing found usability and functionality issues, while automated sanity and regression suites in Selenium cut the time needed for each release.",
    href: "/digiboxx-case-study",
    quote: testimonials.digiboxx,
  },
  {
    client: "WorkSocial",
    headline: "Functional, usability and compatibility testing",
    text: "Manual testing of core functions, interface and user experience across web, Android, iOS and Mac desktops, alongside load testing to 1,000 concurrent users.",
    href: "/worksocial-case-study",
  },
];

const ManualTestingCaseStudies: React.FC = () => {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-white">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title={
            <>
              Manual testing <span className="text-brand-blue">results</span>
            </>
          }
        />
        <div className="grid gap-6 md:grid-cols-2">
          {cases.map((c) => (
            <article
              key={c.href}
              className="flex flex-col rounded-2xl border border-gray-200 bg-gray-50 p-6 md:p-8"
            >
              <p className="text-sm font-semibold uppercase tracking-wide text-brand-blue">
                {c.client}
              </p>
              <h3 className="mt-2 text-xl font-bold text-gray-900">{c.headline}</h3>
              <p className="mt-3 text-gray-700 leading-relaxed">{c.text}</p>
              {c.quote && (
                <figure className="mt-5 border-l-4 border-brand-blue pl-4">
                  <blockquote className="italic text-gray-800">
                    &ldquo;{c.quote.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-2 text-sm text-gray-600">
                    — {c.quote.name}, {c.quote.role}
                  </figcaption>
                </figure>
              )}
              <Link href={c.href} className={`mt-auto pt-5 ${linkClass}`}>
                Read the {c.client} case study
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ManualTestingCaseStudies;
