"use client";

import { useCountUp } from "@/hooks/useCountUp";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { stats } from "@/utils/data";

export default function Statistics() {
  const titleRef = useScrollAnimation<HTMLDivElement>("fade-up");

  return (
    <section className="section-padding relative">
      <div className="container-custom">
        <div ref={titleRef} className="text-center mb-20">
          <span className="section-label">By the Numbers</span>
          <h2 className="section-title">
            Trusted <span className="gradient-text">Worldwide</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({
  stat,
  index,
}: {
  stat: (typeof stats)[0];
  index: number;
}) {
  const { count, ref } = useCountUp(stat.value, 2, stat.suffix);
  const animRef = useScrollAnimation<HTMLDivElement>("scale", {
    delay: index * 0.1,
  });

  return (
    <div
      ref={(el) => {
        (animRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
        (ref as React.MutableRefObject<HTMLDivElement | null>).current = el;
      }}
      className="text-center p-8"
    >
      <div className="font-[family-name:var(--font-mono)] text-5xl sm:text-6xl font-bold gradient-text mb-3">
        {count}
        {stat.suffix}
      </div>
      <p className="text-[#9E9E9E] text-sm tracking-wide uppercase">
        {stat.label}
      </p>
    </div>
  );
}
