import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import ProjectImage from "@/components/ProjectImage";
import { getProjects } from "@/data/projects";
import { absoluteUrl, siteOrigin } from "@/data/seo";

type ProjectPageProps = {
  params: Promise<{ id: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = (await getProjects()).find((item) => item.id === id);

  if (!project) {
    return {
      title: "Project Not Found",
      robots: { index: false, follow: false },
    };
  }

  const url = absoluteUrl(`/projects/${encodeURIComponent(project.id)}`);
  return {
    title: `${project.title} — Project`,
    description: project.summary,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      type: "article",
      title: `${project.title} | CODEWEB24`,
      description: project.summary,
      url,
      images: project.coverImageUrl
        ? [{ url: project.coverImageUrl, alt: `${project.title} project preview` }]
        : undefined,
    },
  };
}

function formatProjectDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return undefined;

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export default async function ProjectCaseStudy({ params }: ProjectPageProps) {
  const { id } = await params;
  const allProjects = await getProjects();
  const project = allProjects.find((item) => item.id === id);

  if (!project) notFound();

  const projectUrl = absoluteUrl(`/projects/${encodeURIComponent(project.id)}`);
  const relatedProjects = allProjects
    .filter((item) => item.id !== project.id)
    .slice(0, 3);
  const projectDate = formatProjectDate(project.publishedAt);
  const galleryImages = [
    project.coverImageUrl,
    project.logoUrl,
  ].filter((src, index, sources): src is string =>
    Boolean(src) && sources.indexOf(src) === index,
  );
  const breadcrumbSchema =
    siteOrigin && projectUrl
      ? {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${siteOrigin}/` },
            { "@type": "ListItem", position: 2, name: "Projects", item: `${siteOrigin}/projects` },
            { "@type": "ListItem", position: 3, name: project.title, item: projectUrl },
          ],
        }
      : null;

  return (
    <main className="site-shell min-h-screen">
      <Header />

      <article className="project-case-study px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="project-breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/projects">Projects</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{project.title}</span>
          </nav>

          {breadcrumbSchema && (
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
          )}

          <header className="project-case-heading">
            <div className="project-case-copy">
              <span className="project-category">{project.categoryLabel}</span>
              <h1 className="project-case-title">{project.title}</h1>
              <p className="project-case-summary">{project.summary}</p>
              <div className="project-case-actions">
                {project.websiteUrl && (
                  <a
                    href={project.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="portfolio-all-link"
                  >
                    <span>Visit live project</span>
                    <span className="portfolio-all-arrow" aria-hidden="true">↗</span>
                  </a>
                )}
                <Link href="/projects" className="project-back-link">
                  Back to all projects
                </Link>
              </div>
            </div>

            <div
              className="project-case-hero"
              style={{ backgroundColor: `${project.accent}14` }}
            >
              <ProjectImage
                src={project.coverImageUrl}
                fallbackSrc={project.logoUrl}
                alt={`${project.title} project preview`}
                projectTitle={project.title}
                category={project.categoryLabel}
                fallbackIsLogo
                priority
              />
            </div>
          </header>

          <div className="project-case-details">
            <section className="project-overview">
              <span className="project-section-kicker">Project overview</span>
              <h2 className="project-section-title">A closer look at the work.</h2>
              <p className="project-overview-copy">{project.description}</p>
            </section>

            <aside className="project-facts" aria-label="Project information">
              {project.clientCompany && (
                <div className="project-fact">
                  <span>Client</span>
                  <strong>{project.clientCompany}</strong>
                </div>
              )}
              {project.industry && (
                <div className="project-fact">
                  <span>Industry</span>
                  <strong>{project.industry}</strong>
                </div>
              )}
              <div className="project-fact">
                <span>Project type</span>
                <strong>{project.categoryLabel}</strong>
              </div>
              {projectDate && (
                <div className="project-fact">
                  <span>Published</span>
                  <time dateTime={project.publishedAt}>{projectDate}</time>
                </div>
              )}
              {project.technologies.length > 0 && (
                <div className="project-fact">
                  <span>Technologies</span>
                  <ul className="project-tags">
                    {project.technologies.map((technology) => (
                      <li className="project-tag" key={technology}>{technology}</li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>

          {(project.businessChallenge || project.solution || project.servicesProvided.length > 0) && (
            <section className="project-delivery-details">
              {project.businessChallenge && (
                <div className="project-delivery-block">
                  <span className="project-section-kicker">The brief</span>
                  <h2 className="project-section-title">Business challenge</h2>
                  <p className="project-overview-copy">{project.businessChallenge}</p>
                </div>
              )}
              {project.solution && (
                <div className="project-delivery-block">
                  <span className="project-section-kicker">The work</span>
                  <h2 className="project-section-title">Our solution</h2>
                  <p className="project-overview-copy">{project.solution}</p>
                </div>
              )}
              {project.servicesProvided.length > 0 && (
                <div className="project-delivery-block">
                  <span className="project-section-kicker">Scope</span>
                  <h2 className="project-section-title">Services provided</h2>
                  <ul className="project-delivery-list">
                    {project.servicesProvided.map((service) => <li key={service}>{service}</li>)}
                  </ul>
                </div>
              )}
            </section>
          )}

          {galleryImages.length > 1 && (
            <section className="project-gallery" aria-labelledby="project-gallery-title">
              <div className="project-gallery-heading">
                <span className="project-section-kicker">Project imagery</span>
                <h2 id="project-gallery-title" className="project-section-title">
                  From preview to identity.
                </h2>
              </div>
              <div className="project-gallery-grid">
                {galleryImages.map((src, index) => (
                  <figure
                    className={`project-gallery-item${index === 1 ? " is-brand" : ""}`}
                    key={src}
                  >
                    <ProjectImage
                      src={src}
                      alt={index === 1 ? `${project.title} brand identity` : `${project.title} website preview`}
                      projectTitle={project.title}
                      category={project.categoryLabel}
                      srcIsLogo={index === 1}
                    />
                    <figcaption>{index === 1 ? "Brand identity" : "Website preview"}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          {relatedProjects.length > 0 && (
            <section className="project-related" aria-labelledby="related-projects-title">
              <div className="project-gallery-heading">
                <span className="project-section-kicker">More from the studio</span>
                <h2 id="related-projects-title" className="project-section-title">
                  Related projects.
                </h2>
              </div>
              <div className="projects-page-grid">
                {relatedProjects.map((related) => (
                  <ProjectCard key={related.id} project={related} headingLevel={3} />
                ))}
              </div>
            </section>
          )}
        </div>
      </article>

      <Footer />
    </main>
  );
}
