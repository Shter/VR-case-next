import { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date("2026-12-08T00:00:00Z");

    return [
        { url: site.url, lastModified, changeFrequency: "weekly", priority: 1 },
        { url: `${site.url}/alquiler`, lastModified, changeFrequency: "weekly", priority: 0.9 },
        { url: `${site.url}/vr-buenos-aires`, lastModified, changeFrequency: "weekly", priority: 0.9 },
        { url: `${site.url}/juegos`, lastModified, changeFrequency: "weekly", priority: 0.9 },
        { url: `${site.url}/faq`, lastModified, changeFrequency: "weekly", priority: 0.9 }
    ];
}
