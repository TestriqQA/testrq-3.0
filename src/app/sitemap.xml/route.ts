// A route handler rather than an app/sitemap.ts metadata file, on purpose.
// On Vercel, Next 16.2+ publishes metadata files as plain static assets and
// drops their `revalidate`, so the sitemap stayed frozen at the last deploy:
// renamed posts kept their old URL and new posts were missing until somebody
// deployed again. Route handlers keep hourly revalidation, and
// revalidatePath("/sitemap.xml") works on them too.
// Upstream bug: https://github.com/vercel/next.js/issues/99055
// Relative imports: Vitest has no "@/" alias, and this route is unit-tested.
import buildSitemap from "../../lib/seo/build-sitemap";
import { hasBlogPosts, sitemapToXml } from "../../lib/seo/sitemap-xml";

export const revalidate = 3600;

export async function GET() {
    const entries = await buildSitemap();

    // If Sanity is unreachable the posts come back empty. Throwing makes Next
    // keep serving the last good sitemap instead of replacing it with one that
    // drops every post. Not during a build, where there is no earlier copy and
    // an outage must not fail the deploy.
    if (!hasBlogPosts(entries) && process.env.NEXT_PHASE !== "phase-production-build") {
        throw new Error("Sitemap has no blog posts; keeping the previous version.");
    }

    return new Response(sitemapToXml(entries), {
        headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=0, must-revalidate",
        },
    });
}
