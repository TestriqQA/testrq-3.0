import type { MetadataRoute } from "next";

/**
 * Serialise sitemap entries to XML, in the same shape Next.js produced when
 * the sitemap was a `sitemap.ts` metadata file. Values are written as given:
 * build-sitemap.ts already encodes slugs and escapes ampersands in image URLs.
 */
export function sitemapToXml(entries: MetadataRoute.Sitemap): string {
    const lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ];
    for (const { url, images, lastModified, changeFrequency, priority } of entries) {
        lines.push("<url>", `<loc>${url}</loc>`);
        for (const image of images ?? []) {
            lines.push("<image:image>", `<image:loc>${image}</image:loc>`, "</image:image>");
        }
        if (lastModified) {
            lines.push(`<lastmod>${lastModified instanceof Date ? lastModified.toISOString() : lastModified}</lastmod>`);
        }
        if (changeFrequency) lines.push(`<changefreq>${changeFrequency}</changefreq>`);
        if (typeof priority === "number") lines.push(`<priority>${priority}</priority>`);
        lines.push("</url>");
    }
    lines.push("</urlset>", "");
    return lines.join("\n");
}

/**
 * Whether the entries include blog posts. buildSitemap() swallows Sanity
 * errors, so a failed fetch looks like a short but valid sitemap; this is how
 * the route tells the two apart.
 */
export function hasBlogPosts(entries: MetadataRoute.Sitemap): boolean {
    return entries.some((entry) => entry.url.includes("/blog/post/"));
}
