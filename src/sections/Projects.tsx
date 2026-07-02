"use client";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { projects } from "@/utils/data";
import { ArrowUpRight } from "lucide-react";

export default function Projects() {
  const titleRef = useScrollAnimation<HTMLDivElement>("fade-up");

  return (
    <section id="projects" className="section-padding relative">
      <div className="container-custom">
        <div ref={titleRef} className="text-center mb-20">
          <span className="section-label">Portfolio</span>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-desc mx-auto">
            A selection of landmark projects that demonstrate our capability to
            deliver at scale.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const ref = useScrollAnimation<HTMLDivElement>("fade-up", {
    delay: index * 0.08,
  });

  return (
    <div ref={ref} className="glass-card group overflow-hidden cursor-pointer">
      <div className="relative h-56 bg-gradient-to-br from-[#00C853]/20 to-[#050505] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-10" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-20 h-20 rounded-full bg-[#00C853]/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
            <ArrowUpRight
              size={32}
              className="text-[#00C853] group-hover:rotate-45 transition-transform duration-300"
            />
          </div>
        </div>
      </div>

      <div className="p-8">
        <span className="text-xs font-[family-name:var(--font-mono)] tracking-wider text-[#00C853] uppercase mb-3 block">
          {project.category}
        </span>
        <h3 className="font-[family-name:var(--font-heading)] text-xl font-semibold mb-3 text-white group-hover:text-[#00C853] transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-[#9E9E9E] text-sm leading-relaxed">
          {project.description}
        </p>
      </div>
    </div>
  );
}
