// Server Component. Hero for /mobile-application-testing, rewritten for the
// Batch 2 page-content brief (Dec 2026).
//
// Removed by the brief: the "From our Singapore hub…" sentence (Testriq has no
// Singapore office — confirmed by the owner), "99.9% bug detection rate",
// "12 hr average turnaround", the phone mock-up, the "Trusted by leading
// mobile app companies" strip (no client logos behind it) and "Watch Demo".
//
// Kept on the owner's instruction: the "1000+ Mobile Apps Tested" figure.
// Client app names are under NDA — do not list them here.
import Link from "next/link";
import React from "react";
import { FaArrowRight, FaChevronRight, FaHome, FaMobileAlt } from "react-icons/fa";

import ReviewPlatformsStrip from "./ReviewPlatformsStrip";

const MobileTestingHeroSection: React.FC = () => {
  return (
    <section className="relative pt-8 pb-16 px-8 md:px-12 lg:px-24 bg-gradient-to-br from-blue-50 to-purple-50 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm font-medium text-gray-600 mb-6">
          <Link href="/" className="flex items-center gap-2 hover:text-brand-blue transition-colors">
            <FaHome className="text-lg" />
            Home
          </Link>
          <FaChevronRight className="text-xs text-gray-400" />
          <span className="text-brand-blue">Mobile Application Testing</span>
        </div>

        <div className="max-w-4xl space-y-5">
          <div className="inline-flex items-center px-4 py-2 bg-brand-blue text-white rounded-full text-base md:text-sm">
            <FaMobileAlt className="mr-2" />
            iOS &amp; Android QA Experts
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            <span className="text-brand-blue">Mobile App Testing</span> Services for iOS and Android
          </h1>

          <p className="text-xl md:text-2xl font-semibold text-gray-800 leading-snug">
            Catch the crashes, layout breaks and battery drains your users would find —
            before the app store review does.
          </p>

          <p className="text-lg text-gray-700 leading-relaxed">
            Testriq tests native, hybrid and cross-platform mobile apps for consumer
            brands, SaaS products and connected devices. Our ISTQB-certified engineers
            test on real devices, across the iOS and Android versions your users
            actually run, and automate the regression checks so every release is
            covered.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
            <Link
              href="/contact-us"
              className="bg-brand-blue text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 inline-flex items-center justify-center w-full sm:w-auto"
            >
              Get a device coverage plan
              <FaArrowRight className="ml-2" aria-hidden="true" />
            </Link>
            <Link
              href="#mobile-results"
              className="border-2 border-brand-blue text-brand-blue px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors duration-300 inline-flex items-center justify-center w-full sm:w-auto"
            >
              See mobile testing results
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-stretch gap-4">
          <div className="flex min-w-[14rem] items-center gap-4 rounded-2xl border border-slate-200 bg-white px-6 py-4">
            <span className="text-4xl font-bold text-gray-900 tabular-nums">1000+</span>
            <span className="text-base font-semibold text-gray-900">Mobile apps tested</span>
          </div>
        </div>
        <ReviewPlatformsStrip align="start" className="mt-4" />
      </div>
    </section>
  );
};

export default MobileTestingHeroSection;
