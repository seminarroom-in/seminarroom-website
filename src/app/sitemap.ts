import type { MetadataRoute } from "next";
import { site } from "@/content/site";

const routes = [
  "/",
  "/about",
  "/programs",
  "/programs/industry-inspiration",
  "/programs/corporate-readiness",
  "/programs/ai-training-for-placements",
  "/for-institutions",
  "/for-students",
  "/for-experts",
  "/careers",
  "/partners",
  "/success-stories",
  "/contact",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map((path) => ({
    url: `${site.url}${path === "/" ? "" : path}`,
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
