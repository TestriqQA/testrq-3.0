// Server Component. Hero for /web-application-testing-services, rewritten for
// the Batch 2 page-content brief (Dec 2026). The counters ("50+ web apps
// tested", "99.9% bug detection rate", "48 hr average turnaround", "24/7
// support"), the animated browser mock-up and the "Watch Demo" button were
// removed by the brief. The trust strip is the shared platform-score row
// (figures live in qa-outsourcing-services/reviewsData.ts).
import Link from "next/link";
import React from "react";
import { FaArrowRight, FaChevronRight, FaGlobe, FaHome } from "react-icons/fa";

import ReviewPlatformsStrip from "./ReviewPlatformsStrip";

const WebappTestingHeroSection: React.FC = () => {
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
          <span className="text-brand-blue">Web Application Testing</span>
        </div>

        <div className="max-w-4xl space-y-5">
          <div className="inline-flex items-center px-4 py-2 bg-brand-blue text-white rounded-full text-base md:text-sm">
            <FaGlobe className="mr-2" />
            Web QA Experts
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            <span className="text-brand-blue">Web Application Testing</span> Services
          </h1>

          <p className="text-xl md:text-2xl font-semibold text-gray-800 leading-snug">
            Find the bugs your users would find first — across browsers, devices,
            accessibility and security — before you release.
          </p>

          <p className="text-lg text-gray-700 leading-relaxed">
            Testriq tests web applications for product teams that ship often: SaaS
            platforms, marketplaces, dashboards and customer portals. ISTQB-certified
            engineers combine manual testing on real browsers with automated
            regression suites in your CI pipeline, so each release is checked end to
            end without slowing your developers down.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
            <Link
              href="/contact-us"
              className="bg-brand-blue text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 inline-flex items-center justify-center w-full sm:w-auto"
            >
              Get a web application test plan
              <FaArrowRight className="ml-2" aria-hidden="true" />
            </Link>
            <Link
              href="#web-results"
              className="border-2 border-brand-blue text-brand-blue px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors duration-300 inline-flex items-center justify-center w-full sm:w-auto"
            >
              See web testing results
            </Link>
          </div>
        </div>

        <ReviewPlatformsStrip align="start" className="mt-10" />
      </div>
    </section>
  );
};

export default WebappTestingHeroSection;
