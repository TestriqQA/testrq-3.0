import type { Metadata } from "next";
import MainLayout from "@/components/layout/MainLayout";
import StructuredData, {
  aiTestingServiceSchema,
  createCanonicalBreadcrumb,
  createFaqPageSchema,
} from "@/components/seo/StructuredData";
import { buildPageMetadata } from "@/lib/seo/metadata";

import AITestingHeroSection from "@/components/sections/AITestingHeroSection";
import {
  AIWhatWeTest,
  AIWhatWeMeasure,
  AIHowWeMeasure,
  AIStandards,
  AIEngagementSteps,
  AIResults,
} from "@/components/sections/AIContentSections";
import AIToolsFramework from "@/components/sections/AIToolsFramework";
import ServiceFAQs from "@/components/sections/ServiceFAQs";
import ServiceTeamSection, { AI_TEAM } from "@/components/sections/ServiceTeamSection";
import ServiceEngagementModels from "@/components/sections/ServiceEngagementModels";
import ServiceLastUpdated from "@/components/sections/ServiceLastUpdated";
import ServiceCta from "@/components/sections/ServiceCta";

import { aiTestingFaqs } from "./faqs";

export const revalidate = 3600;

// Page content from the Batch 3 page-content brief (Dec 2026), Page 1. Title,
// description, H1 and section copy from the brief.
export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    pathname: "/ai-application-testing",
    title: "AI Testing Services | LLM & ML Model Testing | Testriq",
    description:
      "AI testing services for LLM apps, chatbots, RAG systems, AI agents and ML models: accuracy, hallucination, bias, security and drift testing.",
    ogImage: {
      url: "https://www.testriq.com/OG/AI-Aplication-Tesing-Service-og.webp",
      width: 1200,
      height: 800,
      alt: "AI Application Testing Services - Testriq",
      type: "image/webp",
    },
    keywords: [
      "ai testing services",
      "ai application testing",
      "llm testing services",
      "ai model testing",
      "chatbot testing",
      "generative ai testing",
    ],
  });
}

// Brief, Section I: the AI test lead first on this page.
const AI_TEAM_LEAD_FIRST = [
  ...AI_TEAM.filter((p) => p.name === "Cezzane Khan"),
  ...AI_TEAM.filter((p) => p.name !== "Cezzane Khan"),
];

export default function AIApplicationTesting() {
  return (
    <div>
      <StructuredData data={aiTestingServiceSchema} />
      <StructuredData
        data={createCanonicalBreadcrumb(
          "/ai-application-testing",
          "AI Application Testing"
        )}
      />
      {/* Same array as the visible FAQ section, so the two always match. */}
      <StructuredData data={createFaqPageSchema(aiTestingFaqs)} />
      <MainLayout>
        {/* A — Hero */}
        <AITestingHeroSection />
        {/* B — What we test (#what-we-test) */}
        <AIWhatWeTest />
        {/* C — What we measure */}
        <AIWhatWeMeasure />
        {/* D — How we measure AI quality */}
        <AIHowWeMeasure />
        {/* E — Standards and regulation */}
        <AIStandards />
        {/* F — How an AI testing engagement works */}
        <AIEngagementSteps />
        {/* G — Results (fallback: what you receive) */}
        <AIResults />
        {/* H — Tools */}
        <AIToolsFramework />
        {/* I — Who you'll work with */}
        <ServiceTeamSection people={AI_TEAM_LEAD_FIRST} />
        <ServiceLastUpdated slug="ai-application-testing" />
        {/* J — Ways to work with us */}
        <ServiceEngagementModels />
        {/* K — FAQs */}
        <ServiceFAQs faqs={aiTestingFaqs} />
        {/* L — Final call to action. Copy lives in src/lib/seo/service-ctas.ts. */}
        <ServiceCta slug="ai-application-testing" />
      </MainLayout>
    </div>
  );
}
