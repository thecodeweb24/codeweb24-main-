import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/data/seo";
import { getProjects } from "@/data/projects";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const home = absoluteUrl("/");
  const projects = absoluteUrl("/projects");
  const insights = absoluteUrl("/insights");
  const planningGuide = absoluteUrl("/insights/business-website-planning");
  const servicesUrl = absoluteUrl("/services");
  const aboutUrl = absoluteUrl("/about");
  const privacyUrl = absoluteUrl("/privacy");
  const termsUrl = absoluteUrl("/terms");
  const serviceUrls = [
    "website-development",
    "e-commerce-development",
    "custom-web-applications",
    "business-automation",
    "ui-ux-branding",
    "hosting-maintenance",
    "industry-solutions",
  ].map((slug) => absoluteUrl(`/services/${slug}`));
  const projectUrls = (await getProjects()).map((project) =>
    absoluteUrl(`/projects/${encodeURIComponent(project.id)}`),
  );

  if (!home || !projects || !insights || !planningGuide || !servicesUrl || !aboutUrl || !privacyUrl || !termsUrl || serviceUrls.some((url) => !url)) {
    throw new Error(
      "The sitemap requires NEXT_PUBLIC_SITE_URL or a Netlify/Vercel deployment URL.",
    );
  }

  return [
    { url: home },
    { url: projects },
    { url: insights },
    { url: planningGuide },
    { url: servicesUrl },
    { url: aboutUrl },
    { url: privacyUrl },
    { url: termsUrl },
    ...serviceUrls.filter((url): url is string => Boolean(url)).map((url) => ({ url })),
    ...projectUrls.filter((url): url is string => Boolean(url)).map((url) => ({ url })),
  ];
}
