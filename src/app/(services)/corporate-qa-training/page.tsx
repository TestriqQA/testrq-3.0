import MainLayout from "@/components/layout/MainLayout";
import type { Metadata } from "next";
import StructuredData, {
  createCanonicalBreadcrumb,
  createFaqPageSchema,
} from "@/components/seo/StructuredData";
import ServiceTeamSection from "@/components/sections/ServiceTeamSection";
import CorporateQATrainingHeroSection from "@/components/sections/CorporateQATrainingHeroSection";
import CorporateQATrainingChallenges from "@/components/sections/CorporateQATrainingChallenges";
import CorporateQATrainingReadyToTransform from "@/components/sections/CorporateQATrainingReadyToTransform";
import CorporateQATrainingComprehensiveSlider from "@/components/sections/CorporateQATrainingComprehensiveSlider";
import CorporateQATrainingProvenProcess from "@/components/sections/CorporateQATrainingProvenProcess";
import CorporateQATrainingWhyChooseTestriq from "@/components/sections/CorporateQATrainingWhyChooseTestriq";
import CorporateQATrainingModules from "@/components/sections/CorporateQATrainingModules";
import CorporateQATrainingFAQs from "@/components/sections/CorporateQATrainingFAQs";
import {
  CorporateQATrainingCourseTable,
  CorporateQATrainingFormats,
} from "@/components/sections/CorporateQATrainingCatalogue";
import ServiceLastUpdated from "@/components/sections/ServiceLastUpdated";
import ServiceDirectAnswer from "@/components/sections/ServiceDirectAnswer";
import ServiceCta from "@/components/sections/ServiceCta";
import { SERVICE_AREA_SERVED } from "@/lib/seo/target-markets";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "Corporate QA Training for Software Testing Teams | Testriq" },
  description:
    "Corporate QA training for testing teams: manual, automation, performance and API testing programs built around your stack, on weekday or weekend schedules.",
  keywords: [
    "corporate qa training",
    "software testing training",
    "qa team training",
    "quality assurance training",
    "testing methodology training",
    "automation testing training",
    "manual testing training",
    "performance testing training",
    "corporate training programs",
    "ISO 29119 training",
    "ISTQB exam preparation",
  ],
  metadataBase: new URL("https://www.testriq.com/"),
  alternates: {
    canonical: "https://www.testriq.com/corporate-qa-training",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.testriq.com/corporate-qa-training",
    siteName: "Testriq - Professional Software Testing Services",
    title: "Corporate QA Training for Software Testing Teams | Testriq",
    description:
      "Corporate QA training for testing teams: manual, automation, performance and API testing programs built around your stack, on weekday or weekend schedules.",
    images: [
      {
        url: "https://www.testriq.com/OG/Corporate QA traing OG img.webp",
        width: 1200,
        height: 800,
        alt: "Testriq Corporate QA Training Services",
        type: "image/webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@testriq",
    creator: "@testriq",
    title: "Corporate QA Training for Software Testing Teams | Testriq",
    description:
      "Corporate QA training for testing teams: manual, automation, performance and API testing programs built around your stack, on weekday or weekend schedules.",
    images: ["https://www.testriq.com/OG/Corporate QA traing OG twitter.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const corporateQATrainingServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Corporate QA Training Services",
  description:
    "Comprehensive corporate QA training programs covering manual testing, automation, performance testing, and quality assurance best practices.",
  provider: {
    "@type": "Organization",
    name: "Testriq QA Lab",
    url: "https://www.testriq.com",
  },
  serviceType: "Corporate Training",
  areaServed: SERVICE_AREA_SERVED,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Corporate QA Training Programs",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Manual Testing Training",
          description:
            "Comprehensive manual testing methodologies and best practices",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Automation Testing Training",
          description: "Advanced automation testing frameworks and tools",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Performance Testing Training",
          description:
            "Performance testing strategies and optimization techniques",
        },
      },
    ],
  },
};

export default function CorporateQATrainingPage() {
  // TODO(seo phase-3): Pattern D fixed via createCanonicalBreadcrumb helper —
  // breadcrumb reduced from 3 items (intermediate "Services" node with wrong URL)
  // to 2 canonical items; URL now structurally derived from pathname.

  // F-44.1 batch 3: plain-text mirror of CorporateQATrainingFAQs UI content for FAQPage JSON-LD.
  const faqsForSchema = [
    {
      question: "What is the best way to set up a QA training program for your organization?",
      answer: "Setting up a successful program starts with a technical workforce development audit. First, identify specific gaps in your CI/CD pipeline integration. Then, choose a provider that offers customized QA bootcamps instead of generic courses.",
    },
    {
      question: "How do you measure the ROI of corporate software QA training?",
      answer: "We measure ROI through 'Defect Detection Efficiency' and 'Time-to-Market' metrics, compared before and after the training. Following ISO 29119 practices, the aim is fewer post-release bugs and lower maintenance costs.",
    },
    {
      question: "Do you offer ISTQB certification for teams?",
      answer: "Yes. Our QA courses prepare teams for ISTQB Foundation and Advanced certifications. This creates a 'common language' of testing across your entire organization.",
    },
    {
      question: "Is online corporate QA training effective for remote teams?",
      answer: "Absolutely. We use interactive virtual labs and real-time collaboration tools for our remote QA training. This ensures our online sessions are just as rigorous and hands-on as our on-site workshops.",
    },
    {
      question: "What is the difference between Manual vs. Automation testing training?",
      answer: "Manual testing training focuses on exploratory techniques, UX, and human-centric edge cases. Our training focuses on building scalable test automation frameworks and integrating them into your CI/CD pipeline for rapid feedback.",
    },
  ];

  return (
    <div>
      <StructuredData data={corporateQATrainingServiceSchema} />
      <StructuredData
        data={createCanonicalBreadcrumb("/corporate-qa-training", "Corporate QA Training")}
      />
      <StructuredData data={createFaqPageSchema(faqsForSchema)} />
      <MainLayout>
        <CorporateQATrainingHeroSection />
        <ServiceDirectAnswer slug="corporate-qa-training" />
        <CorporateQATrainingCourseTable />
        <CorporateQATrainingChallenges />
        <CorporateQATrainingComprehensiveSlider />
        <CorporateQATrainingProvenProcess />
        <CorporateQATrainingWhyChooseTestriq />
        <CorporateQATrainingModules />
        <ServiceTeamSection />
        <ServiceLastUpdated slug="corporate-qa-training" />
        <CorporateQATrainingFormats />
        <CorporateQATrainingFAQs />
        <CorporateQATrainingReadyToTransform />
        <ServiceCta slug="corporate-qa-training" />
      </MainLayout>
    </div>
  );
}
