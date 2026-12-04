import type { Metadata } from "next";
import MainLayout from "@/components/layout/MainLayout";
import StructuredData, {
  mobileAppTestingSchema,
  createCanonicalBreadcrumb,
  createFaqPageSchema,
} from "@/components/seo/StructuredData";
import { buildPageMetadata } from "@/lib/seo/metadata";

import MobileTestingHeroSection from "@/components/sections/MobileTestingHeroSection";
import {
  MobileWhatWeTest,
  MobileDeviceCoverage,
  MobileStoreChecklist,
  MobileEngagementSteps,
  MobileResults,
  MobileEstimateNote,
} from "@/components/sections/MobileContentSections";
import ServiceFAQs from "@/components/sections/ServiceFAQs";
import RelatedCaseStudies from "@/components/sections/RelatedCaseStudies";
import ServiceCrossLinks from "@/components/sections/ServiceCrossLinks";
import ServiceTeamSection from "@/components/sections/ServiceTeamSection";
import ServiceEngagementModels from "@/components/sections/ServiceEngagementModels";
import ServiceLastUpdated from "@/components/sections/ServiceLastUpdated";
import ServiceCta from "@/components/sections/ServiceCta";

import { mobileAppTestingFaqs } from "./faqs";

export const revalidate = 3600;

// Page content from the Batch 2 page-content brief (Dec 2026, row 13 of the
// Keyword Ranking Recovery & Growth Strategy). Title, description, H1 and
// section copy from the brief.
export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    pathname: "/mobile-application-testing",
    title: "Mobile App Testing Services | iOS & Android | Testriq",
    description:
      "Mobile app testing services on real iOS and Android devices: functional, performance, security and release-readiness testing before every app-store submission.",
    ogImage: {
      url: "https://www.testriq.com/OG/Mobile_Application-Services-og.webp",
      width: 1200,
      height: 800,
      alt: "Mobile App Testing Services - Testriq",
      type: "image/webp",
    },
    keywords: [
      "mobile app testing services",
      "mobile app testing company",
      "mobile application testing services",
      "mobile application testing company",
    ],
  });
}

export default function MobileAppTesting() {
  return (
    <div>
      <StructuredData data={mobileAppTestingSchema} />
      <StructuredData
        data={createCanonicalBreadcrumb(
          "/mobile-application-testing",
          "Mobile Application Testing"
        )}
      />
      {/* Same array as the visible FAQ section, so the two always match. */}
      <StructuredData data={createFaqPageSchema(mobileAppTestingFaqs)} />
      <MainLayout>
        {/* A — Hero */}
        <MobileTestingHeroSection />
        {/* B — What we test in a mobile app */}
        <MobileWhatWeTest />
        {/* C — Device coverage */}
        <MobileDeviceCoverage />
        {/* D — Before you submit to the App Store or Google Play */}
        <MobileStoreChecklist />
        {/* E — How a mobile testing engagement works */}
        <MobileEngagementSteps />
        {/* F — Mobile testing results (#mobile-results) */}
        <MobileResults />
        {/* G — Who you'll work with */}
        <ServiceTeamSection />
        <ServiceLastUpdated slug="mobile-application-testing" />
        {/* H — Ways to work with us */}
        <ServiceEngagementModels />
        <MobileEstimateNote />
        {/* I — FAQs */}
        <ServiceFAQs faqs={mobileAppTestingFaqs} />
        {/* Contextual links to case studies and related services. Mappings
            live in src/lib/seo/related-case-studies.ts and
            related-services.ts; in the body because nav/footer links are
            boilerplate Google discounts. */}
        <RelatedCaseStudies serviceSlug="mobile-application-testing" />
        <ServiceCrossLinks serviceSlug="mobile-application-testing" />
        {/* J — Final call to action. Copy lives in src/lib/seo/service-ctas.ts. */}
        <ServiceCta slug="mobile-application-testing" />
      </MainLayout>
    </div>
  );
}
