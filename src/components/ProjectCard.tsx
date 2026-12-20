import Link from "next/link";
import type { Project } from "@/data/projects";
import ProjectImage from "@/components/ProjectImage";

type ProjectCardProps = {
  project: Project;
  headingLevel?: 2 | 3;
  featured?: boolean;
  priority?: boolean;
};

function formatProjectDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export default function ProjectCard({
  project,
  headingLevel = 2,
  featured = false,
  priority = false,
}: ProjectCardProps) {
  const ProjectTitle = headingLevel === 3 ? "h3" : "h2";

  return (
    <article className={`project-card${featured ? " is-featured" : ""}`}>
      <Link
        href={`/projects/${encodeURIComponent(project.id)}`}
        className="project-card-main-link"
        aria-label={`View case study: ${project.title}`}
      >
        <div
          className="project-visual"
          style={{ backgroundColor: `${project.accent}14` }}
        >
          <ProjectImage
            src={project.logoUrl}
            fallbackSrc={project.coverImageUrl}
            alt={`${project.title} brand logo`}
            fallbackAlt={`${project.title} website preview`}
            projectTitle={project.title}
            category={project.categoryLabel}
            srcIsLogo
            priority={priority}
          />
        </div>

        <div className="project-card-content">
          <div className="project-meta">
            <span className="project-category">{project.categoryLabel}</span>
            <time className="project-date" dateTime={project.publishedAt}>
              {formatProjectDate(project.publishedAt)}
            </time>
          </div>

          {featured && (
            <span className="project-featured">Selected project</span>
          )}

          <div className="project-copy">
            <ProjectTitle className="project-title">{project.title}</ProjectTitle>
            <p className="project-summary">{project.summary}</p>
          </div>

          {project.technologies.length > 0 && (
            <ul className="project-tags" aria-label="Project technologies">
              {project.technologies.map((technology) => (
                <li className="project-tag" key={technology}>
                  {technology}
                </li>
              ))}
            </ul>
          )}

          <span className="project-link">
            View case study
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              className="h-4 w-4 project-link-arrow"
              aria-hidden="true"
            >
              <path
                d="M5 12h14M13 5l7 7-7 7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
      </Link>
    </article>
  );
}
