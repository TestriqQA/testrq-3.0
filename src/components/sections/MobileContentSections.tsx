// Server Components. Sections B–F (and the estimate note under H) of
// /mobile-application-testing, from the Batch 2 page-content brief (Dec 2026).
// They replace the "2026 Mobile QA Landscape" statistics, the
// "24,000+ device combinations" / "99.8%" panel, the sliders, the four
// duplicated methodology blocks with "15%" progress bars, the "Singapore Hub
// Architecture" card and the "Testriq vs Traditional Mobile Testing" table.
//
// [CONFIRM] items still open are handled as the owner asked: keep what the
// live page already says, add nothing unconfirmed.
//  - Device lab: no in-house device count. Cloud platforms are named as on the
//    previous page (BrowserStack and AWS Device Farm).
//  - Starting price: none; the brief's "fixed estimate" sentence instead.
import React from "react";

import { testimonials } from "@/lib/client-testimonials";
import {
  AreaTable,
  CaseStudyCards,
  CheckList,
  ClientQuote,
  EstimateNote,
  SectionHeading,
  StepList,
} from "./ServiceContentBlocks";

/* Section B — What we test in a mobile app */
export function MobileWhatWeTest() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title={
            <>
              What we test in a <span className="text-brand-blue">mobile app</span>
            </>
          }
        />
        <AreaTable
          rows={[
            {
              area: "Functional",
              check: "Every user journey: onboarding, login, payments, push notifications, deep links, in-app purchases",
            },
            {
              area: "Device and OS compatibility",
              check: "Screen sizes, notches, foldables and tablets; current and previous iOS and Android versions",
            },
            {
              area: "Interrupts and network conditions",
              check: "Calls, notifications, backgrounding, low battery, and switching between Wi-Fi, mobile data and poor signal",
            },
            {
              area: "Performance",
              check: "App launch time, memory and battery use, and behaviour under slow networks",
            },
            {
              area: "Security",
              check: "OWASP Mobile Top 10: data storage, authentication, transport security, and inspection of the APK and IPA builds",
              href: "/security-testing",
              linkLabel: "Security testing",
            },
            {
              area: "Usability and accessibility",
              check: "Gestures, readability, VoiceOver and TalkBack",
              href: "/accessibility-testing-services",
              linkLabel: "Accessibility testing",
            },
            {
              area: "APIs and back end",
              check: "The APIs and cloud services the app depends on",
              href: "/api-testing",
              linkLabel: "API testing",
            },
            {
              area: "Connected devices",
              check: "Pairing, sync and data accuracy between the app and the hardware (Bluetooth, Wi-Fi)",
              href: "/iot-device-testing-services",
              linkLabel: "IoT device testing",
            },
            {
              area: "Regression automation",
              check: "Appium and XCUITest suites that re-run core journeys on every build",
              href: "/appium-mobile-testing-services",
              linkLabel: "Appium testing",
            },
          ]}
        />
      </div>
    </section>
  );
}

/* Section C — Device coverage */
export function MobileDeviceCoverage() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-white">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title={
            <>
              Device <span className="text-brand-blue">coverage</span>
            </>
          }
          intro="We build the device list from your own analytics, so testing effort follows your users:"
        />
        <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 md:p-8">
          <CheckList
            items={[
              <><strong className="text-gray-900">iOS:</strong> the current and previous major iOS versions on iPhone and iPad, including small and large screens</>,
              <><strong className="text-gray-900">Android:</strong> the Android versions and manufacturers your users run most, covering low-end, mid-range and flagship devices</>,
              <><strong className="text-gray-900">Real devices</strong> for the riskiest journeys (payments, camera, sensors, Bluetooth), with cloud devices such as BrowserStack and AWS Device Farm for wider coverage</>,
            ]}
          />
        </div>
      </div>
    </section>
  );
}

/* Section D — Before you submit to the App Store or Google Play */
export function MobileStoreChecklist() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title={
            <>
              Before you submit to the <span className="text-brand-blue">App Store or Google Play</span>
            </>
          }
          intro="The checks we run before every store release:"
        />
        <div className="rounded-2xl border border-gray-200 bg-white p-6 md:p-8">
          <CheckList
            items={[
              "Fresh install, upgrade from the previous version and uninstall",
              "Permissions asked at the right moment, with the app still working if one is refused",
              "Push notifications, deep links and in-app purchases end to end",
              "Crash-free runs on the agreed device list, with crash logs reviewed",
              "Offline and poor-network behaviour",
              "Store listing basics: screenshots, version number and privacy disclosures match the build",
            ]}
          />
        </div>
      </div>
    </section>
  );
}

/* Section E — How a mobile testing engagement works */
export function MobileEngagementSteps() {
  return (
    <section className="py-16 px-8 md:px-12 lg:px-24 bg-white">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title={
            <>
              How a mobile testing <span className="text-brand-blue">engagement works</span>
            </>
          }
        />
        <StepList
          steps={[
            {
              title: "Discovery",
              text: "We review the app, your analytics and recent crash reports, and agree the device list.",
            },
            {
              title: "Test plan",
              text: "Scope, devices, test types and release criteria, signed off by you.",
            },
            {
              title: "Testing on each build",
              text: "Functional, compatibility and exploratory testing on real devices, with defects logged in your tracker with device, OS version, steps and video.",
            },
            {
              title: "Automation",
              text: "Stable core journeys are automated in Appium or XCUITest and run in your CI pipeline.",
            },
            {
              title: "Release readiness",
              text: "The store-release checklist above, and a go/no-go position.",
            },
          ]}
        />
      </div>
    </section>
  );
}

/* Section F — Mobile testing results (#mobile-results) */
export function MobileResults() {
  return (
    <section
      id="mobile-results"
      aria-labelledby="mobile-results-heading"
      className="py-16 px-8 md:px-12 lg:px-24 bg-gray-50 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          id="mobile-results-heading"
          title={
            <>
              Mobile testing <span className="text-brand-blue">results</span>
            </>
          }
        />
        <CaseStudyCards
          items={[
            {
              client: "Kanishka Software",
              focus: "A mobile app on a strict deadline",
              text: "Testriq applied a structured QA process from requirement analysis to execution across Kanishka's devices and platforms. The app was delivered on time, and the client rated the engagement 5 out of 5.",
              href: "/kanishka-mobile-app",
            },
            {
              client: "Luep",
              focus: "One product across web, Android and iOS",
              text: "Testriq built automated functional and regression suites with Appium, XCUITest and Selenium, giving Luep consistent behaviour across all three platforms and faster releases.",
              href: "/luep-case-study",
            },
            {
              client: "Milton Smart Bottle",
              focus: "App plus connected device",
              text: "Testriq tested the smart bottle's companion apps across a wide range of Android and iOS devices, covering connectivity, functionality and measurement accuracy.",
              href: "/milton-case-study",
            },
            {
              client: "Smart video doorbell",
              focus: "Apps, cloud and hardware together",
              text: "Testriq tested the mobile apps, APIs, cloud services and hardware integration together, including streaming stability, motion and doorbell alerts, and secure login and sync on Android and iOS.",
              href: "/smart-doorbell-case-study",
            },
          ]}
        />
        <div className="mt-10">
          <ClientQuote {...testimonials.kanishka} />
        </div>
      </div>
    </section>
  );
}

/* Under Section H — no price published yet */
export function MobileEstimateNote() {
  return (
    <EstimateNote>
      Send us your app and your top devices and we will send a fixed estimate.
    </EstimateNote>
  );
}
