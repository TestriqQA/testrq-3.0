import React from "react";
import Link from "next/link";
import {
  FaBuilding,
  FaHospital,
  FaShoppingCart,
  FaCloud,
  FaGraduationCap,
  FaPhone,
  FaSitemap,
  FaLayerGroup,
} from "react-icons/fa";

// Each industry links to its own page where one exists (Batch 1 brief,
// Dec 2026). "and more" has no page, so it stays plain text.
const industries = [
  { label: "BFSI & Fintech", icon: FaBuilding, href: "/banking-finance-industry-testing-services" },
  { label: "Healthcare", icon: FaHospital, href: "/healthcare-testing-services" },
  { label: "E-commerce & Retail", icon: FaShoppingCart, href: "/e-commerce-testing-services" },
  { label: "SaaS", icon: FaCloud, href: "/saas-platform-testing-services" },
  { label: "EdTech", icon: FaGraduationCap, href: "/e-learning-testing-services" },
  { label: "Telecom", icon: FaPhone, href: "/telecommunications-testing-services" },
  { label: "IoT", icon: FaSitemap, href: "/iot-appliances-and-apps-testing-services" },
  { label: "and more", icon: FaLayerGroup, href: null },
];

const chipClass =
  "inline-flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-full px-5 py-3 text-gray-700 font-medium hover:border-brand-blue hover:text-brand-blue transition-colors";

const QAOutsourcingIndustries: React.FC = () => {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center bg-brand-blue gap-2 text-white px-3 py-2 rounded-full mb-5">
            <span className="text-sm">● Industries</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Industries <span className="text-brand-blue">We Serve</span>
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {industries.map((industry) => {
            const Icon = industry.icon;
            const content = (
              <>
                <Icon className="w-4 h-4" aria-hidden="true" />
                <span>{industry.label}</span>
              </>
            );
            return industry.href ? (
              <Link key={industry.label} href={industry.href} className={chipClass}>
                {content}
              </Link>
            ) : (
              <span key={industry.label} className={chipClass}>
                {content}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default QAOutsourcingIndustries;
