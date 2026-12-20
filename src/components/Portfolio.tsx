import Link from "next/link";
import { getLatestProjects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

export default async function Portfolio() {
  const latestProjects = await getLatestProjects();

  return (
    <section
      id="projects"
      className="px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="portfolio-intro">
          <div className="max-w-3xl">
            <span className="section-label">Selected work</span>
            <h2 className="portfolio-heading mt-6">
              Thoughtful digital work,
              <br className="hidden sm:block" /> made to move businesses forward.
            </h2>
            <p className="portfolio-lede">
              A selection of websites and digital experiences created with
              clarity, care, and a focus on the people who use them.
            </p>
          </div>
        </div>

        {latestProjects.length === 0 ? (
          <div className="panel-surface rounded-[1.5rem] p-8 text-center">
            <h3 className="text-2xl font-semibold text-[var(--text)]">
              Project updates coming soon.
            </h3>
            <p className="mt-3 text-[var(--muted)]">
              Published projects will appear here.
            </p>
          </div>
        ) : (
          <div className="project-carousel">
            {latestProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                headingLevel={3}
                featured={index === 0}
                priority={index === 0}
              />
            ))}
            <Link href="/projects" className="project-carousel-end">
              <span className="project-carousel-end-kicker">
                Continue exploring
              </span>
              <span className="project-carousel-end-title">View all projects</span>
              <span className="portfolio-all-arrow" aria-hidden="true">↗</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
