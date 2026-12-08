// Server Components. The two proof sections the Batch 2 page-content brief
// (Dec 2026) adds to /quality-assurance-services after "How We Work": named
// client quotes with the review-score strip, and recent QA work. The page had
// no proof section; everything here is already published elsewhere on the site.
//
// Quick-wins check (Dec 2026): the Digiboxx quote is swapped for Kanishka's,
// one of the four case-study quotes credited to a named client person, and
// Phyllo is added to the recent work.
import React from "react";

import { testimonials } from "@/lib/client-testimonials";
import ReviewPlatformsStrip from "./ReviewPlatformsStrip";
import { CaseStudyCards, ClientQuote, SectionHeading } from "./ServiceContentBlocks";

export function QAServicesClientQuotes() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title={
            <>
              What clients <span className="text-brand-blue">say</span>
            </>
          }
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {[testimonials.canva, testimonials.ragnar, testimonials.kanishka].map((t) => (
            <ClientQuote key={t.name} {...t} />
          ))}
        </div>
        <ReviewPlatformsStrip className="mt-10" />
      </div>
    </section>
  );
}

export function QAServicesRecentWork() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-white">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title={
            <>
              Recent <span className="text-brand-blue">QA work</span>
            </>
          }
        />
        <CaseStudyCards
          items={[
            {
              client: "Canva",
              focus: "QA across web, Android and iOS since 2018",
              text: "Supporting frequent releases with full test documentation.",
              href: "/canva-design-platform",
            },
            {
              client: "Homefacts",
              focus: "End-to-end QA for a real-estate platform",
              text: "Search accuracy and data integrity across modules; daily registrations grew by about 50% after the release.",
              href: "/home-facts-case-study",
            },
            {
              client: "Kanishka Software",
              focus: "A mobile app on a strict deadline",
              text: "Structured QA from requirements to execution; the client rated the engagement 5 out of 5.",
              href: "/kanishka-mobile-app",
            },
            {
              client: "Phyllo",
              focus: "API test automation",
              text: "More than 5,000 API test cases automated; release cycles came down from more than 10 days to two.",
              href: "/phyllo-case-study",
            },
          ]}
        />
      </div>
    </section>
  );
}
