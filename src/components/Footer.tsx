"use client";

import { useState } from "react";
import { navItems } from "@/utils/data";
import { ArrowRight } from "lucide-react";
import { FaLinkedinIn, FaTwitter, FaFacebookF, FaInstagram } from "react-icons/fa";

const socialLinks = [
  { icon: FaLinkedinIn, href: "#", label: "LinkedIn" },
  { icon: FaTwitter, href: "#", label: "Twitter" },
  { icon: FaFacebookF, href: "#", label: "Facebook" },
  { icon: FaInstagram, href: "#", label: "Instagram" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const handleClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/[0.06]">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#00C853]/[0.02]" />

      <div className="relative container-custom py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img
                src="/assets/images/logo.png"
                alt="Gastec Group"
                className="h-10 w-auto"
              />
              <span className="font-[family-name:var(--font-heading)] text-lg font-bold tracking-wide">
                GASTEC
              </span>
            </div>
            <p className="text-[#9E9E9E] text-sm leading-relaxed mb-6">
              Powering the future of energy through artificial intelligence,
              engineering excellence, and innovation.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-[#9E9E9E] hover:text-[#00C853] hover:border-[#00C853]/30 transition-all duration-300"
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-[family-name:var(--font-heading)] text-sm font-semibold text-white uppercase tracking-wider mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleClick(item.href);
                    }}
                    className="text-[#9E9E9E] text-sm hover:text-[#00C853] transition-colors duration-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-[family-name:var(--font-heading)] text-sm font-semibold text-white uppercase tracking-wider mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {[
                "AI & Agentic Intelligence",
                "Exploration & Production",
                "Offshore & Marine",
                "Natural Gas",
                "Power & Transmission",
                "Innovation & Technology",
              ].map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      handleClick("#services");
                    }}
                    className="text-[#9E9E9E] text-sm hover:text-[#00C853] transition-colors duration-300"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-[family-name:var(--font-heading)] text-sm font-semibold text-white uppercase tracking-wider mb-6">
              Newsletter
            </h4>
            <p className="text-[#9E9E9E] text-sm mb-4 leading-relaxed">
              Stay updated with the latest insights from Gastec.
            </p>
            {subscribed ? (
              <p className="text-[#00C853] text-sm">Thank you for subscribing!</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="flex-1 bg-white/[0.05] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder:text-[#9E9E9E] focus:border-[#00C853] focus:outline-none transition-colors"
                  required
                />
                <button
                  type="submit"
                  className="w-11 h-11 rounded-xl bg-[#00C853] flex items-center justify-center hover:bg-[#00E676] transition-colors"
                  aria-label="Subscribe"
                >
                  <ArrowRight size={16} className="text-[#050505]" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="border-t border-white/[0.06] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#9E9E9E] text-sm">
            &copy; {new Date().getFullYear()} Gastec Group of Companies. All
            rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-[#9E9E9E] text-sm hover:text-[#00C853] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-[#9E9E9E] text-sm hover:text-[#00C853] transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
