/**
 * FAQs for /mobile-application-testing — the single source for BOTH the
 * visible accordion (ServiceFAQs) and the FAQPage JSON-LD in page.tsx.
 *
 * Copy from the Batch 2 page-content brief (Dec 2026). The first answer is the
 * brief's wording, which it asks to check against the actual device setup
 * once the owner confirms it.
 */
export const mobileAppTestingFaqs: { question: string; answer: string }[] = [
    {
        question: "Do you test on real devices or emulators?",
        answer:
            "Both. Real devices for the journeys where emulators miss problems — payments, camera, sensors, Bluetooth and performance — and emulators or cloud devices for wider version coverage.",
    },
    {
        question: "Which devices and OS versions will you test on?",
        answer:
            "The ones your users actually run. We build the list from your analytics and app-store data, usually covering the current and previous major iOS and Android versions across small, large and low-end devices.",
    },
    {
        question: "How do you test mobile apps on poor networks?",
        answer:
            "We throttle bandwidth and latency, drop connections mid-task and switch between Wi-Fi and mobile data, then check that the app recovers without losing the user's data.",
    },
    {
        question: "What is the difference between APK and IPA testing?",
        answer:
            "An APK is an Android build and an IPA is an iOS build. We install and test both directly, and inspect them for security issues such as hard-coded keys or unprotected local storage.",
    },
    {
        question: "Can you automate our mobile regression testing?",
        answer:
            "Yes. Once core journeys are stable we automate them in Appium for both platforms, or XCUITest for iOS-only work, and run them in your CI pipeline on every build.",
    },
    {
        question: "Do you test apps that connect to hardware?",
        answer:
            "Yes. We have tested companion apps for a smart water bottle and a smart video doorbell, covering pairing, data sync, alerts and accuracy between the device and the app.",
    },
];
