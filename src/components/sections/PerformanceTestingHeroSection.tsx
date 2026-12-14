// Server Component. Hero for /performance-testing-services, rewritten for the
// Batch 3 page-content brief (Dec 2026). Removed by the brief: "A
// 100-millisecond delay can cost millions", "independent performance testing
// laboratory", the hero counters (50M+ virtual users, 3,500+ apps optimized,
// 99.9% uptime), "Watch Demo" and the animated server / response-time graphic.
// The trust strip is the shared platform-score row (figures live in
// qa-outsourcing-services/reviewsData.ts).
import Link from "next/link";
import React from "react";
import { FaArrowRight, FaChevronRight, FaHome, FaTachometerAlt } from "react-icons/fa";

import ReviewPlatformsStrip from "./ReviewPlatformsStrip";

const PerformanceTestingHeroSection: React.FC = () => {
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
          <span className="text-brand-blue">Performance Testing</span>
        </div>

        <div className="max-w-4xl space-y-5">
          <div className="inline-flex items-center px-4 py-2 bg-brand-blue text-white rounded-full text-base md:text-sm">
            <FaTachometerAlt className="mr-2" />
            Performance Engineering
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            <span className="text-brand-blue">Performance Testing Services</span>: Load, Stress
            and Scalability Testing
          </h1>

          <p className="text-xl md:text-2xl font-semibold text-gray-800 leading-snug">
            Know how many users your system can take, where it breaks, and what to fix
            — before your peak day.
          </p>

          <p className="text-lg text-gray-700 leading-relaxed">
            Testriq&apos;s performance engineers design load tests around your real
            traffic, run them from cloud load generators, and trace every slowdown to
            its cause: a query, a service, a cache or an instance size. You get the
            numbers your SLA needs and a fix list your developers can act on.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
            <Link
              href="/contact-us"
              className="bg-brand-blue text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 inline-flex items-center justify-center w-full sm:w-auto"
            >
              Get a load test plan
              <FaArrowRight className="ml-2" aria-hidden="true" />
            </Link>
            <Link
              href="#performance-results"
              className="border-2 border-brand-blue text-brand-blue px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors duration-300 inline-flex items-center justify-center w-full sm:w-auto"
            >
              See performance results
            </Link>
          </div>
        </div>

        <ReviewPlatformsStrip align="start" className="mt-10" />
      </div>
    </section>
  );
};

export default PerformanceTestingHeroSection;
