"use client";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Brain, Cpu, Network, Satellite, Bot, Sparkles } from "lucide-react";

const innovations = [
  {
    icon: Brain,
    title: "Agentic AI Systems",
    desc: "Autonomous AI agents that monitor, analyze, and optimize operations in real-time without human intervention.",
  },
  {
    icon: Cpu,
    title: "Digital Twin Technology",
    desc: "Virtual replicas of physical assets enabling predictive maintenance, scenario planning, and operational optimization.",
  },
  {
    icon: Network,
    title: "Industrial IoT Platform",
    desc: "Connected sensor networks providing real-time visibility into operations across remote and hazardous environments.",
  },
  {
    icon: Satellite,
    title: "Geospatial Intelligence",
    desc: "Satellite and drone-powered GIS analytics for exploration, monitoring, and environmental assessment.",
  },
  {
    icon: Bot,
    title: "Robotics & Automation",
    desc: "Autonomous inspection robots and automated systems for hazardous environments and subsea operations.",
  },
  {
    icon: Sparkles,
    title: "Generative AI for Engineering",
    desc: "AI-powered design optimization, automated reporting, and intelligent decision support for engineering teams.",
  },
];

export default function Innovation() {
  const titleRef = useScrollAnimation<HTMLDivElement>("fade-up");

  return (
    <section id="innovation" className="section-padding relative">
      <div className="container-custom">
        <div ref={titleRef} className="text-center mb-20">
          <span className="section-label">Innovation</span>
          <h2 className="section-title">
            Technology That <span className="gradient-text">Transforms</span>
          </h2>
          <p className="section-desc mx-auto">
            We invest heavily in R&amp;D to develop proprietary technologies that
            give our clients a competitive edge in the energy transition.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {innovations.map((item, i) => (
            <InnovationCard key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function InnovationCard({
  item,
  index,
}: {
  item: (typeof innovations)[0];
  index: number;
}) {
  const ref = useScrollAnimation<HTMLDivElement>("fade-up", {
    delay: index * 0.08,
  });

  return (
    <div ref={ref} className="glass-card p-8 group relative overflow-hidden">
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#00C853] rounded-full blur-[100px] opacity-0 group-hover:opacity-10 transition-opacity duration-700" />
      <item.icon
        size={40}
        className="text-[#00C853] mb-6 group-hover:scale-110 transition-transform duration-300"
      />
      <h3 className="font-[family-name:var(--font-heading)] text-xl font-semibold mb-3 text-white">
        {item.title}
      </h3>
      <p className="text-[#9E9E9E] text-sm leading-relaxed">{item.desc}</p>
    </div>
  );
}
