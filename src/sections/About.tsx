"use client";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Target, Eye, Heart, Globe2, Award, Users } from "lucide-react";

const values = [
  { icon: Target, title: "Excellence", desc: "Delivering world-class solutions with uncompromising quality standards." },
  { icon: Eye, title: "Innovation", desc: "Pioneering next-generation technologies for the energy sector." },
  { icon: Heart, title: "Integrity", desc: "Operating with transparency, ethics, and accountability in all we do." },
  { icon: Globe2, title: "Sustainability", desc: "Committed to environmental stewardship and energy transition." },
  { icon: Award, title: "Safety", desc: "Zero-harm philosophy embedded in every operation and project." },
  { icon: Users, title: "Partnership", desc: "Building lasting relationships through trust and mutual success." },
];

export default function About() {
  const titleRef = useScrollAnimation<HTMLDivElement>("fade-up");
  const contentRef = useScrollAnimation<HTMLDivElement>("fade-up", { delay: 0.2 });
  const valuesRef = useScrollAnimation<HTMLDivElement>("fade-up", { delay: 0.3 });

  return (
    <section id="about" className="section-padding relative">
      <div className="container-custom">
        <div ref={titleRef} className="mb-16">
          <span className="section-label">About Us</span>
          <h2 className="section-title">
            Engineering the Future of{" "}
            <span className="gradient-text">Global Energy</span>
          </h2>
        </div>

        <div ref={contentRef} className="grid lg:grid-cols-2 gap-16 mb-24">
          <div>
            <h3 className="font-[family-name:var(--font-heading)] text-2xl font-semibold mb-6 text-white">
              Our Mission
            </h3>
            <p className="text-[#9E9E9E] leading-relaxed mb-8">
              To deliver innovative, sustainable, and intelligent solutions that empower
              the global energy industry. We combine decades of engineering expertise
              with cutting-edge artificial intelligence to solve the most complex
              challenges in energy, mining, marine, and industrial sectors.
            </p>
            <h3 className="font-[family-name:var(--font-heading)] text-2xl font-semibold mb-6 text-white">
              Our Vision
            </h3>
            <p className="text-[#9E9E9E] leading-relaxed">
              To be the world&apos;s most trusted technology-driven energy company,
              recognized for transforming how the world produces, distributes, and
              consumes energy through AI, digital transformation, and engineering
              excellence.
            </p>
          </div>

          <div>
            <h3 className="font-[family-name:var(--font-heading)] text-2xl font-semibold mb-6 text-white">
              Chairman&apos;s Message
            </h3>
            <blockquote className="border-l-2 border-[#00C853] pl-6 mb-8">
              <p className="text-[#BDBDBD] italic leading-relaxed mb-4">
                &ldquo;At Gastec, we believe the future of energy is intelligent. Our
                commitment to combining engineering heritage with artificial
                intelligence positions us at the forefront of the global energy
                transformation. We are not just adapting to change — we are
                leading it.&rdquo;
              </p>
              <footer className="text-[#00C853] font-semibold">
                — Chairman, Gastec Group of Companies
              </footer>
            </blockquote>
            <h3 className="font-[family-name:var(--font-heading)] text-2xl font-semibold mb-6 text-white">
              Global Presence
            </h3>
            <p className="text-[#9E9E9E] leading-relaxed">
              With operations spanning over 20 countries across Africa, Asia,
              Europe, and the Americas, Gastec delivers localized expertise with
              global standards. Our network of offices and partnerships ensures
              we are always close to our clients&apos; operations.
            </p>
          </div>
        </div>

        <div ref={valuesRef}>
          <h3 className="font-[family-name:var(--font-heading)] text-2xl font-semibold mb-12 text-center text-white">
            Core Values
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v) => (
              <div key={v.title} className="glass-card p-8 group">
                <v.icon
                  size={32}
                  className="text-[#00C853] mb-4 group-hover:scale-110 transition-transform duration-300"
                />
                <h4 className="font-[family-name:var(--font-heading)] text-lg font-semibold mb-2 text-white">
                  {v.title}
                </h4>
                <p className="text-[#9E9E9E] text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
