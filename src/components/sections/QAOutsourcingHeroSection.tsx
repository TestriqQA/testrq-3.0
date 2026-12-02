// Server Component. Hero for /qa-outsourcing-services, copy from the Batch 1
// page-content brief (Dec 2026). The trust strip is the same platform-score
// row the review section shows, from reviewsData.ts.
import React from "react";
import Link from "next/link";
import { FaHome, FaChevronRight, FaHandshake, FaArrowRight } from "react-icons/fa";

import ReviewPlatformsStrip from "./ReviewPlatformsStrip";

const QAOutsourcingHeroSection: React.FC = () => {
    return (
        <section className="relative pt-8 pb-16 px-8 md:px-12 lg:px-24 bg-gradient-to-br from-indigo-50 to-purple-50 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="max-w-4xl">
                    {/* Breadcrumb */}
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-600 mb-6">
                        <Link href="/" className="flex items-center gap-2 hover:text-brand-blue transition-colors">
                            <FaHome className="text-lg" /> Home
                        </Link>
                        <FaChevronRight className="text-xs text-gray-400" />
                        <span className="text-brand-blue">QA Outsourcing</span>
                    </div>

                    {/* Badge */}
                    <div className="inline-flex items-center px-4 py-2 bg-brand-blue text-white rounded-full text-base md:text-sm mb-4">
                        <FaHandshake className="mr-2" />
                        ISTQB-Certified QA Teams
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-5">
                        <span className="text-brand-blue">QA Outsourcing</span> Services
                    </h1>

                    <p className="text-xl md:text-2xl font-semibold text-gray-800 leading-snug mb-4">
                        An ISTQB-certified QA team that works as part of yours, so your
                        engineers build while your releases stay reliable.
                    </p>

                    <p className="text-lg text-gray-700 leading-relaxed mb-8">
                        Testriq is a pure-play software testing company, working with product
                        teams since 2010. We take on your testing end to end &mdash; manual,
                        automation, performance, security, API, mobile and web &mdash; or the
                        part of it you need help with. You keep your tools and your process; we
                        join them.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center gap-4">
                        <Link
                            href="/contact-us"
                            className="bg-brand-blue text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 inline-flex items-center justify-center w-full sm:w-auto"
                        >
                            Get a QA outsourcing proposal <FaArrowRight className="ml-2" aria-hidden="true" />
                        </Link>
                        <Link
                            href="#first-two-weeks"
                            className="border-2 border-brand-blue text-brand-blue px-8 py-4 rounded-lg font-semibold hover:bg-indigo-50 transition-colors duration-300 inline-flex items-center justify-center w-full sm:w-auto"
                        >
                            See how the first two weeks work
                        </Link>
                    </div>
                </div>

                <ReviewPlatformsStrip align="start" className="mt-10" />
            </div>
        </section>
    );
};

export default QAOutsourcingHeroSection;
