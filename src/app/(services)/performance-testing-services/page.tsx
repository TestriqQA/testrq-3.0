import type { Metadata } from "next";
import MainLayout from "@/components/layout/MainLayout";
import StructuredData, {
    createCanonicalBreadcrumb,
    createFaqPageSchema,
    performanceTestingServiceSchema,
} from "@/components/seo/StructuredData";
import { buildPageMetadata } from "@/lib/seo/metadata";

import PerformanceTestingHeroSection from "@/components/sections/PerformanceTestingHeroSection";
import {
    PerformanceTestTypes,
    PerformanceWhatWeMeasure,
    PerformanceEngagementSteps,
    PerformanceTools,
    PerformanceDeliverables,
    PerformanceResults,
    PerformanceByIndustry,
    PerformancePricing,
} from "@/components/sections/PerformanceContentSections";
import ServiceFAQs from "@/components/sections/ServiceFAQs";
import RelatedCaseStudies from "@/components/sections/RelatedCaseStudies";
import ServiceTeamSection from "@/components/sections/ServiceTeamSection";
import ServiceCrossLinks from "@/components/sections/ServiceCrossLinks";
import ServiceEngagementModels from "@/components/sections/ServiceEngagementModels";
import ServiceLastUpdated from "@/components/sections/ServiceLastUpdated";
import ServiceDirectAnswer from "@/components/sections/ServiceDirectAnswer";
import ServiceCta from "@/components/sections/ServiceCta";

import { performanceTestingFaqs } from "./faqs";

export const revalidate = 3600;

// Page content from the Batch 3 page-content brief (Dec 2026). Title
// unchanged; description, H1 and section copy from the brief.
export async function generateMetadata(): Promise<Metadata> {
    return buildPageMetadata({
        pathname: "/performance-testing-services",
        title: "Performance Testing Services | Load & Stress | Testriq",
        description:
            "Performance and load testing services with JMeter and k6: find the breaking point, fix bottlenecks and prove capacity before peak traffic hits your app.",
        ogImage: {
            url: "https://www.testriq.com/OG/performance-testing-og-image.webp",
            width: 2752,
            height: 1536,
            alt: "Performance Testing Services by Testriq",
            type: "image/webp",
        },
        keywords: [
            "performance testing services",
            "performance testing company",
            "load testing services",
            "performance testing service provider",
            "stress testing services",
            "scalability testing",
        ],
    });
}

export default function PerformanceTestingPage() {
    return (
        <div>
            <StructuredData data={performanceTestingServiceSchema} />
            <StructuredData data={createCanonicalBreadcrumb("/performance-testing-services", "Performance Testing")} />
            {/* Same array as the visible FAQ section, so the two always match. */}
            <StructuredData data={createFaqPageSchema(performanceTestingFaqs)} />
            <MainLayout>
                {/* A — Hero */}
                <PerformanceTestingHeroSection />
                <ServiceDirectAnswer slug="performance-testing-services" />
                {/* B — Types of performance testing */}
                <PerformanceTestTypes />
                {/* C — What we measure */}
                <PerformanceWhatWeMeasure />
                {/* D — How a performance testing engagement works */}
                <PerformanceEngagementSteps />
                {/* E — Tools */}
                <PerformanceTools />
                {/* F — What you receive */}
                <PerformanceDeliverables />
                {/* G — Performance testing results (#performance-results) */}
                <PerformanceResults />
                {/* H — Performance testing by industry */}
                <PerformanceByIndustry />
                {/* I — What performance testing costs */}
                <PerformancePricing />
                {/* J — Who you'll work with */}
                <ServiceTeamSection />
                <ServiceLastUpdated slug="performance-testing-services" />
                {/* K — Ways to work with us */}
                <ServiceEngagementModels />
                {/* L — FAQs */}
                <ServiceFAQs faqs={performanceTestingFaqs} />
                {/* PART 4 / JOB A3 — contextual links to the case studies that
                    prove this service. Mapping lives in
                    src/lib/seo/related-case-studies.ts. */}
                <RelatedCaseStudies serviceSlug="performance-testing-services" />
                <ServiceCrossLinks serviceSlug="performance-testing-services" />
                {/* M — Final call to action. Copy lives in src/lib/seo/service-ctas.ts. */}
                <ServiceCta slug="performance-testing-services" />
            </MainLayout>
        </div>
    );
}
