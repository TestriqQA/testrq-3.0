// Server Component. Hero for /ai-application-testing, rewritten for the Batch 3
// page-content brief (Dec 2026), Section A. Removed by the brief: the
// "$757 billion" market paragraph, every counter ("150+ AI Models Tested",
// "99.5% Bias Detection Rate", "94% Avg Accuracy", "48 hr", "24/7"), and the
// "Accuracy: 94% / Fairness: 97%" graphic. The trust strip is the shared
// platform-score row (figures live in qa-outsourcing-services/reviewsData.ts).
import Link from "next/link";
import React from "react";
import { FaArrowRight, FaBrain, FaChevronRight, FaHome } from "react-icons/fa";

import ReviewPlatformsStrip from "./ReviewPlatformsStrip";

const AITestingHeroSection: React.FC = () => {
  return (
    <section className="relative pt-8 pb-16 px-8 md:px-12 lg:px-24 bg-gradient-to-br from-blue-50 to-indigo-50 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm font-medium text-gray-600 mb-6">
          <Link href="/" className="flex items-center gap-2 hover:text-brand-blue transition-colors">
            <FaHome className="text-lg" />
            Home
          </Link>
          <FaChevronRight className="text-xs text-gray-400" />
          <span className="text-brand-blue">AI Application Testing</span>
        </div>

        <div className="max-w-4xl space-y-5">
          <div className="inline-flex items-center px-4 py-2 bg-brand-blue text-white rounded-full text-base md:text-sm">
            <FaBrain className="mr-2" />
            AI &amp; LLM Testing
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            <span className="text-brand-blue">AI Testing Services</span> for LLM Apps,
            Chatbots and ML Models
          </h1>

          <p className="text-xl md:text-2xl font-semibold text-gray-800 leading-snug">
            Find out how your AI behaves on the inputs nobody scripted — before your
            users do.
          </p>

          <p className="text-lg text-gray-700 leading-relaxed">
            An AI feature can pass a demo and still give wrong answers, leak data or
            treat users unfairly in production. Testriq tests LLM applications,
            chatbots, RAG systems, AI agents and machine-learning models for accuracy,
            hallucination, safety, bias, performance and drift, and gives you the test
            evidence your risk and compliance teams ask for.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
            <Link
              href="/contact-us"
              className="bg-brand-blue text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 inline-flex items-center justify-center w-full sm:w-auto"
            >
              Get an AI risk assessment
              <FaArrowRight className="ml-2" aria-hidden="true" />
            </Link>
            <Link
              href="#what-we-test"
              className="border-2 border-brand-blue text-brand-blue px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors duration-300 inline-flex items-center justify-center w-full sm:w-auto"
            >
              See what we test
            </Link>
          </div>
        </div>

        <ReviewPlatformsStrip align="start" className="mt-10" />
      </div>
    </section>
  );
};

export default AITestingHeroSection;
