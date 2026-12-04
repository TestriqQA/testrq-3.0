import type { Metadata } from "next";
import MainLayout from "@/components/layout/MainLayout";
import StructuredData, {
  webAppTestingServiceSchema,
  createCanonicalBreadcrumb,
  createFaqPageSchema,
} from "@/components/seo/StructuredData";
import { buildPageMetadata } from "@/lib/seo/metadata";

import WebappTestingHeroSection from "@/components/sections/WebappTestingHeroSection";
import {
  WebappWhatWeTest,
  WebappBrowserCoverage,
  WebappEngagementSteps,
  WebappResults,
  WebappTools,
  WebappEstimateNote,
} from "@/components/sections/WebappContentSections";
import ServiceFAQs from "@/components/sections/ServiceFAQs";
import WebappAnyQuestions from "@/components/sections/WebappAnyQuestions";
import ServiceTeamSection from "@/components/sections/ServiceTeamSection";
import ServiceEngagementModels from "@/components/sections/ServiceEngagementModels";
import ServiceLastUpdated from "@/components/sections/ServiceLastUpdated";
import ServiceCta from "@/components/sections/ServiceCta";

import { webAppTestingFaqs } from "./faqs";

export const revalidate = 3600;

// Page content from the Batch 2 page-content brief (Dec 2026, row 12 of the
// Keyword Ranking Recovery & Growth Strategy). Title unchanged; description,
// H1 and section copy from the brief.
export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    pathname: "/web-application-testing-services",
    title: "Web Application Testing Services | Cross-Browser | Testriq",
    description:
      "Web application testing services: cross-browser, accessibility, security and automated regression testing, with a written test plan before testing starts.",
    ogImage: {
      url: "https://www.testriq.com/OG/Web-Application-Service-Og.webp",
      width: 1200,
      height: 800,
      alt: "Web Application Testing Services by Testriq",
      type: "image/webp",
    },
    keywords: [
      "web application testing services",
      "web app testing services",
      "web application testing company",
      "web testing services",
    ],
  });
}

export default function WebAppTesting() {
  return (
    <div>
      <StructuredData data={webAppTestingServiceSchema} />
      <StructuredData
        data={createCanonicalBreadcrumb(
          "/web-application-testing-services",
          "Web Application Testing"
        )}
      />
      {/* Same array as the visible FAQ section, so the two always match. */}
      <StructuredData data={createFaqPageSchema(webAppTestingFaqs)} />
      <MainLayout>
        {/* A — Hero */}
        <WebappTestingHeroSection />
        {/* B — What we test in a web application */}
        <WebappWhatWeTest />
        {/* C — Browser and device coverage */}
        <WebappBrowserCoverage />
        {/* D — How a web testing engagement works */}
        <WebappEngagementSteps />
        {/* E — Web testing results (#web-results) */}
        <WebappResults />
        {/* F — Tools we use */}
        <WebappTools />
        {/* G — Who you'll work with */}
        <ServiceTeamSection />
        <ServiceLastUpdated slug="web-application-testing-services" />
        {/* H — Ways to work with us */}
        <ServiceEngagementModels />
        <WebappEstimateNote />
        {/* I — FAQs */}
        <ServiceFAQs faqs={webAppTestingFaqs} />
        {/* "Still Have Questions?" — kept, as on the automation page. */}
        <WebappAnyQuestions />
        {/* J — Final call to action. Copy lives in src/lib/seo/service-ctas.ts. */}
        <ServiceCta slug="web-application-testing-services" />
      </MainLayout>
    </div>
  );
}
