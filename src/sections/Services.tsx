"use client";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { services } from "@/utils/data";
import {
  Brain, Pickaxe, Mountain, Ship, Flame, Leaf,
  Droplets, Zap, GitBranch, Cpu,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Brain, Pickaxe, Mountain, Ship, Flame, Leaf,
  Droplets, Zap, GitBranch, Cpu,
};

export default function Services() {
  const titleRef = useScrollAnimation<HTMLDivElement>("fade-up");

  return (
    <section id="services" className="section-padding relative">
      <div className="container-custom">
        <div ref={titleRef} className="text-center mb-20">
          <span className="section-label">What We Do</span>
          <h2 className="section-title">
            Comprehensive <span className="gradient-text">Solutions</span>
          </h2>
          <p className="section-desc mx-auto">
            From AI-driven intelligence to offshore engineering, we deliver
            end-to-end solutions across the entire energy value chain.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] || Cpu;
            return (
              <ServiceCard key={service.id} service={service} Icon={Icon} index={i} />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  Icon,
  index,
}: {
  service: (typeof services)[0];
  Icon: LucideIcon;
  index: number;
}) {
  const ref = useScrollAnimation<HTMLDivElement>("fade-up", {
    delay: index * 0.05,
  });

  return (
    <div ref={ref} className="glass-card p-8 group relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#00C853] rounded-full blur-[80px] opacity-0 group-hover:opacity-10 transition-opacity duration-500" />

      <Icon
        size={36}
        className="text-[#00C853] mb-6 group-hover:scale-110 transition-transform duration-300"
      />

      <h3 className="font-[family-name:var(--font-heading)] text-xl font-semibold mb-3 text-white">
        {service.title}
      </h3>

      <p className="text-[#9E9E9E] text-sm mb-6 leading-relaxed">
        {service.description}
      </p>

      <div className="flex flex-wrap gap-2">
        {service.features.map((f) => (
          <span
            key={f}
            className="text-xs px-3 py-1 rounded-full bg-white/[0.05] text-[#BDBDBD] border border-white/[0.06]"
          >
            {f}
          </span>
        ))}
      </div>
    </div>
  );
}
