"use client";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  const ref = useScrollAnimation<HTMLDivElement>("scale");

  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="section-padding relative">
      <div className="container-custom">
        <div
          ref={ref}
          className="relative rounded-3xl overflow-hidden p-12 md:p-20 text-center"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#00C853]/20 via-[#050505] to-[#00E676]/10" />
          <div className="absolute inset-0 border border-[#00C853]/20 rounded-3xl" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#00C853] rounded-full blur-[200px] opacity-10" />

          <div className="relative z-10">
            <span className="section-label">Ready to Start?</span>
            <h2 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Let&apos;s Build the Future{" "}
              <span className="gradient-text">Together</span>
            </h2>
            <p className="text-[#9E9E9E] text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
              Partner with Gastec to transform your operations with AI-powered
              solutions, engineering excellence, and proven industry expertise.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => handleScroll("#contact")}
                className="btn-primary"
              >
                Start a Project <ArrowRight size={18} />
              </button>
              <button
                onClick={() => handleScroll("#services")}
                className="btn-outline"
              >
                View Solutions
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
