"use client";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { insights } from "@/utils/data";
import { ArrowRight, Clock } from "lucide-react";

export default function Insights() {
  const titleRef = useScrollAnimation<HTMLDivElement>("fade-up");

  return (
    <section id="insights" className="section-padding relative">
      <div className="container-custom">
        <div ref={titleRef} className="text-center mb-20">
          <span className="section-label">Insights</span>
          <h2 className="section-title">
            Latest <span className="gradient-text">Thinking</span>
          </h2>
          <p className="section-desc mx-auto">
            Expert perspectives on energy, technology, and the future of
            industry.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {insights.map((item, i) => (
            <InsightCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function InsightCard({
  item,
  index,
}: {
  item: (typeof insights)[0];
  index: number;
}) {
  const ref = useScrollAnimation<HTMLDivElement>("fade-up", {
    delay: index * 0.1,
  });

  return (
    <div ref={ref} className="glass-card group overflow-hidden cursor-pointer">
      <div className="h-48 bg-gradient-to-br from-[#00C853]/10 to-[#050505] relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-[#00C853]/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <ArrowRight size={20} className="text-[#00C853]" />
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="flex items-center gap-4 mb-4">
          <span className="text-xs font-[family-name:var(--font-mono)] tracking-wider text-[#00C853] uppercase">
            {item.category}
          </span>
          <span className="flex items-center gap-1 text-xs text-[#9E9E9E]">
            <Clock size={12} /> {item.readTime}
          </span>
        </div>

        <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold mb-3 text-white group-hover:text-[#00C853] transition-colors duration-300 leading-snug">
          {item.title}
        </h3>

        <p className="text-[#9E9E9E] text-sm leading-relaxed mb-4">
          {item.excerpt}
        </p>

        <span className="text-xs text-[#9E9E9E]">{item.date}</span>
      </div>
    </div>
  );
}
