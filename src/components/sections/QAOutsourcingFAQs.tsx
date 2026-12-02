"use client";

// Section L of /qa-outsourcing-services. Questions and answers come from
// ../../app/(services)/qa-outsourcing-services/faqs.ts, which also feeds the
// page's FAQPage JSON-LD — edit them there, not here.
import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

interface QAOutsourcingFAQsProps {
  faqs: { question: string; answer: string }[];
}

const QAOutsourcingFAQs: React.FC<QAOutsourcingFAQsProps> = ({ faqs }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center bg-brand-blue gap-2 text-white px-3 py-2 rounded-full mb-5">
            <span className="text-sm">● FAQs</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Frequently <span className="text-brand-blue">Asked Questions</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-md transition-all"
              >
                <button
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors cursor-pointer"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  aria-expanded={openIndex === index}
                >
                  <span className="font-semibold text-gray-900">{faq.question}</span>
                  {openIndex === index ? (
                    <FaChevronUp className="text-brand-blue flex-shrink-0 ml-4" />
                  ) : (
                    <FaChevronDown className="text-brand-blue flex-shrink-0 ml-4" />
                  )}
                </button>
                <div
                  className="px-6 py-4 border-t border-gray-100 text-gray-700 leading-relaxed"
                  hidden={openIndex !== index}
                >
                  {faq.answer}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default QAOutsourcingFAQs;
