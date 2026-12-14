import { Globe, Monitor, Smartphone, Terminal } from "lucide-react";

import type { Project } from "@/types";

interface ProjectMockupProps {
  project: Project;
}

const PLATFORM_ICON = {
  mobile: Smartphone,
  web: Globe,
  desktop: Monitor,
  cli: Terminal,
} as const;

export default function ProjectMockup({ project }: ProjectMockupProps) {
  const Icon = PLATFORM_ICON[project.platform];
  const isCli = project.platform === "cli";
  const isMobile = project.platform === "mobile";

  return (
    <div
      className="flex h-32 flex-col overflow-hidden rounded-lg border border-on-dark/10 bg-surface-dark sm:h-40"
      role="group"
      aria-label={`Preview ${project.title}`}
    >
      <div
        aria-hidden="true"
        className="flex h-8 shrink-0 items-center gap-1.5 border-b border-on-dark/10 px-3"
      >
        <span className="h-2 w-2 rounded-full bg-on-dark/25" />
        <span className="h-2 w-2 rounded-full bg-on-dark/25" />
        <span className="h-2 w-2 rounded-full bg-on-dark/25" />
        {isMobile ? (
          <span className="mx-auto h-1.5 w-10 rounded-full bg-on-dark/20" />
        ) : (
          <span className="ml-2 truncate font-mono text-[10px] text-on-dark/50">
            {isCli ? `${project.id} — bash` : `${project.id}.app`}
          </span>
        )}
      </div>

      <div className="relative flex-1">
        {project.videoUrl ? (
          <video
            src={project.videoUrl}
            controls
            muted
            loop
            playsInline
            preload="none"
            className="h-full w-full object-cover"
            aria-label={`Demo ${project.title}`}
          />
        ) : project.previewImage ? (
          <img
            src={project.previewImage}
            alt={`Preview ${project.title}`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-on-dark/50">
            <Icon size={32} strokeWidth={1.5} aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[1.5px]">
              Preview segera
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
