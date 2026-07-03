import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="project-item">
      <div className="project-head">
        <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-title">
          {project.title}
        </a>
        {project.tags && project.tags.length > 0 && (
          <span className="project-tags">{project.tags.join(" · ")}</span>
        )}
      </div>
      <p className="project-desc">{project.description}</p>
    </div>
  );
}
