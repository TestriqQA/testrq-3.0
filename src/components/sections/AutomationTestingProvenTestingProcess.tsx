// Server Component. Section C of /automation-testing-services — "How an
// automation engagement works".
//
// Rewritten for the Batch 1 page-content brief (Dec 2026). The step timings are
// the ones the page already published. The ISO 29119 methodology headings were
// replaced by these plain steps; the standard is kept as one line under them.
//
// The "Ready to Accelerate Your Release Cycle?" box that used to close this
// section was removed on purpose: it had internal SEO notes published as page
// copy (naming a competitor and an "SEO consultant"). Do not restore it.
import React from "react";
import {
  FaClipboardList,
  FaCogs,
  FaPlay,
  FaChartBar,
  FaDatabase,
} from "react-icons/fa";

const steps = [
  {
    title: "Plan",
    duration: "2–3 days",
    icon: FaClipboardList,
    description:
      "We rank your tests by business risk and agree which smoke and regression checks to automate first.",
  },
  {
    title: "Design and build",
    duration: "3–5 days for the first suite",
    icon: FaCogs,
    description:
      "We choose the framework, build reusable components and write the first tests.",
  },
  {
    title: "Environment and test data",
    duration: "3–4 days",
    icon: FaDatabase,
    description:
      "We set up stable test environments and data, so tests fail only when the product is broken.",
  },
  {
    title: "Run in your pipeline",
    duration: "Continuous",
    icon: FaPlay,
    description:
      "Suites run on every commit and on a nightly schedule, with results where your developers already look.",
  },
  {
    title: "Report and extend",
    duration: "Ongoing",
    icon: FaChartBar,
    description:
      "You see pass rates, failures and coverage on a dashboard. Each sprint we add coverage and remove tests that no longer earn their place.",
  },
];

const AutomationTestingProvenTestingProcess: React.FC = () => {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            How an <span className="text-brand-blue">automation engagement</span> works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Every engagement follows the same five steps. The timings are the
            typical ones from our projects; yours depend on the size of your
            product.
          </p>
        </div>

        <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li
                key={step.title}
                className="bg-gradient-to-br from-purple-50 to-blue-50 p-6 rounded-2xl border border-purple-100 flex flex-col"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-brand-blue text-white w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    {index + 1}
                  </span>
                  <Icon className="text-2xl text-brand-blue" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">{step.title}</h3>
                <p className="text-sm text-brand-blue font-medium mb-3">
                  {step.duration}
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>

        <p className="text-center text-sm text-gray-500 mt-8">
          Our test process is aligned with ISO/IEC/IEEE 29119.
        </p>
      </div>
    </section>
  );
};

export default AutomationTestingProvenTestingProcess;
