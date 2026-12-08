// Server Component. "What we test" (#services) — Batch 2 page-content brief
// (Dec 2026), Change 3. The homepage had no list of services; this gives each
// core service page a contextual link from the site's highest-traffic page,
// directly under the hero. The hero's "See our services" button scrolls here.
import Link from "next/link";
import React from "react";
import { FaArrowRight } from "react-icons/fa";

const services = [
  {
    name: "Automation testing",
    line: "Web, mobile and API test automation that runs in your CI/CD pipeline",
    href: "/automation-testing-services",
  },
  {
    name: "QA outsourcing",
    line: "A dedicated, managed or on-demand QA team that works as part of yours",
    href: "/qa-outsourcing-services",
  },
  {
    name: "QA testing services",
    line: "Functional, regression, UAT and release sign-off inside your sprints",
    href: "/quality-assurance-services",
  },
  {
    name: "Manual testing",
    line: "Exploratory, usability and acceptance testing by experienced testers",
    href: "/manual-testing-services",
  },
  {
    name: "Web application testing",
    line: "Cross-browser, accessibility, security and regression testing for web apps",
    href: "/web-application-testing-services",
  },
  {
    name: "Mobile app testing",
    line: "iOS and Android testing on real devices, before every store release",
    href: "/mobile-application-testing",
  },
  {
    name: "API testing",
    line: "REST, GraphQL and SOAP contract, data and error-path testing",
    href: "/api-testing",
  },
  {
    name: "Performance testing",
    line: "Load, stress and soak tests that find the bottleneck, not just the number",
    href: "/performance-testing-services",
  },
  {
    name: "Security testing",
    line: "OWASP-aligned penetration testing and vulnerability assessment",
    href: "/security-testing",
  },
  {
    name: "AI application testing",
    line: "LLM, ML and agent testing for accuracy, bias and safety",
    href: "/ai-application-testing",
  },
  {
    name: "Accessibility testing",
    line: "WCAG audits with keyboard and screen-reader testing",
    href: "/accessibility-testing-services",
  },
];

const HomeWhatWeTest: React.FC = () => {
  return (
    <section
      id="services"
      aria-labelledby="home-services-heading"
      className="py-16 px-8 md:px-12 lg:px-24 bg-[theme(color.background.gray)] scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 id="home-services-heading" className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What we <span className="text-[theme(color.brand.blue)]">test</span>
          </h2>
          <p className="text-lg text-gray-600">
            Pick one service or hand us the whole quality function.
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li key={s.href}>
              <Link
                href={s.href}
                className="group flex h-full flex-col rounded-xl border border-gray-200 bg-white p-6 transition-shadow hover:shadow-md"
              >
                <span className="text-lg font-semibold text-gray-900 group-hover:text-[theme(color.brand.blue)]">
                  {s.name}
                </span>
                <span className="mt-2 flex-grow text-sm text-gray-600">{s.line}</span>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[theme(color.brand.blue)]">
                  Learn more <FaArrowRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default HomeWhatWeTest;
