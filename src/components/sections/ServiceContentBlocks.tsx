// Server Components. Small building blocks for the service pages rewritten
// from the SEO page-content briefs (Batch 2 onward): a section heading, a
// tick list, an "area / what we check / learn more" table, a numbered process
// and case-study cards. Plain markup, no client JavaScript, so the copy is in
// the initial HTML.
import Link from "next/link";
import React from "react";
import { FaArrowRight, FaCheckCircle } from "react-icons/fa";

export const linkClass = "text-brand-blue font-semibold underline hover:text-blue-800";

export function SectionHeading({
  id,
  title,
  intro,
}: {
  id?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
}) {
  return (
    <div className="text-center mb-10">
      <h2 id={id} className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
        {title}
      </h2>
      {intro && (
        <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">{intro}</p>
      )}
    </div>
  );
}

export function CheckList({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 text-gray-700 leading-relaxed">
          <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export interface AreaRow {
  area: string;
  check: string;
  /** Optional "Learn more" link to the matching service page. */
  href?: string;
  linkLabel?: string;
}

/** Two- or three-column table: area, what we check, and (if any row has one) a link. */
export function AreaTable({ rows, areaLabel = "Area" }: { rows: AreaRow[]; areaLabel?: string }) {
  const hasLinks = rows.some((r) => r.href);
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            <th scope="col" className="px-6 py-4 text-sm font-bold text-gray-900">{areaLabel}</th>
            <th scope="col" className="px-6 py-4 text-sm font-bold text-gray-900">What we check</th>
            {hasLinks && (
              <th scope="col" className="px-6 py-4 text-sm font-bold text-gray-900">Learn more</th>
            )}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {rows.map((r) => (
            <tr key={r.area} className="align-top">
              <td className="px-6 py-4 text-sm font-semibold text-gray-900">{r.area}</td>
              <td className="px-6 py-4 text-sm text-gray-700">{r.check}</td>
              {hasLinks && (
                <td className="px-6 py-4 text-sm">
                  {r.href ? (
                    <Link href={r.href} className={linkClass}>
                      {r.linkLabel ?? r.area}
                    </Link>
                  ) : (
                    <span className="text-gray-400">—</span>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Numbered process: one card per step, rendered once (no duplicated activities). */
export function StepList({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="space-y-4">
      {steps.map((s, i) => (
        <li
          key={s.title}
          className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-6"
        >
          <span className="bg-brand-blue text-white w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0">
            {i + 1}
          </span>
          <span className="text-gray-700 leading-relaxed">
            <strong className="text-gray-900">{s.title}.</strong> {s.text}
          </span>
        </li>
      ))}
    </ol>
  );
}

export interface CaseStudyCard {
  client: string;
  focus: string;
  text: string;
  href: string;
}

export function CaseStudyCards({ items }: { items: CaseStudyCard[] }) {
  const cols = items.length >= 4 ? "md:grid-cols-2" : "lg:grid-cols-3";
  return (
    <div className={`grid gap-6 ${cols}`}>
      {items.map((c) => (
        <article
          key={c.client}
          className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm"
        >
          <h3 className="text-2xl font-bold text-gray-900">{c.client}</h3>
          <p className="text-brand-blue font-medium mb-4">{c.focus}</p>
          <p className="text-gray-700 leading-relaxed flex-grow">{c.text}</p>
          <Link
            href={c.href}
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue hover:underline"
          >
            Read the {c.client} case study
            <FaArrowRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        </article>
      ))}
    </div>
  );
}

/** A named client quote. Only for quotes already published on the site. */
export function ClientQuote({ quote, name, role }: { quote: string; name: string; role: string }) {
  return (
    <figure className="mx-auto max-w-3xl rounded-2xl border-l-4 border-brand-blue bg-white p-6 md:p-8 shadow-sm">
      <blockquote className="text-lg italic text-gray-800 leading-relaxed">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <figcaption className="mt-4 text-sm text-gray-600">
        <span className="font-semibold text-gray-900">{name}</span>, {role}
      </figcaption>
    </figure>
  );
}

/** The one-line estimate note shown under the shared engagement-models block. */
export function EstimateNote({ children }: { children: React.ReactNode }) {
  return (
    <section className="bg-white px-8 pb-12 md:px-12 lg:px-24">
      <p className="mx-auto max-w-3xl text-center text-gray-700">{children}</p>
    </section>
  );
}
