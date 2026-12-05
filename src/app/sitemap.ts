import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://spudblocks.com";
  const routes = [
    "",
    "/about",
    "/capabilities",
    "/architecture",
    "/process",
    "/capabilities/ai-automation",
    "/capabilities/software-engineering",
    "/capabilities/cybersecurity",
    "/industries",
    "/work",
    "/insights",
    "/careers",
    "/contact",
    "/privacy-policy",
  ];
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-12-04"),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
