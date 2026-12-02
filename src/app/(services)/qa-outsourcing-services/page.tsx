import type { Metadata } from "next";
import dynamic from "next/dynamic";
import MainLayout from "@/components/layout/MainLayout";
import { buildPageMetadata } from "@/lib/seo/metadata";
import StructuredData, {
    createFaqPageSchema,
    createCanonicalBreadcrumb,
} from "@/components/seo/StructuredData";
// Server Component — imported directly (not via dynamic()) so its markup and the
// review section render server-side in the initial HTML.
import QAOutsourcingReviews from "@/components/sections/QAOutsourcingReviews";
import ServiceTeamSection from "@/components/sections/ServiceTeamSection";
import ServiceLastUpdated from "@/components/sections/ServiceLastUpdated";
import ServiceCta from "@/components/sections/ServiceCta";
import {
    QAOutsourcingIsItRight,
    QAOutsourcingFirstTwoWeeks,
    QAOutsourcingWorkingHours,
    QAOutsourcingSecurity,
    QAOutsourcingIndia,
    QAOutsourcingResults,
} from "@/components/sections/QAOutsourcingContentSections";
import { qaOutsourcingFaqs } from "./faqs";

export const revalidate = 3600;

// Metadata values are fixed by the SEO brief for the "QA outsourcing" keyword
// cluster — do not reword the title or description without an SEO review.
// Updated from the Batch 1 page-content brief (Dec 2026). The description uses
// the brief's fallback ending; its first choice ("14-day onboarding") is
// waiting on delivery to confirm it holds for every model.
export const metadata: Metadata = buildPageMetadata({
    pathname: "qa-outsourcing-services",
    title: "QA Outsourcing Services for US, UK & EU Teams | Testriq",
    description:
        "Outsource QA to an ISTQB-certified team that overlaps your working day: dedicated, managed or on-demand models, NDA and ISO 27001 controls, a written test plan in your first week.",
    keywords: [
        "qa outsourcing services",
        "software testing outsourcing",
        "software qa outsourcing",
        "qa outsourcing",
        "outsourced software testing",
        "outsource qa",
        "quality assurance outsourcing",
        "offshore qa testing",
        "managed qa",
        "dedicated testing team",
        "outsourced qa services",
        "outsource qa engineers",
    ],
});

const QAOutsourcingHeroSection = dynamic(
    () => import("@/components/sections/QAOutsourcingHeroSection"),
    { ssr: true }
);
const QAOutsourcingWhyOutsource = dynamic(
    () => import("@/components/sections/QAOutsourcingWhyOutsource"),
    { ssr: true }
);
const QAOutsourcingEngagementModels = dynamic(
    () => import("@/components/sections/QAOutsourcingEngagementModels"),
    { ssr: true }
);
const QAOutsourcingServices = dynamic(
    () => import("@/components/sections/QAOutsourcingServices"),
    { ssr: true }
);
const QAOutsourcingProcess = dynamic(
    () => import("@/components/sections/QAOutsourcingProcess"),
    { ssr: true }
);
const QAOutsourcingIndustries = dynamic(
    () => import("@/components/sections/QAOutsourcingIndustries"),
    { ssr: true }
);
const QAOutsourcingFAQs = dynamic(
    () => import("@/components/sections/QAOutsourcingFAQs"),
    { ssr: true }
);

// FAQs: see ./faqs.ts — one array feeds both the visible section and the
// FAQPage JSON-LD, so they cannot drift apart.

const qaOutsourcingServiceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "QA Outsourcing Services",
    serviceType: "QA Outsourcing",
    description:
        "QA outsourcing services from Testriq — dedicated QA teams, managed testing, on-demand project-based QA, and QA staff augmentation delivered by ISTQB-certified engineers across manual, automation, performance, security, API, mobile, and web testing.",
    url: "https://www.testriq.com/qa-outsourcing-services",
    provider: {
        "@type": "Organization",
        name: "Testriq QA Lab LLP",
        url: "https://www.testriq.com",
        telephone: "+91-915-2929-343",
    },
    areaServed: ["United States", "United Kingdom", "European Union", "United Arab Emirates", "India"],
    // No aggregateRating and no review array. Both were here until 2026-10-29;
    // removed, and not to be re-added, for two independent reasons:
    //
    //  1. The reviews are not ours to aggregate. They were collected by Clutch,
    //     G2, GoodFirms and Google on their own profiles, not on this site.
    //     (GoodFirms joined the visible row on 2026-11-04; adding a source
    //     changes nothing here — the test is who collected the reviews, not
    //     how many platforms agree on the score.) Google's
    //     review-snippet policy allows a site to mark up only the reviews it
    //     collects itself, so republishing a third-party score as this page's
    //     own AggregateRating is a policy violation, not a rich result.
    //  2. It earned nothing anyway. The markup sat on a Service entity, and
    //     Service is not among the types eligible for review snippets — so the
    //     policy risk bought no star rating in return.
    //
    // The four platform scores ARE still shown to visitors, each attributed to
    // its own platform and linked to its own profile, by <QAOutsourcingReviews>.
    // Visible, attributed and linked is the honest way to present them; schema
    // is not. Source of truth for those figures: ./reviewsData.ts.
    hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "QA Outsourcing Engagement Models",
        itemListElement: [
            {
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: "Dedicated QA Team" },
            },
            {
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: "Managed Testing Services" },
            },
            {
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: "On-Demand / Project-Based QA" },
            },
            {
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: "QA Staff Augmentation" },
            },
        ],
    },
};

export default function QAOutsourcingServicesPage() {
    return (
        <MainLayout>
            <StructuredData data={qaOutsourcingServiceSchema} />
            <StructuredData
                data={createCanonicalBreadcrumb(
                    "/qa-outsourcing-services",
                    "QA Outsourcing Services"
                )}
            />
            <StructuredData data={createFaqPageSchema(qaOutsourcingFaqs)} />

            {/* Section order follows the Batch 1 page-content brief (Dec 2026). */}
            {/* A — Hero */}
            <QAOutsourcingHeroSection />
            {/* B — Is outsourcing QA right for your team? */}
            <QAOutsourcingIsItRight />
            <QAOutsourcingWhyOutsource />
            {/* C — Ways to work with us (+ what drives the cost) */}
            <QAOutsourcingEngagementModels />
            <QAOutsourcingServices />
            <QAOutsourcingProcess />
            {/* D — Your first two weeks (#first-two-weeks) */}
            <QAOutsourcingFirstTwoWeeks />
            {/* E — Working hours that overlap with yours */}
            <QAOutsourcingWorkingHours />
            {/* F — Security, confidentiality and IP */}
            <QAOutsourcingSecurity />
            {/* G — Outsourcing QA to India: what to expect */}
            <QAOutsourcingIndia />
            {/* H — Results from outsourced QA engagements */}
            <QAOutsourcingResults />
            {/* I — What clients say */}
            <QAOutsourcingReviews />
            {/* J — Who you'll work with (Pooja Katkar first: the default roster) */}
            <ServiceTeamSection />
            {/* K — Industries */}
            <QAOutsourcingIndustries />
            <ServiceLastUpdated slug="qa-outsourcing-services" />
            {/* L — FAQs */}
            <QAOutsourcingFAQs faqs={qaOutsourcingFaqs} />
            {/* M — Final call to action. Copy lives in src/lib/seo/service-ctas.ts. */}
            <ServiceCta slug="qa-outsourcing-services" showContactOptions />
        </MainLayout>
    );
}
