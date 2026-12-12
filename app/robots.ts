import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const aiCrawlerUserAgents = [
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-SearchBot",
    "PerplexityBot",
    "Google-Extended"
];

const allowAiCrawlers = process.env.ALLOW_AI_CRAWLERS !== "false";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: "*",
                allow: "/"
            },
            ...aiCrawlerUserAgents.map((userAgent) => ({
                userAgent,
                ...(allowAiCrawlers ? { allow: "/" } : { disallow: "/" })
            }))
        ],
        sitemap: `${site.url}/sitemap.xml`
    };
}
