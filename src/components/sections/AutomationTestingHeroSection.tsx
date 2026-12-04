// Server Component. Hero for /automation-testing-services, rewritten for the
// Batch 1 page-content brief (Dec 2026): buyer-first H1 and intro, no
// year-stamped stats, no code-editor animation, and no "Watch Demo" button
// (there is no automation demo behind it). The trust strip reuses the
// platform-score cards from /qa-outsourcing-services so the figures live in
// one place (reviewsData.ts).
import Link from "next/link";
import React from "react";
import {
  FaRobot,
  FaArrowRight,
  FaHome,
  FaChevronRight,
  FaCheckCircle,
} from "react-icons/fa";

import ReviewPlatformsStrip from "./ReviewPlatformsStrip";

const highlights = [
  "Web, mobile and API automation",
  "Runs on every commit in your CI/CD pipeline",
  "Built by the engineers you will actually talk to",
];

const AutomationTestingHeroSection: React.FC = () => {
  return (
    <section className="relative pt-8 pb-16 px-8 md:px-12 lg:px-24 bg-gradient-to-br from-purple-50 to-indigo-50 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm font-medium text-gray-600 mb-6">
          <Link
            href="/"
            className="flex items-center gap-2 hover:text-brand-blue transition-colors"
          >
            <FaHome className="text-lg" />
            Home
          </Link>
          <FaChevronRight className="text-xs text-gray-400" />
          <span className="text-brand-blue">Automation Testing</span>
        </div>

        <div className="max-w-4xl space-y-5">
          <div className="inline-flex items-center px-4 py-2 bg-brand-blue text-white rounded-full text-base md:text-sm">
            <FaRobot className="mr-2" />
            Test Automation Experts
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            <span className="text-brand-blue">Automation Testing</span> Services
          </h1>

          <p className="text-xl md:text-2xl font-semibold text-gray-800 leading-snug">
            Test automation your team can trust on every build — designed, built
            and maintained by ISTQB-certified QA engineers.
          </p>

          <p className="text-lg text-gray-700 leading-relaxed">
            For product and engineering teams that release often and are held
            back by long regression cycles, or by automated suites that fail for
            reasons nobody can explain. Testriq builds web, mobile and API
            automation that runs in your CI/CD pipeline and stays maintainable as
            your product changes.
          </p>

          <ul className="space-y-2">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-gray-800">
                <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
            <Link
              href="/contact-us"
              className="bg-brand-blue text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 inline-flex items-center justify-center w-full sm:w-auto"
            >
              Get an automation plan
              <FaArrowRight className="ml-2" aria-hidden="true" />
            </Link>
            <Link
              href="#automation-results"
              className="border-2 border-brand-blue text-brand-blue px-8 py-4 rounded-lg font-semibold hover:bg-purple-50 transition-colors duration-300 inline-flex items-center justify-center w-full sm:w-auto"
            >
              See automation results
            </Link>
          </div>
        </div>

        {/* Trust strip — the same component as /qa-outsourcing-services. */}
        <ReviewPlatformsStrip align="start" className="mt-10" />
      </div>
    </section>
  );
};

export default AutomationTestingHeroSection;
