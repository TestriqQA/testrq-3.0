// Server Components. Quick Wins doc (Dec 2026), sections 3.6 and 8.2 for
// /corporate-qa-training.
//
// CorporateQATrainingCourseTable: the course facts a buyer looks for (level,
// duration, topics) were spread across a client-side slider and cards. This
// puts them in one real HTML table near the top, so search engines and AI
// tools can read them. Every value below is already on the page:
//   - Manual Testing Mastery: CorporateQATrainingComprehensiveSlider
//   - the other four: CorporateQATrainingModules (card titles there are
//     "Web & Mobile Automation", "High-Scale Validation", "Modern QA
//     Pipelines" and "Enterprise Management"; named here by subject).
// Durations are NOT published: Aakash Yadav (8 Dec 2026) reported the hours are
// inconsistent across the page and said the final hours go live only after
// internal confirmation. The values stay in `courses` below and the Duration
// column is commented out — restore both in one edit once the hours are signed
// off. Onsite delivery and an AI-in-testing course are also unconfirmed, so
// neither is listed.
//
// CorporateQATrainingFormats: replaces the shared staffing-model block
// (dedicated team, hire an engineer…), which is not about training.
import Link from "next/link";
import React from "react";

const courses = [
  {
    name: "Manual Testing Mastery",
    level: "Beginner to advanced",
    duration: "40 hours",
    topics: "Test case design, exploratory testing, bug reporting, user experience and cross-browser testing",
  },
  {
    name: "Web & Mobile Automation",
    level: "Intermediate",
    duration: "40 hours",
    topics: "Selenium, Playwright, Cypress, Appium",
  },
  {
    name: "Performance & API Testing",
    level: "Advanced",
    duration: "32 hours",
    topics: "JMeter, k6, Postman, Rest-Assured, SoapUI, LoadRunner",
  },
  {
    name: "CI/CD & DevOps for QA",
    level: "Advanced",
    duration: "24 hours",
    topics: "Jenkins, GitLab CI, CircleCI, Docker",
  },
  {
    name: "Defect Management & Agile",
    level: "All levels",
    duration: "20 hours",
    topics: "Jira, Xray, Zephyr, Azure DevOps",
  },
];

const formatFacts = [
  "Weekday, weekend or custom schedules",
  "At most 15 participants per batch",
  "Live online sessions with virtual labs",
  "Testriq certificate of completion, plus preparation for the ISTQB Foundation and Advanced exams",
];

export function CorporateQATrainingCourseTable() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">
          Corporate QA training <span className="text-brand-blue">courses</span>
        </h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto text-center mb-10">
          Five courses, run for your team and adjusted to your stack.
        </p>

        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full min-w-[640px] text-left text-sm">
            <caption className="sr-only">
              Corporate QA training courses with level and key topics
            </caption>
            <thead className="bg-gray-50 text-gray-900">
              <tr>
                <th scope="col" className="px-5 py-3 font-semibold">Course</th>
                <th scope="col" className="px-5 py-3 font-semibold">Level</th>
                {/* <th scope="col" className="px-5 py-3 font-semibold">Duration</th> */}
                <th scope="col" className="px-5 py-3 font-semibold">Key topics</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-gray-700">
              {courses.map((c) => (
                <tr key={c.name}>
                  <th scope="row" className="px-5 py-4 font-semibold text-gray-900">
                    {c.name}
                  </th>
                  <td className="px-5 py-4 whitespace-nowrap">{c.level}</td>
                  {/* <td className="px-5 py-4 whitespace-nowrap">{c.duration}</td> */}
                  <td className="px-5 py-4">{c.topics}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ul className="mt-8 grid gap-3 sm:grid-cols-2 text-gray-700">
          {formatFacts.map((f) => (
            <li key={f} className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-blue" aria-hidden="true" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const formats = [
  {
    title: "Private batch for your team",
    text: "Your people only, scheduled around your sprints, with examples taken from your own product.",
  },
  {
    title: "Custom curriculum",
    text: "We start from a skills assessment and build the modules around the tools and gaps your team actually has.",
  },
  {
    title: "Ongoing mentoring",
    text: "After the course, trainers stay available to review real test cases, scripts and pipelines as your team applies what it learned.",
  },
];

export function CorporateQATrainingFormats() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10 text-center">
          How we run the <span className="text-brand-blue">training</span>
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {formats.map((f) => (
            <div key={f.title} className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{f.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-gray-700">
          <Link href="/contact-us" className="text-brand-blue font-semibold underline">
            Talk to us about a training plan for your team
          </Link>
        </p>
      </div>
    </section>
  );
}
