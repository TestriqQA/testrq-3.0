import Link from "next/link";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import { reviewPlatforms } from "@/app/(services)/qa-outsourcing-services/reviewsData";

/** Render a 0–5 rating as filled / half / empty stars. */
export function Stars({ rating, className = "" }: { rating: number; className?: string }) {
    return (
        <span className={`inline-flex items-center ${className}`} aria-hidden="true">
            {Array.from({ length: 5 }, (_, i) => {
                const position = i + 1;
                if (rating >= position) return <FaStar key={i} className="text-amber-400" />;
                if (rating >= position - 0.5) return <FaStarHalfAlt key={i} className="text-amber-400" />;
                return <FaRegStar key={i} className="text-amber-400" />;
            })}
        </span>
    );
}

interface ReviewPlatformsStripProps {
    /** "center" for a section heading, "start" for a left-aligned hero. */
    align?: "center" | "start";
    className?: string;
}

/**
 * One card per review platform, each attributed to the platform that published
 * the score and linked to the profile a visitor can check it against.
 *
 * Shared by /qa-outsourcing-services (review section) and
 * /automation-testing-services (hero trust strip), so the figures live in one
 * place: ../../app/(services)/qa-outsourcing-services/reviewsData.ts.
 *
 * Deliberately NOT blended into a single score, and NOT mirrored into JSON-LD —
 * see the notes in reviewsData.ts and the QA outsourcing page.tsx.
 */
export default function ReviewPlatformsStrip({
    align = "center",
    className = "",
}: ReviewPlatformsStripProps) {
    return (
        <div
            className={`flex flex-wrap items-stretch gap-4 ${
                align === "center" ? "justify-center" : "justify-start"
            } ${className}`}
        >
            {reviewPlatforms.map((platform) => (
                <Link
                    key={platform.name}
                    href={platform.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${platform.rating} out of 5 on ${platform.name}, from ${platform.count} ${platform.countLabel} — opens ${platform.name} in a new tab`}
                    className="flex min-w-[14rem] items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50 px-6 py-4 transition-colors hover:border-blue-300 hover:bg-blue-50"
                >
                    <span className="text-4xl font-bold text-gray-900 tabular-nums">
                        {platform.rating}
                    </span>
                    <span className="flex flex-col items-start text-left">
                        <span className="text-base font-semibold text-gray-900">
                            {platform.name}
                        </span>
                        <Stars rating={Number(platform.rating)} className="text-base" />
                        <span className="mt-1 text-sm text-gray-600">
                            {platform.count} {platform.countLabel}{" "}
                            <span aria-hidden="true">&#8599;</span>
                        </span>
                    </span>
                </Link>
            ))}
        </div>
    );
}
