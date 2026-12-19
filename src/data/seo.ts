const vercelHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const vercelSiteUrl = vercelHost
  ? vercelHost.startsWith("http")
    ? vercelHost
    : `https://${vercelHost}`
  : undefined;
const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || vercelSiteUrl;

export const siteOrigin = configuredSiteUrl
  ? new URL(configuredSiteUrl).origin
  : process.env.NODE_ENV === "development"
    ? "http://localhost:3000"
    : undefined;

export const metadataBase = siteOrigin ? new URL(siteOrigin) : undefined;

export function absoluteUrl(path: string): string | undefined {
  return siteOrigin ? new URL(path, siteOrigin).toString() : undefined;
}

export const isPreviewDeployment =
  ["deploy-preview", "branch-deploy"].includes(process.env.CONTEXT ?? "") ||
  process.env.VERCEL_ENV === "preview";
