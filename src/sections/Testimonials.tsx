"use client";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { testimonials } from "@/utils/data";
import { Quote } from "lucide-react";

export default function Testimonials() {
  const titleRef = useScrollAnimation<HTMLDivElement>("fade-up");

  return (
    <section className="section-padding relative">
      <div className="container-custom">
        <div ref={titleRef} className="text-center mb-20">
          <span className="section-label">Testimonials</span>
          <h2 className="section-title">
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.id} testimonial={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: (typeof testimonials)[0];
  index: number;
}) {
  const ref = useScrollAnimation<HTMLDivElement>("fade-up", {
    delay: index * 0.1,
  });

  return (
    <div ref={ref} className="glass-card p-8 relative">
      <Quote
        size={32}
        className="text-[#00C853] opacity-30 mb-6"
      />
      <p className="text-[#BDBDBD] leading-relaxed mb-8 italic">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <div>
        <p className="font-[family-name:var(--font-heading)] font-semibold text-white">
          {testimonial.name}
        </p>
        <p className="text-[#9E9E9E] text-sm">
          {testimonial.role}, {testimonial.company}
        </p>
      </div>
    </div>
  );
}
