"use client";

// Section J of /automation-testing-services. The questions and answers come
// from ../../app/(services)/automation-testing-services/faqs.ts, which also
// feeds the page's FAQPage JSON-LD — edit them there, not here.
import Link from "next/link";
import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

interface AutomationTestingFAQsProps {
  faqs: { question: string; answer: string }[];
}

const AutomationTestingFAQs: React.FC<AutomationTestingFAQsProps> = ({ faqs }) => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);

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
            const open = openFAQ === index;
            return (
              <div
                key={faq.question}
                className="bg-gray-50 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300"
              >
                <button
                  onClick={() => setOpenFAQ(open ? null : index)}
                  aria-expanded={open}
                  className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-100 transition-colors duration-300 cursor-pointer"
                >
                  <h3 className="text-lg font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </h3>
                  <span className="flex-shrink-0">
                    {open ? (
                      <FaChevronUp className="text-brand-blue text-xl" />
                    ) : (
                      <FaChevronDown className="text-gray-400 text-xl" />
                    )}
                  </span>
                </button>

                {/* Always in the DOM (hidden when closed) so the answer text is
                    in the server HTML that the FAQPage markup describes. */}
                <div className="px-8 pb-6" hidden={!open}>
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Restored from the previous version of this section at the team's
            request. */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-50 to-green-50 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Still Have Questions?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Our Automation testing experts are here to help. Get personalized
              answers to your specific questions and learn how our services can
              benefit your project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact-us"
                className="border-2 border-brand-blue text-brand-blue px-8 py-3 rounded-xl font-semibold hover:bg-brand-blue hover:text-white transition-all duration-300"
              >
                Schedule Consultation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AutomationTestingFAQs;
