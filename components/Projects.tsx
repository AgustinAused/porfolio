import { labels, projects } from "@/content/es-AR";
import Arrow from "./Arrow";

export default function Projects() {
  return (
    <section id="projects" className="chapter" aria-labelledby="projects-heading">
      <h2 id="projects-heading">{labels.projects}</h2>
      <ul>
        {projects.map((project) => (
          <li key={project.url}>
            <a className="project" href={project.url}>
              <span className="project-name">{project.name}</span>
              <span className="project-summary">{project.description}</span>
              <span className="sr-only">{project.destination}</span>
              <Arrow />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
