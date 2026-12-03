/**
 * FAQs for /qa-outsourcing-services — the single source for BOTH the visible
 * accordion (QAOutsourcingFAQs) and the FAQPage JSON-LD in page.tsx, so the
 * two cannot drift apart.
 *
 * Order and wording from the Batch 1 page-content brief (Dec 2026): existing
 * answers kept where the brief says [KEEP]; "How quickly can an outsourced QA
 * team start?" added; the time-zone answer rewritten; "What are the benefits
 * of outsourcing software testing?" dropped (the brief's list omits it).
 *
 * Held back until delivery confirms the terms: "Who owns the test cases and
 * scripts?" ("You do…"). Also add the starting price to the cost answer once
 * one is confirmed that matches Clutch and GoodFirms.
 */
export const qaOutsourcingFaqs: { question: string; answer: string }[] = [
    {
        question: "What is QA outsourcing?",
        answer:
            "QA outsourcing means delegating your software testing to a specialized external partner instead of hiring an in-house QA team. You get certified testers, tools, and proven processes on demand — at lower cost and with the flexibility to scale.",
    },
    {
        question: "How much does QA outsourcing cost?",
        answer:
            "Cost depends on your engagement model (dedicated team, managed, or project-based), the number of testers, and the scope of testing. Outsourcing is typically far cheaper than building an in-house team because you avoid hiring, training, tooling, and infrastructure costs. Contact us for a tailored quote.",
    },
    {
        question:
            "Dedicated team, managed testing, or project-based — which should I choose?",
        answer:
            "Choose a dedicated team for ongoing development with a stable roadmap; managed testing if you want us to own the whole QA function against quality goals; and project-based if you need flexible testing for a specific release. Not sure? We'll recommend the right fit in a free consultation.",
    },
    {
        question: "How quickly can an outsourced QA team start?",
        answer:
            "Kick-off can happen as soon as the NDA and access are in place. You get a written test approach within the first three days and the first full test run on day 9.",
    },
    {
        question: "Can you work in our time zone?",
        answer:
            "Yes. Our day covers the UK and EU morning and early afternoon, and the full UAE and Indian working day. For US teams we run an overnight cycle, so results are ready when your day starts.",
    },
    {
        question: "Is my data safe with an outsourced QA partner?",
        answer:
            "Yes. Testriq follows ISO 27001-aligned information-security practices, signs NDAs, and controls access to your systems and test data. Data handling is documented and auditable.",
    },
    {
        question: "How do you manage an outsourced QA team?",
        answer:
            "Your dedicated testers integrate with your tools (Jira, Slack, CI/CD), join your stand-ups if you wish, and report through transparent dashboards — so you always have visibility and control, as if they were in-house.",
    },
];
