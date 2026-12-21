import { existsSync } from "node:fs";
import { join } from "node:path";

import { afterEach, describe, expect, it, vi } from "vitest";

import { hasBlogPosts, sitemapToXml } from "../sitemap-xml";

const { buildSitemap } = vi.hoisted(() => ({ buildSitemap: vi.fn() }));
vi.mock("../build-sitemap", () => ({ default: buildSitemap }));

import { GET, revalidate } from "../../../app/sitemap.xml/route";

const home = { url: "https://www.testriq.com", priority: 1 };
const post = {
    url: "https://www.testriq.com/blog/post/a",
    lastModified: new Date("2026-12-21T00:00:00Z"),
    changeFrequency: "weekly" as const,
    priority: 0.7,
    images: ["https://cdn.sanity.io/a.webp?w=1200&amp;q=90"],
};

afterEach(() => vi.unstubAllEnvs());

describe("sitemapToXml", () => {
    it("writes every field, with images before lastmod", () => {
        expect(sitemapToXml([post])).toContain(
            [
                "<url>",
                "<loc>https://www.testriq.com/blog/post/a</loc>",
                "<image:image>",
                "<image:loc>https://cdn.sanity.io/a.webp?w=1200&amp;q=90</image:loc>",
                "</image:image>",
                "<lastmod>2026-12-21T00:00:00.000Z</lastmod>",
                "<changefreq>weekly</changefreq>",
                "<priority>0.7</priority>",
                "</url>",
            ].join("\n"),
        );
    });

    it("leaves out fields an entry does not have", () => {
        expect(sitemapToXml([{ url: home.url }])).toContain("<url>\n<loc>https://www.testriq.com</loc>\n</url>");
    });
});

describe("GET /sitemap.xml", () => {
    it("is a revalidating route handler, not a sitemap.ts metadata file", () => {
        expect(revalidate).toBe(3600);
        expect(existsSync(join(process.cwd(), "src/app/sitemap.ts"))).toBe(false);
    });

    it("serves XML when posts are present", async () => {
        buildSitemap.mockResolvedValue([home, post]);
        const res = await GET();
        expect(res.headers.get("content-type")).toBe("application/xml");
        expect(await res.text()).toContain(post.url);
    });

    it("refuses to replace a good sitemap with one that lost its posts", async () => {
        buildSitemap.mockResolvedValue([home]);
        expect(hasBlogPosts([home])).toBe(false);
        await expect(GET()).rejects.toThrow("no blog posts");
    });

    it("still succeeds during a build without posts", async () => {
        vi.stubEnv("NEXT_PHASE", "phase-production-build");
        buildSitemap.mockResolvedValue([home]);
        expect((await GET()).status).toBe(200);
    });
});
