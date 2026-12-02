/**
 * FAQs for /automation-testing-services — the single source for BOTH the
 * visible accordion (AutomationTestingFAQs) and the FAQPage JSON-LD in
 * page.tsx, so the two cannot drift apart. Google requires FAQPage markup to
 * match the FAQs shown on the page exactly.
 *
 * Copy is from the Batch 1 page-content brief (Dec 2026). The first answer
 * leaves out the brief's "running within two to three weeks" total until
 * delivery confirms it; the step durations are the ones the page already
 * publishes in "How an automation engagement works".
 *
 * Plain strings only: this file is imported by a Server Component, and links
 * inside answers would not survive into the JSON-LD anyway.
 */
export const automationTestingFaqs: { question: string; answer: string }[] = [
    {
        question: "How long does it take to set up test automation?",
        answer:
            "Planning takes two to three days, designing and building the first suite three to five days, and setting up environments and test data three to four days. Coverage then grows every sprint.",
    },
    {
        question: "Selenium, Playwright or Cypress — which should we use?",
        answer:
            "It depends on your stack and team. Playwright suits modern web apps that need fast, reliable cross-browser runs. Cypress suits JavaScript teams who want tests close to the front-end code. Selenium is the right choice for large legacy suites, Java or C# teams, and the widest browser coverage. We recommend one after looking at your product, not before.",
    },
    {
        question: "Can you take over and fix our existing automation suite?",
        answer:
            "Yes. We start by measuring which tests fail and why, fix or delete the unreliable ones, and then extend the suite. Repairing a suite is often faster than replacing it.",
    },
    {
        question: "Can you integrate automation with our CI/CD pipeline?",
        answer:
            "Yes. We work with Jenkins, GitLab CI, GitHub Actions and Azure DevOps, so smoke and regression tests run on every commit and results show up in your pull requests.",
    },
    {
        question: "How do you measure the return on test automation?",
        answer:
            "We track two things from the start: how long it takes a change to reach release, and how many defects reach production. Automation is working when both go down.",
    },
    {
        question: "How is our code and data protected?",
        answer:
            "We sign NDAs, follow ISO/IEC 27001-aligned information-security practices, and control access to your systems and test data.",
    },
];
