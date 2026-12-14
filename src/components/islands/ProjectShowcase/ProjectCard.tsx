import { ExternalLink } from "lucide-react";

import type { Project } from "@/types";
import ProjectMockup from "./ProjectMockup";

interface ProjectCardProps {
  project: Project;
  onOpen: () => void;
}

export default function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const visibleTech = project.techStack.slice(0, 3);
  const extraTech = project.techStack.length - visibleTech.length;

  return (
    <article className="flex w-full flex-col overflow-hidden rounded-xl border border-border bg-background text-foreground">
      <div className="p-3 pb-0">
        <ProjectMockup project={project} />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-[11px] uppercase tracking-[1.5px] text-silver-dim">
          {project.platform}
        </p>
        <h3 className="mt-1.5 font-display text-[28px] leading-[1.1] tracking-[-0.02em]">
          {project.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-silver">
          {project.briefDescription}
        </p>

        {project.keyFeatures[0] && (
          <p className="mt-2 font-mono text-[11px] text-silver-dim">
            <span className="mr-1.5 text-accent" aria-hidden="true">✦</span>
            {project.keyFeatures[0]}
          </p>
        )}

        <ul className="mt-3 flex flex-wrap gap-2">
          {visibleTech.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-border px-3 py-1 font-mono text-[11px] text-silver"
            >
              {tech}
            </li>
          ))}
          {extraTech > 0 && (
            <li className="rounded-full border border-border px-3 py-1 font-mono text-[11px] text-silver-dim">
              +{extraTech}
            </li>
          )}
        </ul>

        <div className="mt-5 flex items-center gap-3">
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex min-h-10 items-center rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90"
          >
            Lihat detail
          </button>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Source ${project.title}`}
            className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-border text-silver transition-colors hover:text-foreground"
          >
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
