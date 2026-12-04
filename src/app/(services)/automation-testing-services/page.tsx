import type { Metadata } from "next";
import MainLayout from "@/components/layout/MainLayout";
import StructuredData, {
  automationTestingServiceSchema,
  createCanonicalBreadcrumb,
  createFaqPageSchema,
} from "@/components/seo/StructuredData";
import { buildPageMetadata } from "@/lib/seo/metadata";

import AutomationTestingHeroSection from "@/components/sections/AutomationTestingHeroSection";
import {
  AutomationWhatWeAutomate,
  AutomationWaysToWork,
  AutomationWhatToAutomateFirst,
  AutomationKeepSuitesStable,
} from "@/components/sections/AutomationTestingContentSections";
import AutomationTestingProvenTestingProcess from "@/components/sections/AutomationTestingProvenTestingProcess";
import AutomationTestingCaseStudies from "@/components/sections/AutomationTestingCaseStudies";
import AutomationTestingFAQs from "@/components/sections/AutomationTestingFAQs";
import AutomationTestingReadyToEnsureQuality from "@/components/sections/AutomationTestingReadyToEnsureQuality";
import QAOutsourcingReviews from "@/components/sections/QAOutsourcingReviews";
import ServiceCrossLinks from "@/components/sections/ServiceCrossLinks";
import ServiceTeamSection, { AUTOMATION_TEAM } from "@/components/sections/ServiceTeamSection";
import ServiceLastUpdated from "@/components/sections/ServiceLastUpdated";

import { qaOutsourcingReviews } from "../qa-outsourcing-services/reviewsData";
import { automationTestingFaqs } from "./faqs";

export const revalidate = 3600;

// Page rebuilt from the Batch 1 page-content brief (Dec 2026, rows 2/3/5/6 of
// the Keyword Ranking Recovery & Growth Strategy). Title, description, H1 and
// section copy come from that brief.
//
// The description is the shorter wording from the Batch 1 go-live review
// (162 characters, so Google does not cut it off). The brief's first choice
// ends "Pilot plan in 2 weeks", which is waiting on delivery to confirm; swap
// it in only once they do.
export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    pathname: "/automation-testing-services",
    title: "Automation Testing Services & QA Automation | Testriq",
    description:
      "Automation testing services by named QA engineers: Playwright, Selenium, Cypress and Appium suites in your CI/CD, with a coverage plan before any code is written.",
    ogImage: {
      url: "https://www.testriq.com/OG/Automation-testing-service-og-image.webp",
      width: 2752,
      height: 1536,
      alt: "Automation Testing Services - Testriq",
      type: "image/webp",
    },
    keywords: [
      "automation testing services",
      "test automation services",
      "automated testing services",
      "qa automation services",
    ],
  });
}

// Section I — two reviews reused from the QA outsourcing page, picked by the
// engagement they describe (automation work and regression work). Looked up
// rather than copied so the text and the Clutch source link stay in one place.
const AUTOMATION_REVIEW_TITLES = [
  "Consumer Products & Services Company — Bengaluru, India",
  "Visual Software Company — Australia",
];
const automationReviews = AUTOMATION_REVIEW_TITLES.map((title) => {
  const review = qaOutsourcingReviews.find((r) => r.authorTitle === title);
  if (!review) throw new Error(`reviewsData.ts has no review for "${title}"`);
  return review;
});

export default function AutomationTestingServices() {
  return (
    <div>
      <StructuredData data={automationTestingServiceSchema} />
      <StructuredData
        data={createCanonicalBreadcrumb(
          "/automation-testing-services",
          "Automation Testing Services"
        )}
      />
      {/* Same array as the visible FAQ section, so the two always match. */}
      <StructuredData data={createFaqPageSchema(automationTestingFaqs)} />
      <MainLayout>
        {/* A — Hero */}
        <AutomationTestingHeroSection />
        {/* B — What we automate */}
        <AutomationWhatWeAutomate />
        {/* C — How an automation engagement works */}
        <AutomationTestingProvenTestingProcess />
        {/* D — Ways to work with us, and what affects cost */}
        <AutomationWaysToWork />
        {/* E — Automation results from real projects (#automation-results) */}
        <AutomationTestingCaseStudies />
        {/* F — What to automate first, and what to keep manual */}
        <AutomationWhatToAutomateFirst />
        {/* G — How we keep automated suites from breaking */}
        <AutomationKeepSuitesStable />
        {/* H — Who you'll work with */}
        <ServiceTeamSection people={AUTOMATION_TEAM} />
        {/* I — What clients say */}
        <QAOutsourcingReviews reviews={automationReviews} showPlatforms={false} />
        <ServiceLastUpdated slug="automation-testing-services" />
        {/* J — FAQs */}
        <AutomationTestingFAQs faqs={automationTestingFaqs} />
        {/* Kept at the team's request, and serves as the page's closing call to
            action (with schedule/phone/email options). The brief's Section K
            block ("Get an automation plan for your product") was removed at
            the team's request, so <ServiceCta> is not rendered here. */}
        <AutomationTestingReadyToEnsureQuality />
        {/* L — Related services. Mapping lives in src/lib/seo/related-services.ts.
            In the body, not the footer: nav and footer links are boilerplate
            Google discounts. */}
        <ServiceCrossLinks serviceSlug="automation-testing-services" />
      </MainLayout>
    </div>
  );
}
