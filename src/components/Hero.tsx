"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative h-screen w-full overflow-hidden flex items-center justify-center"
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover -z-10"
        src="/assets/video/background_video.mp4"
      />

      <div className="absolute inset-0 bg-[rgba(0,0,0,0.60)] -z-10" />

      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(5,5,5,0.3)] via-transparent to-[#050505] -z-10" />

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-[family-name:var(--font-mono)] text-xs tracking-[0.3em] uppercase text-[#00C853] mb-6"
        >
          Welcome to Gastec Group of Companies
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-8 max-w-5xl mx-auto"
        >
          Powering the Future of{" "}
          <span className="gradient-text">Energy</span> through Artificial
          Intelligence, Engineering &amp; Innovation
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-base sm:text-lg text-[#9E9E9E] max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          Gastec delivers intelligent solutions across the Oil &amp; Gas, Energy,
          Mining, Marine, Environmental and Industrial sectors by combining
          engineering excellence with Artificial Intelligence, digital
          transformation and next-generation technologies.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={() => handleScroll("#services")}
            className="btn-primary"
          >
            Explore Solutions <ArrowRight size={18} />
          </button>
          <button
            onClick={() => handleScroll("#contact")}
            className="btn-outline"
          >
            Contact Us
          </button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown size={28} className="text-[#00C853] opacity-60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
