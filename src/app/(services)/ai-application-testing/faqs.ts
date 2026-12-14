/**
 * FAQs for /ai-application-testing — the single source for BOTH the visible
 * accordion (ServiceFAQs) and the FAQPage JSON-LD in page.tsx.
 *
 * Copy from the Batch 3 page-content brief (Dec 2026), Section K, word for
 * word. It replaces the old FAQ that said Testriq provides the EU AI Act
 * "Declaration of Conformity" (only the AI provider can issue it) and the one
 * that called the NIST AI RMF "a set of US rules" (it is a voluntary
 * framework).
 */
export const aiTestingFaqs: { question: string; answer: string }[] = [
    {
        question: "How is AI testing different from normal software testing?",
        answer:
            "Normal software gives the same output for the same input, so a test checks one expected result. AI systems give varied outputs, so we test against a scored reference set, repeat each test, and measure how often answers are correct, safe and grounded.",
    },
    {
        question: "How do you test an LLM or chatbot?",
        answer:
            "We build a reference set of real questions with agreed answers, a set of attack prompts, and scoring rules. We then run them repeatedly, score each answer for accuracy, grounding, safety and tone, and have a person review a sample of the scores.",
    },
    {
        question: "How do you measure hallucination?",
        answer:
            "We compare each answer with the source it should be based on, and count the answers that state something the source does not support. For RAG systems we also check whether the right source was retrieved, because many hallucinations start there.",
    },
    {
        question: "Can you test our AI for bias?",
        answer:
            "Yes. We agree the groups and the fairness measure with you first, then compare outcomes across those groups and report the gaps with examples.",
    },
    {
        question: "Does AI testing help with the EU AI Act?",
        answer:
            "It helps with the evidence. Providers of high-risk systems must show testing for accuracy, robustness and cybersecurity, and our reports are written to support that documentation. The legal assessment and the declaration of conformity remain the provider's responsibility.",
    },
    {
        question: "What is the NIST AI RMF?",
        answer:
            "The NIST AI Risk Management Framework is a voluntary US framework for managing AI risk. It is not a law. Many US buyers use it to check a vendor's AI controls, and we organise our findings to match it.",
    },
    {
        question: "Can you keep testing after launch?",
        answer:
            "Yes. We re-run the same reference and attack sets whenever the model, prompts or data change, and track accuracy over time so drift is caught early.",
    },
];
