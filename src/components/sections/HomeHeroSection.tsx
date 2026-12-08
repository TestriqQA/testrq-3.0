import React from "react";
import { FaArrowRight, FaHome, FaCheckCircle } from "react-icons/fa";
import ImageSlider from "../ImageSlider";
import ImageMarquee from "../ImageMarque";
import { FaCertificate } from "react-icons/fa6";
import Link from "next/link";
import { platform } from "@/app/(services)/qa-outsourcing-services/reviewsData";

// Same figures as the review strips elsewhere — one source of truth.
const clutch = platform("Clutch");

const Hero = () => {
  // pb-8 rather than the original pb-16: the client logo strip at the bottom
  // now closes the section visually, so it occupies the bare padding that used
  // to sit there rather than stacking on top of it.
  return (
    <section className="bg-white text-black pt-8 pb-8 px-8 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm font-medium text-gray-600 mb-6">
          <span className="flex items-center gap-2 text-[theme(color.brand.blue)]">
            <FaHome className="text-lg" />
            Home
          </span>
        </div>

        <div className="flex flex-col xl:flex-row items-center xl:items-start justify-between">
          {/* Left Section */}
          <div className="w-full md:w-full text-center md:content-center xl:text-left">
            <div className="flex flex-wrap justify-center xl:justify-start gap-2">
              <div className="inline-flex items-center bg-brand-blue px-5 py-2 rounded-full gap-2">
                <FaCertificate className="text-white" />
                <span className="text-white text-base md:text-sm">
                  ISTQB Certified
                </span>
              </div>
              {/* ISO 9001 / ISO 27001 badges replaced 8 Dec 2026: Testriq holds
                  neither certificate (Aakash Yadav, point 1). Plain check icon,
                  not a certificate icon, so the chips do not imply one. */}
              <div className="inline-flex items-center bg-brand-blue px-5 py-2 rounded-full gap-2">
                <FaCheckCircle className="text-white" />
                <span className="text-white text-base md:text-sm">
                  Quality-Focused QA
                </span>
              </div>
              <div className="inline-flex items-center bg-brand-blue px-5 py-2 rounded-full gap-2">
                <FaCheckCircle className="text-white" />
                <span className="text-white text-base md:text-sm">
                  Structured Security
                </span>
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-gray-900 leading-tight mb-4 mt-3">
              Global{" "}
              <span className="text-[theme(color.brand.blue)]">
                Software Testing
              </span>{" "}
              Services & QA Solutions
            </h1>

            {/* Intro and buttons from the Batch 2 page-content brief (Dec 2026).
                The services are now linked from the "What we test" section
                (#services) directly under the hero. */}
            <p className="text-gray-700 text-base md:text-lg mb-6">
              Testriq is a pure-play software testing company. Since 2010 we have tested web, mobile, API and AI products for teams in the US, UK, UAE, India and beyond — as a dedicated QA team, a managed QA function, or extra hands for one release. Our ISTQB-certified engineers work inside your sprints, your tracker and your CI pipeline.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row justify-center items-center xl:justify-start gap-4 mb-8">
              <Link
                href="/contact-us"
                className="flex items-center justify-center gap-2 py-3 px-5 border bg-[theme(color.brand.blue)] text-white font-semibold text-base rounded-md hover:scale-105 w-full sm:w-auto"
              >
                Get a QA proposal
                <FaArrowRight className="w-4 h-5" aria-hidden="true" />
              </Link>
              <Link
                href="#services"
                className="flex items-center justify-center gap-2 py-3 px-5 border-2 border-[theme(color.brand.blue)] text-[theme(color.brand.blue)] font-semibold text-base rounded-md hover:bg-sky-50 w-full sm:w-auto"
              >
                See our services
              </Link>
              {/* <button className="flex items-center gap-2 py-3 px-5 border border-[theme(color.brand.blue)] text-[theme(color.brand.blue)] font-semibold text-base md:text-lg rounded-md hover:cursor-pointer w-full sm:w-auto">
                <FaPlay className="w-4 h-4" />
                Watch Demo
              </button> */}
            </div>

            {/* Stats. Batch 2 brief (Dec 2026): "100% Client Satisfaction" was
                removed — public reviews range from 4.3 to 5.0, so it was
                contradicted by Testriq's own profiles — and replaced by the
                Clutch rating, linked to the profile it can be checked against.
                "500K", "180" and "24/7" stay as they are until the owner
                confirms or withdraws them. */}
            <div className="flex flex-wrap justify-center md:justify-center xl:justify-start gap-6 lg:mx-0">
              {[
                ["15+", "Years of Experience"],
                ["500K", "Test Cases Executed"],
                ["180", "Certified Experts"],
              ].map(([value, label], i) => (
                <div key={i} className="text-center">
                  <p className="text-[theme(color.brand.blue)] font-bold text-2xl md:text-3xl">
                    {value}
                  </p>
                  <p className="text-gray-700 text-base ">{label}</p>
                </div>
              ))}
              <Link
                href={clutch.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center hover:underline"
              >
                <p className="text-[theme(color.brand.blue)] font-bold text-2xl md:text-3xl">
                  {clutch.rating}
                </p>
                <p className="text-gray-700 text-base">
                  on Clutch ({clutch.count} {clutch.countLabel})
                </p>
              </Link>
              <div className="text-center">
                <p className="text-[theme(color.brand.blue)] font-bold text-2xl md:text-3xl">24/7</p>
                <p className="text-gray-700 text-base ">Availability</p>
              </div>
            </div>
          </div>

          {/* Right Section */}
          {/* <div className="flex flex-col justify-center text-center mt-20 md:mt-24 xl:mt-20 xl:w-1/2 lg:[my-10] md:my-10">
            <ImageSlider />
          </div> */}
        </div>

        {/* Client logo marquee, moved up from the standalone
            HomeTrustedCompanies section so the hero's empty bottom carries
            social proof above the fold.

            Only the home page usage moved: HomeTrustedCompanies is still
            rendered on /blog/categories, so the component itself stays. */}
        <div className="mt-6 border-t border-gray-100 pt-6">
          <p className="text-center text-sm font-semibold uppercase tracking-wider text-gray-500">
            Trusted by leading companies worldwide
          </p>
          <ImageMarquee />
        </div>
      </div>
    </section>
  );
};

export default Hero;
