import Image from "next/image";
import projects from "@/data/projects.json";

type Project = {
  slug: string;
  title: string;
  description: string;
  image: string;
  tags?: string[];
};

export default function Projects() {
  return (
    <section className="projects" aria-labelledby="projects">
      <header>
        <h2 id="projects">Projecten</h2>
      </header>
      <ul>
        {(projects as Project[]).map((project) => (
          <li key={project.title}>
            <Image
              src={project.image}
              alt={project.title}
              width={1200}
              height={900}
              sizes="(min-width: 1024px) 58vw, 88vw"
            />
            <h3>{project.title}</h3>
            {project.description && (
              <p className="description">{project.description}</p>
            )}
            {project.tags && (
              <ul className="tags">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            )}
            {project.slug && (
              <footer>
                <a href={project.slug}>Bekijk project →</a>
              </footer>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
