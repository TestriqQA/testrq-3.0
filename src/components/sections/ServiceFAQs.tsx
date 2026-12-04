"use client";

// FAQ accordion for service pages that keep their questions in a plain array
// (a faqs.ts next to the page). The same array feeds the page's FAQPage
// JSON-LD, so the markup always matches what is on the page.
//
// Answers stay in the DOM while closed (`hidden`), so the text is in the
// server HTML that the FAQPage markup describes.
import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

interface ServiceFAQsProps {
  faqs: { question: string; answer: string }[];
}

const ServiceFAQs: React.FC<ServiceFAQsProps> = ({ faqs }) => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Frequently Asked <span className="text-brand-blue">Questions</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = open === index;
            return (
              <div key={faq.question} className="bg-gray-50 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpen(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="w-full px-6 md:px-8 py-5 text-left flex items-center justify-between hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <h3 className="text-lg font-semibold text-gray-900 pr-4">{faq.question}</h3>
                  <span className="flex-shrink-0">
                    {isOpen ? (
                      <FaChevronUp className="text-brand-blue text-xl" />
                    ) : (
                      <FaChevronDown className="text-gray-400 text-xl" />
                    )}
                  </span>
                </button>
                <div className="px-6 md:px-8 pb-6" hidden={!isOpen}>
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServiceFAQs;
