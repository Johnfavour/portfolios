import Image from "next/image";
import type { Project } from "@/data/portfolio";

export default function ProjectShot({ project, className = "" }: { project: Project; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-surface to-bg ${className}`}>
      {project.image ? (
        <Image src={project.image} alt={`${project.name} screenshot`} fill sizes="(min-width:1100px) 55vw, 90vw" className="object-cover" />
      ) : (
        <div role="img" aria-label={`${project.name} screenshot placeholder`} className="grid h-full w-full place-items-center text-sm text-muted">
          <i className="absolute left-3.5 right-3.5 top-3.5 h-2.5 rounded-md bg-line" />
          <i className="absolute left-3.5 right-[55%] top-[34px] h-2.5 rounded-md bg-line opacity-60" />
          <span>{project.name}: add a real screenshot</span>
        </div>
      )}
    </div>
  );
}
