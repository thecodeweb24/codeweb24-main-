export type Project = {
  id: string;
  title: string;
  category: string;
  categoryLabel: string;
  summary: string;
  description: string;
  accent: string;
  featured: boolean;
  publishedAt: string;
  clientCompany?: string;
  industry?: string;
  businessChallenge?: string;
  solution?: string;
  servicesProvided: string[];
  technologies: string[];
  websiteUrl?: string;
  logoUrl?: string;
  coverImageUrl?: string;
};

type ProjectApiRecord = {
  id?: unknown;
  projectTitle?: unknown;
  clientCompany?: unknown;
  industry?: unknown;
  businessChallenge?: unknown;
  solution?: unknown;
  servicesProvided?: unknown;
  fullDescription?: unknown;
  shortDescription?: unknown;
  category?: unknown;
  createdAt?: unknown;
  websiteUrl?: unknown;
  liveDemoUrl?: unknown;
  companyLogo?: unknown;
  projectCoverImage?: unknown;
  technologies?: unknown;
};

const PORTAL_URL = "https://codeweb24-project-portal.vercel.app/api/projects";
const ACCENT_COLORS = ["#5f7cff", "#ffb580", "#65d6a4", "#77b2ff", "#d5a5ff", "#ff9bb0"];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isProjectApiRecord(value: unknown): value is ProjectApiRecord {
  return isRecord(value);
}

function readString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function cleanProjectCopy(
  value: string | undefined,
  knownNames: Array<string | undefined>,
): string | undefined {
  if (!value) return undefined;

  const scrapeMarkers = [
    /You need to enable JavaScript to run this app\.?[\s\S]*$/i,
    /SearchAccountWishlist[\s\S]*$/i,
    /Home(?:Services|Brands|WorkProcess)[\s\S]*$/i,
    /Testimonials\s+Trusted by[\s\S]*$/i,
    ...knownNames
      .filter((name): name is string => Boolean(name))
      .map((name) => new RegExp(`\\s*${escapeRegExp(name)}\\s*(?:Home|Services|Projects|WorkProcess)[\\s\\S]*$`, "i")),
  ];
  let cleaned = value;

  for (const marker of scrapeMarkers) {
    cleaned = cleaned.replace(marker, "");
  }

  cleaned = cleaned
    .replace(/\s+/g, " ")
    .replace(/[\s,;:.!?⌕]+$/u, "")
    .replace(/,\s*(?:and|or)\s*$/i, "")
    .replace(/\s+(?:and|or)\s*$/i, "")
    .trim();

  for (const name of knownNames) {
    if (name) {
      cleaned = cleaned.replace(
        new RegExp(`([.!?])\\s*${escapeRegExp(name)}\\s*$`, "i"),
        "$1",
      );
    }
  }

  return cleaned || undefined;
}

function readTechnologies(value: unknown): string[] {
  const entries = Array.isArray(value)
    ? value
    : typeof value === "string"
      ? value.split(/[,;|]/)
      : [];

  return entries
    .map(readString)
    .filter((technology): technology is string => Boolean(technology));
}

function normalizeProject(rawProject: ProjectApiRecord, index: number): Project {
  const clientCompany = readString(rawProject.clientCompany);
  const title = readString(rawProject.projectTitle) || clientCompany || "Untitled project";
  const description =
    cleanProjectCopy(readString(rawProject.fullDescription), [title, clientCompany]) ||
    cleanProjectCopy(readString(rawProject.shortDescription), [title, clientCompany]) ||
    "Project details have not been provided.";
  const summary =
    cleanProjectCopy(readString(rawProject.shortDescription), [title, clientCompany]) ||
    description;
  const category = readString(rawProject.category) || "Project";
  const categoryLabel =
    category.toLowerCase() === "localbusiness"
      ? "Local business"
      : category.length <= 30
        ? category
        : "Digital project";
  const publishedAt = readString(rawProject.createdAt) || new Date(0).toISOString();

  return {
    id: readString(rawProject.id) || `${title}-${index}`,
    title,
    category,
    categoryLabel,
    summary,
    description,
    accent: ACCENT_COLORS[index % ACCENT_COLORS.length],
    featured: index === 0,
    publishedAt,
    clientCompany,
    industry: readString(rawProject.industry),
    businessChallenge: readString(rawProject.businessChallenge),
    solution: readString(rawProject.solution),
    servicesProvided: readTechnologies(rawProject.servicesProvided),
    technologies: readTechnologies(rawProject.technologies),
    websiteUrl: readString(rawProject.websiteUrl) || readString(rawProject.liveDemoUrl),
    logoUrl: readString(rawProject.companyLogo),
    coverImageUrl: readString(rawProject.projectCoverImage),
  };
}

export async function getProjects(): Promise<Project[]> {
  try {
    const response = await fetch(PORTAL_URL, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch projects: ${response.status}`);
    }

    const payload: unknown = await response.json();
    const list =
      isRecord(payload) && Array.isArray(payload.projects)
        ? payload.projects.filter(isProjectApiRecord)
        : [];

    return [...list]
      .map((project, index) => normalizeProject(project, index))
      .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  } catch (error) {
    console.error("Unable to load projects from portal.", error);
    return [];
  }
}

export async function getProjectById(id: string): Promise<Project | undefined> {
  const projects = await getProjects();
  return projects.find((project) => project.id === id);
}

export async function getLatestProjects(limit = 3): Promise<Project[]> {
  const projects = await getProjects();
  return projects.slice(0, limit);
}
