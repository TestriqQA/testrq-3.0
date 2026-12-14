// Server Components. Sections B–G of /ai-application-testing, from the Batch 3
// page-content brief (Dec 2026). They replace the "AI Testing Intelligence
// Network" counters, the duplicated timeline and step blocks, the "Meeting
// Global AI Standards" cards with their "AI Achievement" labels (including
// "EU AI Act Compliant" and the "Japan/Singapore ISO" standard), the
// anonymous recruiting, autonomous-vehicle and medical-diagnosis case studies
// with their unattributed quote, the "Input Layer 95%" graphic, and the
// repeated "Ready to … AI Excellence?" blocks.
//
// Section G: no AI engagement can be named yet, so it uses the brief's
// "What you receive" fallback, without a sample-report link.
import Link from "next/link";
import React from "react";

import { CheckList, SectionHeading, StepList, linkClass } from "./ServiceContentBlocks";

/* Section B — What we test (#what-we-test) */
const systems = [
  {
    system: "Chatbots and virtual assistants",
    risk: "Wrong or off-brand answers, unsafe replies, losing context in long conversations",
    test: "Answer accuracy against a reference set, tone and policy rules, multi-turn context, hand-off to a human",
  },
  {
    system: "RAG applications (answers from your documents)",
    risk: "The right answer exists, but the wrong document is retrieved",
    test: "Retrieval accuracy, grounding of each answer in its source, chunking and embedding settings, out-of-date content",
  },
  {
    system: "AI agents (tools and actions)",
    risk: "The agent calls the wrong tool, loops, or takes an action it should not",
    test: "Tool selection, permission limits, failure handling, and a human approval step for risky actions",
  },
  {
    system: "AI features inside existing products (copilots, summaries, search)",
    risk: "The AI part works, but breaks the product around it",
    test: "End-to-end user journeys, regression after model or prompt changes, latency and cost per request",
  },
  {
    system: "Machine-learning models (prediction, classification, scoring)",
    risk: "Good test-set accuracy, poor real-world results; unfair outcomes for some groups",
    test: "Accuracy by segment, fairness across groups, robustness to noisy input, explainability (SHAP, LIME)",
  },
];

export function AIWhatWeTest() {
  return (
    <section
      id="what-we-test"
      className="py-16 px-8 md:px-12 lg:px-24 bg-gray-50 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title={
            <>
              What we <span className="text-brand-blue">test</span>
            </>
          }
        />
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th scope="col" className="px-6 py-4 text-sm font-bold text-gray-900">System</th>
                <th scope="col" className="px-6 py-4 text-sm font-bold text-gray-900">What can go wrong</th>
                <th scope="col" className="px-6 py-4 text-sm font-bold text-gray-900">What we test</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {systems.map((s) => (
                <tr key={s.system} className="align-top">
                  <td className="px-6 py-4 text-sm font-semibold text-gray-900">{s.system}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{s.risk}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{s.test}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* Section C — What we measure (the six cards, reworded by the brief) */
const measures: { title: string; text: string; href?: string; linkLabel?: string }[] = [
  {
    title: "Accurate and grounded",
    text: "How often answers are wrong, and whether a RAG system found the right source.",
    href: "/blog/post/ai-model-accuracy-testing-step-by-step-guide",
    linkLabel: "AI model accuracy testing",
  },
  {
    title: "Consistent",
    text: "AI does not answer the same question the same way twice, so we test the range of answers over repeated runs, not one expected string.",
  },
  {
    title: "Safe and secure",
    text: "Prompt injection, jailbreaks, data leakage and unsafe output, using the OWASP Top 10 for LLM Applications as the checklist.",
    href: "/security-testing",
    linkLabel: "Security testing",
  },
  {
    title: "Fair",
    text: "Outcomes compared across user groups, with the method and the groups agreed with you first.",
    href: "/blog/post/ai-bias-fairness-audit-guide",
    linkLabel: "AI bias and fairness audits",
  },
  {
    title: "Fast and affordable",
    text: "Response time, throughput and cost per request under real load.",
    href: "/blog/post/performance-testing-for-ai-applications",
    linkLabel: "Performance testing for AI",
  },
  {
    title: "Stable over time",
    text: "Baselines and drift checks so a model that passed on launch day is still checked after it.",
  },
];

export function AIWhatWeMeasure() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-white">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title={
            <>
              What we <span className="text-brand-blue">measure</span>
            </>
          }
        />
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {measures.map((m) => (
            <li key={m.title} className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-3">{m.title}</h3>
              <p className="text-gray-700 leading-relaxed flex-grow">{m.text}</p>
              {m.href && (
                <Link href={m.href} className={`${linkClass} mt-4 text-sm`}>
                  {m.linkLabel}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* Section D — How we measure AI quality */
export function AIHowWeMeasure() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title={
            <>
              How we measure <span className="text-brand-blue">AI quality</span>
            </>
          }
          intro="AI testing needs a different method from ordinary testing, because there is rarely one correct output. Every engagement uses four things:"
        />
        <CheckList
          items={[
            <>
              <strong className="text-gray-900">A reference set.</strong> Real questions or inputs from your domain, each with an agreed good answer or rule. This is the benchmark every release is scored against.
            </>,
            <>
              <strong className="text-gray-900">Scoring rules.</strong> Each answer is scored for correctness, grounding, safety and tone. Automated scoring handles volume; a human reviewer checks a sample, because automated judges also make mistakes.
            </>,
            <>
              <strong className="text-gray-900">Attack sets.</strong> Prompts written to break the system: injections, jailbreaks, attempts to extract data, and inputs from outside your domain.
            </>,
            <>
              <strong className="text-gray-900">Repeat runs.</strong> Each test runs several times, so you see how much answers vary, not just one lucky result.
            </>,
          ]}
        />
        <p className="mt-6 text-gray-700 leading-relaxed">
          You receive the scores per release, the failures with examples, and the change
          from the previous release.{" "}
          <Link href="/blog/post/model-validation-for-ai-applications" className={linkClass}>
            Model validation for AI applications
          </Link>
        </p>
      </div>
    </section>
  );
}

/* Section E — Standards and regulation */
export function AIStandards() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-white">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title={
            <>
              Standards and <span className="text-brand-blue">regulation</span>
            </>
          }
          intro="We map our test evidence to the frameworks your customers and regulators use. We do not certify AI systems, and we do not issue declarations of conformity."
        />
        <CheckList
          items={[
            <>
              <strong className="text-gray-900">EU AI Act:</strong> providers of high-risk AI systems must document testing, accuracy, robustness and cybersecurity. Our test reports are written so that they can go into that technical documentation. The declaration of conformity stays with you as the provider.
            </>,
            <>
              <strong className="text-gray-900">NIST AI Risk Management Framework:</strong> a voluntary US framework. We organise findings under its &ldquo;Measure&rdquo; and &ldquo;Manage&rdquo; functions.
            </>,
            <>
              <strong className="text-gray-900">ISO/IEC 42001:</strong> the AI management system standard. Our evidence supports the testing and monitoring controls an ISO/IEC 42001 audit looks for.
            </>,
            <>
              <strong className="text-gray-900">OWASP Top 10 for LLM Applications:</strong> the checklist for our LLM security testing.
            </>,
            <>
              <strong className="text-gray-900">ISO/IEC/IEEE 29119:</strong> the software testing standard we follow for planning and reporting.
            </>,
          ]}
        />
      </div>
    </section>
  );
}

/* Section F — How an AI testing engagement works (one timeline) */
export function AIEngagementSteps() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title={
            <>
              How an AI testing <span className="text-brand-blue">engagement works</span>
            </>
          }
          intro="Timings are typical, not contractual."
        />
        <StepList
          steps={[
            { title: "Risk assessment (1–2 days)", text: "What the system does, who it affects, and which risks matter most." },
            { title: "Reference and attack sets (3–5 days)", text: "Built with your domain experts and approved by you." },
            { title: "Testing (4–6 days)", text: "Accuracy, safety, fairness and performance runs, with failures logged and explained." },
            { title: "Report and fixes (3–4 days)", text: "Findings by severity, with retesting after changes to prompts, models or data." },
            { title: "Monitoring (ongoing, optional)", text: "The same tests re-run on every model, prompt or data change." },
          ]}
        />
      </div>
    </section>
  );
}

/* Section G — Results: the brief's fallback until an engagement can be named */
export function AIResults() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-white">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title={
            <>
              What you receive from an <span className="text-brand-blue">AI test</span>
            </>
          }
        />
        <CheckList
          items={[
            "A scored reference set",
            "A list of failures with the exact prompt and response",
            "A security findings list mapped to the OWASP Top 10 for LLM Applications",
            "A fairness summary by group",
            "A re-test plan for future releases",
          ]}
        />
      </div>
    </section>
  );
}
