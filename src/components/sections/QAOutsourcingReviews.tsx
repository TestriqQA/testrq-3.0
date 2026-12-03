import Link from "next/link";
import { FaQuoteLeft } from "react-icons/fa";
import {
    qaOutsourcingReviews,
    type ClientReview,
} from "@/app/(services)/qa-outsourcing-services/reviewsData";
import ReviewPlatformsStrip, { Stars } from "./ReviewPlatformsStrip";

/**
 * Third-party client reviews for QA Outsourcing.
 *
 * Both the platform scores and the individual reviews come from src/app/
 * (services)/qa-outsourcing-services/reviewsData.ts.
 *
 * Nothing here is mirrored into JSON-LD. These reviews were collected by
 * Clutch, G2, GoodFirms and Google rather than by this site, so marking them
 * up as the page's own AggregateRating would breach Google's review-snippet
 * policy; the markup was removed on 2026-10-29 and page.tsx records why.
 * Showing the scores attributed and linked, as below, is the honest
 * alternative — and a fourth platform does not change that, since the test is
 * who collected the reviews, not how many sources agree.
 *
 * /automation-testing-services reuses this section with a hand-picked subset
 * of reviews and no platform row, because its hero already shows the row.
 */
interface QAOutsourcingReviewsProps {
    /** Reviews to show. Defaults to every transcribed review. */
    reviews?: ClientReview[];
    /** Show the per-platform score row under the heading. */
    showPlatforms?: boolean;
}

export default function QAOutsourcingReviews({
    reviews = qaOutsourcingReviews,
    showPlatforms = true,
}: QAOutsourcingReviewsProps = {}) {
    return (
        <section
            aria-labelledby="qa-reviews-heading"
            className="w-full bg-white py-16 px-8 md:px-12 lg:px-24"
        >
            <div className="mx-auto max-w-7xl">
                <div className="mb-12 text-center">
                    <h2
                        id="qa-reviews-heading"
                        className="text-3xl font-bold text-gray-900 sm:text-4xl"
                    >
                        What Our Clients Say
                    </h2>
                    {/* One figure per platform, each attributed and linked —
                        see ReviewPlatformsStrip. Deliberately not blended into
                        a single score. */}
                    {showPlatforms && <ReviewPlatformsStrip className="mt-8" />}
                </div>

                <div
                    className={`grid grid-cols-1 gap-6 md:grid-cols-2 ${
                        reviews.length > 2 ? "lg:grid-cols-3" : "mx-auto max-w-5xl"
                    }`}
                >
                    {reviews.map((review, i) => (
                        <article
                            key={i}
                            className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                        >
                            <div className="mb-4 flex items-center justify-between">
                                <Stars rating={review.rating} />
                                <span className="text-sm font-semibold text-gray-500">
                                    {review.rating.toFixed(1)}
                                </span>
                            </div>

                            <FaQuoteLeft aria-hidden="true" className="mb-3 h-5 w-5 text-blue-200" />
                            <p className="text-base font-semibold text-gray-900">
                                &ldquo;{review.quote}&rdquo;
                            </p>
                            <p className="mt-3 flex-grow text-sm leading-relaxed text-gray-600">
                                {review.body}
                            </p>

                            <div className="mt-6 border-t border-slate-100 pt-4">
                                <p className="text-sm font-semibold text-gray-900">
                                    {review.authorName}
                                </p>
                                <p className="text-xs text-gray-500">{review.authorTitle}</p>
                                <p className="mt-2 text-xs font-medium text-gray-400">
                                    {review.sourceUrl ? (
                                        <Link
                                            href={review.sourceUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="hover:text-blue-600"
                                        >
                                            Source: {review.source} &#8599;
                                        </Link>
                                    ) : (
                                        <>Source: {review.source}</>
                                    )}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
