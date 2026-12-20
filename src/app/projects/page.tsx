import Link from "next/link";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import { getProjects } from "@/data/projects";
import { absoluteUrl } from "@/data/seo";

const projectsUrl = absoluteUrl("/projects");
const projectsLogoUrl = absoluteUrl("/codeweb24-logo.png");
const projectsDescription =
  "Explore selected website, e-commerce, and web application projects created by CODEWEB24.";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Website Development Projects & Portfolio",
  description: projectsDescription,
  alternates: projectsUrl ? { canonical: projectsUrl } : undefined,
  openGraph: {
    type: "website",
    title: "Website Development Projects & Portfolio | CODEWEB24",
    description: projectsDescription,
    url: projectsUrl,
    images: projectsLogoUrl
      ? [{ url: projectsLogoUrl, alt: "CODEWEB24 logo" }]
      : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Development Projects & Portfolio | CODEWEB24",
    description: projectsDescription,
    images: projectsLogoUrl ? [projectsLogoUrl] : undefined,
  },
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <main className="site-shell min-h-screen">
      <Header />

      <section className="px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="portfolio-intro projects-intro">
            <div className="max-w-3xl">
              <span className="section-label">Portfolio</span>
              <h1 className="portfolio-heading mt-6">
                Work with purpose.
                <br className="hidden sm:block" /> Built with care.
              </h1>
              <p className="portfolio-lede">
                Explore websites and digital projects published by CODEWEB24.
                Each project page shares the information available from its
                project record.
              </p>
            </div>
            <Link href="/" className="portfolio-all-link">
              <span>Back to home</span>
              <span className="portfolio-all-arrow" aria-hidden="true">↗</span>
            </Link>
          </div>

          {projects.length === 0 ? (
            <div className="panel-surface rounded-[1.5rem] p-8 text-center">
              <h2 className="text-2xl font-semibold text-[var(--text)]">
                Project updates coming soon.
              </h2>
              <p className="mt-3 leading-7 text-[var(--muted)]">
                Published projects will appear here once they are added to the
                project portal.
              </p>
              <a
                href="https://codeweb24-project-portal.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-all-link mx-auto mt-6"
              >
                <span>Open project portal</span>
                <span className="portfolio-all-arrow" aria-hidden="true">↗</span>
              </a>
            </div>
          ) : (
            <div className="projects-page-grid">
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  featured={index === 0}
                  priority={index < 3}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
