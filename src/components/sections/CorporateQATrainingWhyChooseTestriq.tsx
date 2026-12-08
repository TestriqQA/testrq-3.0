import Link from 'next/link';
import React from "react";
import {
  FaAward,
  FaUsers,
  FaGraduationCap,
  FaChartLine,
  FaHandshake,
  FaGlobe,
  FaClock,
  FaShieldAlt,
} from "react-icons/fa";

const CorporateQATrainingWhyChooseTestriq: React.FC = () => {
  const reasons = [
    {
      icon: <FaAward className="text-3xl text-blue-600" />,
      title: "ISTQB Certified Trainers",
      description: (
        <>Learn from <Link href="/about-us" className="text-gray-600 hover:text-brand-blue hover:underline decoration-brand-blue">industry experts</Link> with 10+ years of experience and international certifications.</>
      ),
      stats: "ISTQB-Certified Team",
    },
    {
      icon: <FaUsers className="text-3xl text-green-600" />,
      title: "Corporate QA Training",
      description:
        "Corporate QA training and customized software testing programs, built around your team's stack and release cadence.",
      stats: "ISTQB exam preparation",
    },
    {
      icon: <FaGraduationCap className="text-3xl text-purple-600" />,
      title: "Customized Learning Paths",
      description:
        "Tailored training programs designed to meet your organization's specific needs and goals.",
      stats: "100% Customizable",
    },
    {
      icon: <FaChartLine className="text-3xl text-orange-600" />,
      title: "Proven ROI",
      description:
        "Our training programs deliver measurable improvements in software quality and team productivity.",
      stats: "Defect-Detection Metrics",
    },
    {
      icon: <FaHandshake className="text-3xl text-red-600" />,
      title: "Ongoing Support",
      description:
        "24/7 support, mentoring, and resources to ensure continuous learning and skill development.",
      stats: "24/7 Support Available",
    },
    {
      icon: <FaGlobe className="text-3xl text-indigo-600" />,
      title: "ISTQB Exam Preparation",
      description:
        "Testriq certificate of completion, plus ISTQB exam preparation. The ISTQB certificate itself is awarded by the exam board.",
      stats: "ISTQB Foundation & Advanced",
    },
    {
      icon: <FaClock className="text-3xl text-teal-600" />,
      title: "Flexible Scheduling",
      description:
        "Training sessions scheduled to fit your team's availability and business requirements.",
      stats: "Flexible Timings",
    },
    {
      icon: <FaShieldAlt className="text-3xl text-pink-600" />,
      title: "Quality Assurance",
      description:
        "Comprehensive quality checks and feedback mechanisms to ensure effective learning outcomes.",
      stats: "100% Quality Assured",
    },
  ];

  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-brand-blue gap-2 text-white px-3 py-2 rounded-full mb-5">
            <FaAward />
            <span className="text-sm">Why Choose Testriq</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            The Leading Choice for
            <span className="text-brand-blue bg-clip-text">
              {" "}
              Corporate QA Training
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Testing <Link href="/" className="text-gray-600 hover:text-brand-blue hover:underline decoration-brand-blue">software</Link> since 2010, we have trained 300+ QA
            professionals in the skills their teams use every day.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-blue-50 p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="flex items-center justify-center w-16 h-16 bg-white rounded-lg mb-4 group-hover:scale-110 transition-transform duration-300">
                {reason.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {reason.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-3">
                {reason.description}
              </p>
              <div className="text-xs font-medium text-blue-700 bg-blue-100 px-3 py-1 rounded-full inline-block">
                {reason.stats}
              </div>
            </div>
          ))}
        </div>

        {/* Training facts. The unnamed client testimonials that used to sit
            here were removed (Quick Wins doc, Dec 2026): no named client
            stood behind them. Add a named, verified review (e.g. from
            Clutch) here when one exists. */}
        <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8 border border-gray-200">
          {/* Stats Section */}
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="p-6">
              <div className="text-2xl md:text-3xl font-bold text-blue-600 mb-2">
                Custom
              </div>
              <div className="text-gray-600">Programs built for your team</div>
            </div>
            <div className="p-6">
              <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">
                15
              </div>
              <div className="text-gray-600">Max Participants per Batch</div>
            </div>
            <div className="p-6">
              <div className="text-2xl md:text-3xl font-bold text-purple-600 mb-2">
                ISTQB
              </div>
              <div className="text-gray-600">Exam-aligned curriculum</div>
            </div>
            <div className="p-6">
              <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-2">
                2010
              </div>
              <div className="text-gray-600">Testing Software Since</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CorporateQATrainingWhyChooseTestriq;
