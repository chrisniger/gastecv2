"use client";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { industries } from "@/utils/data";
import {
  Fuel, Zap, Anchor, Mountain, Building2, Wrench, Factory, Trees,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Fuel, Zap, Anchor, Mountain, Building2, Wrench, Factory, Trees,
};

export default function Industries() {
  const titleRef = useScrollAnimation<HTMLDivElement>("fade-up");

  return (
    <section id="industries" className="section-padding relative">
      <div className="container-custom">
        <div ref={titleRef} className="text-center mb-20">
          <span className="section-label">Industries</span>
          <h2 className="section-title">
            Powering <span className="gradient-text">Every Sector</span>
          </h2>
          <p className="section-desc mx-auto">
            Our expertise spans the full spectrum of industries that drive the
            global economy.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {industries.map((ind, i) => {
            const Icon = iconMap[ind.icon] || Zap;
            return <IndustryCard key={ind.name} ind={ind} Icon={Icon} index={i} />;
          })}
        </div>
      </div>
    </section>
  );
}

function IndustryCard({
  ind,
  Icon,
  index,
}: {
  ind: (typeof industries)[0];
  Icon: LucideIcon;
  index: number;
}) {
  const ref = useScrollAnimation<HTMLDivElement>("scale", {
    delay: index * 0.05,
  });

  return (
    <div ref={ref} className="glass-card p-8 text-center group">
      <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#00C853]/10 flex items-center justify-center group-hover:bg-[#00C853]/20 transition-colors duration-300">
        <Icon size={28} className="text-[#00C853]" />
      </div>
      <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold mb-2 text-white">
        {ind.name}
      </h3>
      <p className="text-[#9E9E9E] text-sm leading-relaxed">{ind.description}</p>
    </div>
  );
}
