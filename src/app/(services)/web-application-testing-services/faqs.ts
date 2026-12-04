/**
 * FAQs for /web-application-testing-services — the single source for BOTH the
 * visible accordion (ServiceFAQs) and the FAQPage JSON-LD in page.tsx.
 *
 * Copy from the Batch 2 page-content brief (Dec 2026). The second answer
 * leaves out "typical days to first test cycle" until the owner confirms a
 * figure. The three off-topic FAQs of the old page (highest-ROI frameworks for
 * startups, SQL-injection persistence, cross-browser testing and SEO) were
 * removed by the brief.
 */
export const webAppTestingFaqs: { question: string; answer: string }[] = [
    {
        question: "Which browsers and devices do you test on?",
        answer:
            "Chrome, Safari, Firefox and Edge on desktop, plus Safari on iPhone and iPad and Chrome on Android. We agree exact versions with you based on your analytics, so the effort goes where your users are.",
    },
    {
        question: "How quickly can you start testing our web application?",
        answer:
            "We start with a short review of your product and send a written test plan for sign-off, then begin testing on your current build.",
    },
    {
        question: "Do you test accessibility and security as well as functionality?",
        answer:
            "Yes. Accessibility testing follows WCAG 2.2 AA with manual keyboard and screen-reader checks, and security testing covers the OWASP Top 10. Both can run as part of the same engagement.",
    },
    {
        question: "How do you automate web application testing for a Next.js app?",
        answer:
            "We usually recommend Playwright, because it handles server-side rendering and React components well and runs reliably across browsers in a CI pipeline.",
    },
    {
        question: "What is the difference between front-end and back-end testing?",
        answer:
            "Front-end testing covers the user interface and browser compatibility. Back-end testing covers the APIs, databases and server-side logic behind it. We test both, because most serious web bugs sit where the two meet.",
    },
    {
        question: "Can you work alongside our in-house developers or QA team?",
        answer:
            "Yes. We join your tracker, stand-ups and CI pipeline, and take on the testing your team cannot reach — usually cross-browser coverage, regression and release testing.",
    },
];
