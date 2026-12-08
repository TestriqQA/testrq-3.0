"use client";

import Link from "next/link";
import React, { useState } from "react";
import {
  FaChevronLeft,
  FaChevronRight,
  FaMobile,
  FaCloud,
} from "react-icons/fa";

const LaunchFastCaseStudies: React.FC = () => {
  const [activeCase, setActiveCase] = useState(0);

  // Quick Wins check (Dec 2026): the three anonymous cases (fintech,
  // e-commerce, SaaS) had no real project behind them, including a "SOC 2
  // Type II certification ready" result, and were replaced by two named
  // cases already published as case studies. Every figure below is on the
  // linked case-study page.
  const caseStudies: {
    id: number;
    title: string;
    client: string;
    industry: string;
    icon: React.ReactNode;
    challenge: React.ReactNode;
    solution: React.ReactNode;
    results: { metric: string; value: string; improvement: string }[];
    timeline?: string;
    technologies?: string[];
    href: string;
  }[] = [
    {
      id: 1,
      title: "Certifying Cleverence Inventory for Odoo",
      client: "Cleverence",
      industry: "Warehouse & Inventory Software",
      icon: <FaMobile className="text-2xl" />,
      challenge:
        (<>Cleverence needed partners to prove, in a live Odoo environment rather than a demo, that Inventory for Odoo installs cleanly, pairs reliably with Android devices and keeps stock accurate across every warehouse workflow. Certification required every mandatory phase to pass.</>),
      solution:
        (<>We ran Cleverence&apos;s official manual certification assignment end to end: installation and configuration, master data sync, purchase receipts, deliveries and mobile cycle counts, with structured defect logging and <Link title="regression testing" href="/regression-testing" className="text-[theme(color.brand.blue)] underline">retest verification</Link>.</>),
      results: [
        {
          metric: "Certification phases",
          value: "5 of 5",
          improvement: "All mandatory phases passed",
        },
        {
          metric: "Open defects",
          value: "0",
          improvement: "No failed, blocked or open defects at sign-off",
        },
        {
          metric: "Verdict",
          value: "Ready for Integrators",
          improvement: "Certificate of Proficiency issued by Cleverence",
        },
      ],
      timeline: "Test execution 20–30 July 2026, final QA report 3 August 2026",
      technologies: ["Odoo Community 18", "clv_api module", "Android"],
      href: "/cleverence-inventory-odoo-case-study",
    },
    {
      id: 2,
      title: "Cutting Phyllo's Release Testing Time",
      client: "Phyllo",
      industry: "API Infrastructure",
      icon: <FaCloud className="text-2xl" />,
      challenge:
        (<>Phyllo, which provides a universal API for creator data, had more than 5,000 sanity and regression test cases, and its release cycles stretched beyond 10 days.</>),
      solution:
        (<>We streamlined the test cases and automated the suites, with <Link title="API testing" href="/api-testing" className="text-[theme(color.brand.blue)] underline">API testing</Link> at the core, so each release could be tested quickly and repeatably.</>),
      results: [
        {
          metric: "Release testing time",
          value: "2 days",
          improvement: "Down from more than 10 days",
        },
        {
          metric: "Test cases",
          value: "5,000+",
          improvement: "Sanity and regression cases streamlined",
        },
      ],
      href: "/phyllo-case-study",
    },
  ];

  const nextCase = () => {
    setActiveCase((prev) => (prev + 1) % caseStudies.length);
  };

  const prevCase = () => {
    setActiveCase(
      (prev) => (prev - 1 + caseStudies.length) % caseStudies.length
    );
  };

  const currentCase = caseStudies[activeCase];

  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            LaunchFast QA{" "}
            <span className="text-brand-blue">Success Stories</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Two recent projects where fast, structured QA got a release ready:
            the same discipline we bring to MVP launches, <Link title="secure funding" href='blog/post/security-validation-in-mvp-startup-qa-best-practices' className="text-[theme(color.brand.blue)] underline">funding rounds</Link> and
            go-to-market QA.
          </p>
        </div>

        {/* Case Study Navigation */}
        <div className="flex justify-center space-x-4 mb-12">
          {caseStudies.map((study, index) => (
            <button
              key={study.id}
              aria-label={study.title}
              onClick={() => setActiveCase(index)}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${activeCase === index
                ? "bg-blue-600 text-white shadow-lg"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                } cursor-pointer`}
            >
              {study.client}
            </button>
          ))}
        </div>

        {/* Active Case Study */}
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 mb-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Content */}
            <div>
              <div className="flex items-center space-x-4 mb-6">
                <div className="bg-blue-600 w-16 h-16 rounded-xl flex items-center justify-center text-white">
                  {currentCase.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {currentCase.title}
                  </h3>
                  <p className="text-blue-600 font-medium">
                    {currentCase.industry}
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">
                    Challenge
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    {currentCase.challenge}
                  </p>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">
                    LaunchFast QA Solution
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    {currentCase.solution}
                  </p>
                </div>

                {currentCase.timeline && (
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">
                      Timeline
                    </h4>
                    <p className="text-blue-600 font-medium">
                      {currentCase.timeline}
                    </p>
                  </div>
                )}

                {currentCase.technologies && (
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">
                      Technologies
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {currentCase.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Content - Results */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h4 className="text-lg font-semibold text-gray-900 mb-6">
                Key Results Achieved
              </h4>

              <div className="space-y-4 mb-6">
                {currentCase.results.map((result, index) => (
                  <div
                    key={index}
                    className="border-b border-gray-100 pb-4 last:border-b-0"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-gray-700 font-medium">
                        {result.metric}
                      </span>
                      <span className="text-2xl font-bold text-blue-600">
                        {result.value}
                      </span>
                    </div>
                    <div className="text-sm text-green-600 font-medium">
                      {result.improvement}
                    </div>
                  </div>
                ))}
              </div>

              <Link
                href={currentCase.href}
                className="inline-flex items-center gap-2 font-semibold text-[theme(color.brand.blue)] underline"
              >
                Read the {currentCase.client} case study
              </Link>
            </div>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex justify-center items-center space-x-6">
          <button
            onClick={prevCase}
            className="bg-white border-2 border-gray-300 text-gray-600 w-12 h-12 rounded-full flex items-center justify-center hover:border-blue-600 hover:text-blue-600 transition-all duration-300 cursor-pointer"
            aria-label="Previous Case Study"
          >
            <FaChevronLeft />
          </button>

          <div className="text-center">
            <div className="text-sm text-gray-600 mb-1">Case Study</div>
            <div className="text-lg font-semibold text-gray-900">
              {activeCase + 1} of {caseStudies.length}
            </div>
          </div>

          <button
            onClick={nextCase}
            className="bg-white border-2 border-gray-300 text-gray-600 w-12 h-12 rounded-full flex items-center justify-center hover:border-blue-600 hover:text-blue-600 transition-all duration-300 cursor-pointer"
            aria-label="Next Case Study"
          >
            <FaChevronRight />
          </button>
        </div>

        <div className="text-center mt-12">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Ready to Join Our Success Stories?
          </h3>
          <p className="text-gray-600 mb-6">
            Let LaunchFast QA help you achieve rapid, successful product
            launches that drive business growth.
          </p>
          <Link href={"/contact-us"} title="Contact Us – Testriq QA Lab" className="cursor-pointer bg-brand-blue text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-300">
            Start Your Success Story
          </Link>
        </div>
      </div>
    </section>
  );
};

export default LaunchFastCaseStudies;
