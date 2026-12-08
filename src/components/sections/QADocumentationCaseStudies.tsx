"use client";
import Link from "next/link";
import React, { useState } from "react";
import { testimonials } from "@/lib/client-testimonials";
import {
  FaHeart,
  FaPalette,
  FaChevronLeft,
  FaChevronRight,
  FaCheckCircle,
} from "react-icons/fa";

const QADocumentationCaseStudies = () => {
  const [activeCase, setActiveCase] = useState(0);

  // Quick Wins doc (Dec 2026): the four cases here were invented companies with
  // unsourced results (100% FDA compliance, 65% time reduction, 4 months saved).
  // They are replaced by the two real documentation engagements already
  // published as case studies. Every fact below comes from those pages; no
  // results are added that the case studies do not state.
  const caseStudies: {
    id: number;
    industry: string;
    icon: typeof FaHeart;
    company: string;
    title: string;
    challenge: string;
    solution: string;
    results: string[];
    metrics: { value: string; label: string }[];
    deliverables: string[];
    href: string;
    quote?: { text: string; name: string; role: string };
    color: string;
  }[] = [
    {
      id: 1,
      industry: "Healthcare software",
      icon: FaHeart,
      company: "Pro-ficiency",
      title: "QA documentation and compliance for a healthcare software upgrade",
      challenge:
        "Pro-ficiency was upgrading its flagship application and needed a QA partner that could write the project and QA documentation as well as test it, with documents detailed enough for reference and compliance with industry standards.",
      solution:
        "We wrote the Functional Specification Document and the Help Document, then the Test Plan, a Requirements Traceability Matrix and detailed test cases, and ran the testing set out in the Test Plan alongside Pro-ficiency's development team.",
      results: [
        "Project documentation: Functional Specification Document and Help Document",
        "QA documentation: Test Plan, Requirements Traceability Matrix and detailed test cases",
        "Testing carried out against the Test Plan, with the development team",
      ],
      metrics: [
        { value: "45 months", label: "Engagement" },
        { value: "5", label: "Document types delivered" },
      ],
      deliverables: ["FSD", "Help Document", "Test Plan", "RTM", "Test Cases"],
      href: "/pro-ficiency-case-study",
      color: "red",
    },
    {
      id: 2,
      industry: "Graphic design platform",
      icon: FaPalette,
      company: "Canva",
      title: "Complete QA documentation across web, Android and iOS since 2018",
      challenge:
        "Canva has shipped a major UI overhaul and many new features since 2018, with daily releases across desktop browsers, mobile browsers and native apps. Every release needed testing and documentation the team could refer back to.",
      solution:
        "We work from Canva's requirement documents, draft our own requirement notes and mind maps, write the test cases, build separate sanity and regression test sets, and keep the test data and run records up to date after each release.",
      results: [
        "Maintained complete QA documentation across platforms",
        "Hundreds of test cases run every day to support daily releases",
        "Sanity and regression test sets kept current with each UI change",
      ],
      metrics: [
        { value: "Since 2018", label: "Engagement" },
        { value: "Daily", label: "Releases supported" },
      ],
      deliverables: ["Requirement notes", "Mind maps", "Test cases", "Sanity and regression sets", "Test data records"],
      href: "/canva-design-platform",
      quote: { text: testimonials.canva.quote, name: testimonials.canva.name, role: testimonials.canva.role },
      color: "purple",
    },
  ];

  const currentCase = caseStudies[activeCase];

  const nextCase = () => {
    setActiveCase((prev) => (prev + 1) % caseStudies.length);
  };

  const prevCase = () => {
    setActiveCase(
      (prev) => (prev - 1 + caseStudies.length) % caseStudies.length
    );
  };

  const getColorClasses = (color: string) => {
    const colorMap = {
      red: { bg: "bg-red-50", text: "text-red-700", border: "border-red-200" },
      blue: {
        bg: "bg-blue-50",
        text: "text-blue-600",
        border: "border-blue-200",
      },
      green: {
        bg: "bg-green-50",
        text: "text-green-600",
        border: "border-green-200",
      },
      purple: {
        bg: "bg-purple-50",
        text: "text-purple-600",
        border: "border-purple-200",
      },
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.blue;
  };

  const colors = getColorClasses(currentCase.color);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-brand-blue text-white rounded-full text-sm font-medium mb-4">
            <FaCheckCircle className="mr-2" />
            Success Stories & Case Studies
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Real Results from QA Documentation Projects
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover how our comprehensive <Link href="/blog/post/how-to-write-secure-test-cases-2">QA documentation</Link> services have helped
            organizations across various industries achieve <Link href="/blog/post/fda-validation-support-for-healthcare-software-ensuring-compliance-medical-software-approval">compliance</Link>, enhance
            software <Link href="/blog/post/final-reporting-in-qa-delivering-comprehensive-quality-summary">quality assurance</Link>, improve documentation clarity and
            efficiency, and accelerate project delivery through well-structured
            test plans, <Link href="/blog/post/how-many-test-cases-have-you-automated-per-day">test cases</Link>, and QA process documentation.
          </p>
        </div>

        {/* Case Study Navigation */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-4">
            <button
              onClick={prevCase}
              className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors duration-200 cursor-pointer"
              aria-label="Left navigation button"
            >
              <FaChevronLeft className="text-gray-600" />
            </button>

            <div className="flex space-x-2">
              {caseStudies.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveCase(index)}
                  aria-label="Navigation dots"
                  className="p-2 min-w-[24px] min-h-[24px] flex items-center justify-center cursor-pointer"
                >
                  <span
                    className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                      activeCase === index ? "bg-blue-600" : "bg-gray-300"
                    }`}
                  />
                </button>
              ))}
            </div>

            <button
              onClick={nextCase}
              className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors duration-200 cursor-pointer"
              aria-label="Right navigation button"
            >
              <FaChevronRight className="text-gray-600" />
            </button>
          </div>
        </div>

        {/* Case Study Content */}
        <div className="bg-gray-50 rounded-2xl p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left Content */}
            <div className="space-y-8">
              {/* Header */}
              <div>
                <div
                  className={`inline-flex items-center px-4 py-2 ${colors.bg} ${colors.text} rounded-full text-sm font-medium mb-4`}
                >
                  <currentCase.icon className="mr-2" />
                  {currentCase.industry}
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">
                  {currentCase.company}
                </h3>
                <h4 className="text-xl text-gray-700 mb-6">
                  {currentCase.title}
                </h4>
              </div>

              {/* Challenge */}
              <div>
                <h5 className="text-lg font-semibold text-gray-900 mb-3">
                  Challenge
                </h5>
                <p className="text-gray-600 leading-relaxed">
                  {currentCase.challenge}
                </p>
              </div>

              {/* Solution */}
              <div>
                <h5 className="text-lg font-semibold text-gray-900 mb-3">
                  Solution
                </h5>
                <p className="text-gray-600 leading-relaxed">
                  {currentCase.solution}
                </p>
              </div>

              {/* Technologies */}
              <div>
                <h5 className="text-lg font-semibold text-gray-900 mb-3">
                  Documents Delivered
                </h5>
                <div className="flex flex-wrap gap-2">
                  {currentCase.deliverables.map((tech, index) => (
                    <span
                      key={index}
                      className={`px-3 py-1 ${colors.bg} ${colors.text} rounded-full text-sm font-medium`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="space-y-8">
              {/* Results */}
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h5 className="text-lg font-semibold text-gray-900 mb-4">
                  Key Results
                </h5>
                <div className="space-y-3">
                  {currentCase.results.map((result, index) => (
                    <div key={index} className="flex items-start">
                      <FaCheckCircle className="text-green-500 mt-1 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{result}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Metrics */}
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h5 className="text-lg font-semibold text-gray-900 mb-4">
                  At a Glance
                </h5>
                <div className="grid grid-cols-2 gap-4">
                  {currentCase.metrics.map((metric, index) => (
                    <div key={index} className="text-center">
                      <div className={`text-2xl font-bold ${colors.text} mb-1`}>
                        {metric.value}
                      </div>
                      <div className="text-sm text-gray-600">{metric.label}</div>
                    </div>
                  ))}
                </div>
                <Link
                  href={currentCase.href}
                  className="mt-6 inline-block text-brand-blue font-semibold underline"
                >
                  Read the {currentCase.company} case study
                </Link>
              </div>

              {/* Testimonial: shown only for a named client quote. */}
              {currentCase.quote && (
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <h5 className="text-lg font-semibold text-gray-900 mb-4">
                    Client Testimonial
                  </h5>
                  <blockquote className="text-gray-700 italic mb-4">
                    &quot;{currentCase.quote.text}&quot;
                  </blockquote>
                  <div className="text-sm text-gray-600">
                    <div className="font-medium">{currentCase.quote.name}</div>
                    <div>{currentCase.quote.role}</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Industry Overview */}
        <div className="mt-16 bg-white rounded-2xl shadow-lg p-8 lg:p-12">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Serving Diverse Industries
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Two published documentation engagements, each with its own
              requirements and standards.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {caseStudies.map((study, index) => {
              const IconComponent = study.icon;
              const isActive = activeCase === index;
              const studyColors = getColorClasses(study.color);

              return (
                <button
                  key={index}
                  onClick={() => setActiveCase(index)}
                  className={`p-6 rounded-xl transition-all duration-200 text-center ${
                    isActive
                      ? `${studyColors.bg} ${studyColors.border} border-2 shadow-md`
                      : "bg-gray-50 hover:bg-gray-100 border-2 border-transparent"
                  } cursor-pointer`}
                >
                  <div
                    className={`w-12 h-12 rounded-lg ${studyColors.bg} flex items-center justify-center mx-auto mb-3`}
                  >
                    <IconComponent className={`text-xl ${studyColors.text}`} />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    {study.industry}
                  </h4>
                  <p className="text-sm text-gray-600">{study.company}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-brand-blue to-blue-600 rounded-2xl p-8 lg:p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">
              Ready to Transform Your QA Documentation?
            </h3>
            <p className="text-xl mb-8 opacity-90">
              See how a written test plan and traceable test cases work in practice, with
              professional <Link href="/blog/post/a-step-by-step-guide-to-the-qa-documentation-services-process">QA documentation services</Link>.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact-us">
                <button className="px-8 py-4 cursor-pointer bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200">
                  Contact Us
                </button>
              </Link>
              <Link href="/case-studies">
                <button className="px-8 py-4 border-2 cursor-pointer border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-colors duration-200">
                View More Case Studies
              </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QADocumentationCaseStudies;
