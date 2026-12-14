import React from "react";
import { FaTrophy, FaStar } from "react-icons/fa";
import { CaseStudy } from "@/lib/sanity-data-adapter";

interface CaseStudyResultsSectionProps {
  caseStudy: CaseStudy;
}

const CaseStudyResultsSection: React.FC<CaseStudyResultsSectionProps> = ({
  caseStudy,
}) => {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-brand-blue text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
            <FaTrophy className="w-4 h-4" />
            <span>The Results</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Measurable Success & Impact
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            What changed for the client after testing, measured on this
            engagement.
          </p>
        </div>

        {/* Batch 3 (Dec 2026): the three "Primary Results" cards (Bug
            Reduction, Performance Boost, ROI Achievement) carried the same
            generic text on every case study, so they were removed. */}
        {/* Additional Metrics: the case's own results from its CMS entry.
            Hidden when the case has none, rather than filled with defaults. */}
        {caseStudy.results.additionalMetrics.length > 0 && (
        <div className="bg-white rounded-2xl p-8 shadow-sm mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Additional Success Metrics
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {caseStudy.results.additionalMetrics.map((metric, index) => (
              <div key={index} className="bg-gray-50 rounded-xl p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl font-bold text-[theme(color.brand.blue)]">
                    {metric.label}
                  </span>
                  <FaStar className="w-4 h-4 text-yellow-500" />
                </div>
                <div className="text-md font-medium">{metric.value}</div>
              </div>
            ))}
          </div>
        </div>
        )}

        {/* Quick-wins check (Dec 2026): the hard-coded "Results Summary"
            (100% satisfaction, zero critical issues…) was identical on all 19
            case studies, so it was removed. The case's own metrics above come
            from its CMS entry. */}
      </div>
    </section>
  );
};

export default CaseStudyResultsSection;
