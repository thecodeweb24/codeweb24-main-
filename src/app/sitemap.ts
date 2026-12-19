import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/data/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const home = absoluteUrl("/");
  const projects = absoluteUrl("/projects");
  const insights = absoluteUrl("/insights");
  const planningGuide = absoluteUrl("/insights/business-website-planning");

  if (!home || !projects || !insights || !planningGuide) {
    throw new Error(
      "The sitemap requires NEXT_PUBLIC_SITE_URL or Netlify's production URL environment variable.",
    );
  }

  return [
    { url: home },
    { url: projects },
    { url: insights },
    { url: planningGuide },
  ];
}
