/**
 * FAQs for /performance-testing-services — the single source for BOTH the
 * visible accordion (ServiceFAQs) and the FAQPage JSON-LD in page.tsx.
 *
 * Copy from the Batch 3 page-content brief (Dec 2026), Section L. The
 * duration answer uses the brief's fallback: a typical duration has not been
 * confirmed, so no figure is given.
 */
export const performanceTestingFaqs: { question: string; answer: string }[] = [
    {
        question: "What is the difference between load testing and stress testing?",
        answer:
            "Load testing checks that the system meets its SLA at the traffic you expect. Stress testing pushes past that point to find where the system breaks and whether it recovers cleanly.",
    },
    {
        question: "How many users can you simulate?",
        answer:
            "As many as your peak requires. We generate load from cloud servers, so capacity scales with the test. For RC Pets we simulated 10,000 concurrent users from several locations using RedLine13 on AWS.",
    },
    {
        question: "Which performance testing tool should we use?",
        answer:
            "It depends on your stack and team. JMeter suits protocol-heavy and enterprise systems; k6 and Gatling suit teams that want tests written as code and run in CI/CD. We often use your existing tool, so your team can keep running the tests after we finish.",
    },
    {
        question: "How do you find performance bottlenecks?",
        answer:
            "We run the load test while monitoring every tier with an APM tool such as New Relic or Dynatrace. When response times rise, we trace them to the cause: a slow query, a blocked thread, a missing cache, or a server that is too small.",
    },
    {
        question: "How long does a performance test take?",
        answer:
            "It depends on the number of journeys, the user load and the environments involved, so the timeline is agreed with you before work starts.",
    },
    {
        question: "Can performance testing run in our CI/CD pipeline?",
        answer:
            "Yes. We add short k6 or JMeter checks to your pipeline with pass/fail thresholds on key journeys, and run full-scale load tests before major releases.",
    },
    {
        question: "Should we test in production or in a test environment?",
        answer:
            "Usually in a production-like test environment, so real users are not affected. If the test environment is much smaller than production, we say so in the report and adjust how the results are read.",
    },
];
