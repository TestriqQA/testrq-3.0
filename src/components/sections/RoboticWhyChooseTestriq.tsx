"use client";

import Link from "next/link";
import React, { useState } from "react";
import {
  FaShieldAlt,
  FaChartLine,
  FaUsers,
  FaAward,
} from "react-icons/fa";

const RoboticWhyChooseTestriq: React.FC = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const reasons = [
    {
      icon: <FaUsers className="w-8 h-8" />,
      title: "Specialized Robotics Technicians",
      description:
        "Our team has decades of experience working with precision robotics and high-end automation setups, providing expert oversight for complex deployments.",
      achievement: "Expert Led QA",
      capabilities: [
        "Precision Robotics",
        "High-end Automation",
        "Expert Oversight",
        "Legacy Integrations",
      ],
      color: "blue",
      bgGradient: "from-blue-500 to-blue-600",
    },
    {
      icon: <FaChartLine className="w-8 h-8" />,
      title: "Sim2Real Expertise",
      description:
        "We reduce performance drops by 40% with our Digital Twin and Physical AI-driven testing, ensuring reliability from simulation to deployment.",
      achievement: "40% Reliability Boost",
      capabilities: [
        (<Link key={1} href="/performance-testing-services" className="text-gray-600 hover:text-brand-blue hover:underline">Digital Twin Testing</Link>),
        "Physical AI Modeling",
        "Environmental Stress",
        "Cycle Validation",
      ],
      color: "green",
      bgGradient: "from-green-500 to-green-600",
    },
    {
      icon: <FaAward className="w-8 h-8" />,
      title: "Global Export Readiness",
      description:
        "We ensure your products are ready for the USA and EU markets with rigorous UL 3100 and CE audits, meeting all regional safety requirements.",
      achievement: "Market Entry Ready",
      capabilities: [
        (<Link key={2} href="/security-testing" className="text-gray-600 hover:text-brand-blue hover:underline">UL 3100 Certification</Link>),
        "CE Compliance Audit",
        "Regional Safety Laws",
        "Global Launch Support",
      ],
      color: "purple",
      bgGradient: "from-purple-500 to-purple-600",
    },
    {
      icon: <FaShieldAlt className="w-8 h-8" />,
      title: "100% Safety Compliance",
      description:
        "Mapped to ISO 10218 and ISO 13482 for guaranteed collaborative safety and risk-free human-robot interaction.",
      achievement: "Zero Liability Risk",
      capabilities: [
        "ISO 10218 Mapping",
        "ISO 13482 Validation",
        "Collaborative Safety",
        "Hazard Analysis",
      ],
      color: "orange",
      bgGradient: "from-orange-500 to-orange-600",
    },
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: "text-blue-600 bg-blue-50 border-blue-200",
      green: "text-green-600 bg-green-50 border-green-200",
      purple: "text-purple-600 bg-purple-50 border-purple-200",
      orange: "text-orange-600 bg-orange-50 border-orange-200",
      red: "text-red-600 bg-red-50 border-red-200",
      teal: "text-teal-600 bg-teal-50 border-teal-200",
    };
    return colors[color as keyof typeof colors];
  };

  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center bg-brand-blue gap-2 text-white px-3 py-2 rounded-full mb-5">
            <FaAward />
            <span className="text-sm">Why Choose Us</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Testriq for{" "}
            <span className="text-brand-blue">Robotic Testing</span>?
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We combine robotic expertise with testing excellence to deliver <span className="text-brand-blue font-semibold">robotic testing services</span>{" "}
            that ensure reliable, safe, and high-performance{" "}
            <Link href="blog/post/system-integration-testing-for-robotic-systems-ensuring-seamless-operation">
              robotic systems
            </Link>{" "}
            for your applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="relative group cursor-pointer"
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Card */}
              <div
                className={`bg-white rounded-2xl p-8 shadow-lg border-2 transition-all duration-500 transform ${hoveredCard === index
                  ? `scale-105 shadow-2xl ${getColorClasses(reason.color).split(" ")[2]
                  }`
                  : "border-gray-200 hover:shadow-xl"
                  }`}
              >
                {/* Icon and Achievement Badge */}
                <div className="flex items-start justify-between mb-6">
                  <div
                    className={`p-4 rounded-xl transition-all duration-300 ${hoveredCard === index
                      ? `bg-gradient-to-r ${reason.bgGradient} text-white shadow-lg`
                      : getColorClasses(reason.color)
                      }`}
                  >
                    {reason.icon}
                  </div>

                  <div
                    className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-300 ${hoveredCard === index
                      ? `bg-gradient-to-r ${reason.bgGradient} text-white`
                      : getColorClasses(reason.color)
                      }`}
                  >
                    {reason.achievement}
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {reason.title}
                </h3>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {reason.description}
                </p>

                {/* Capabilities */}
                <div
                  className={`transition-all duration-500 ${hoveredCard === index
                    ? "opacity-100 max-h-40"
                    : "opacity-0 max-h-0 overflow-hidden"
                    }`}
                >
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <span
                      className={`w-3 h-3 rounded-full mr-2 bg-gradient-to-r ${reason.bgGradient}`}
                    ></span>
                    Robotic Capabilities:
                  </h4>

                  <div className="grid grid-cols-2 gap-2">
                    {reason.capabilities.map((capability, capIndex) => (
                      <div
                        key={capIndex}
                        className="flex items-center text-sm text-gray-600"
                      >
                        <div
                          className={`w-2 h-2 rounded-full mr-2 bg-gradient-to-r ${reason.bgGradient}`}
                        ></div>
                        {capability}
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <div
                  className={`mt-6 transition-all duration-500 ${hoveredCard === index
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4"
                    }`}
                >
                  <Link
                    href="/contact-us"
                    title="Explore Robotic Testing – Testriq QA Lab"
                    className={`inline-flex items-center justify-center w-full py-3 min-h-[44px] min-w-[44px] rounded-lg font-semibold text-white bg-gradient-to-r ${reason.bgGradient} hover:shadow-lg transform hover:scale-105 transition-all duration-300`}
                  >
                    Explore Robotic Testing
                  </Link>
                </div>
              </div>

              {/* Floating Elements */}
              {hoveredCard === index && (
                <>
                  <div
                    className={`absolute -top-2 -right-2 w-4 h-4 rounded-full bg-gradient-to-r ${reason.bgGradient} animate-ping opacity-75`}
                  ></div>
                  <div
                    className={`absolute -bottom-2 -left-2 w-3 h-3 rounded-full bg-gradient-to-r ${reason.bgGradient} animate-bounce opacity-75`}
                  ></div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Robotic Testing Excellence Network
            </h3>
            <p className="text-gray-600">
              Robotic systems and technologies we&apos;ve successfully validated
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-2 gap-8 text-center">
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-500 mb-2">
                ±0.1mm
              </div>
              <div className="text-gray-600">Precision</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-500 mb-2">
                72hr
              </div>
              <div className="text-gray-600">Turnaround</div>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <div className="mb-4">
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Ready to Validate Robotic Excellence?
            </h3>
            <p className="text-gray-600">
              Join the businesses that trust our robotic testing expertise. Get
              started with a comprehensive robotic system assessment and ensure
              your robots are reliable and safe.
            </p>
          </div>
          <Link
            href="/contact-us"
            title="Get Started with Robotic Testing – Testriq QA Lab"
            className="inline-flex items-center justify-center px-8 py-3 min-h-[44px] min-w-[44px] bg-brand-blue text-white font-semibold rounded-lg shadow-lg hover:bg-brand-blue transition-colors duration-300"
          >
            Get Started with Robotic Testing
          </Link>
        </div>
      </div>
    </section>
  );
};

export default RoboticWhyChooseTestriq;
