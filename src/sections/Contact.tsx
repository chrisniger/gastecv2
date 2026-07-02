"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import {
  MapPin, Phone, Mail, Send, Clock,
} from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  company: z.string().optional(),
  phone: z.string().optional(),
  subject: z.string().min(3, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof formSchema>;

export default function Contact() {
  const titleRef = useScrollAnimation<HTMLDivElement>("fade-up");
  const formRef = useScrollAnimation<HTMLDivElement>("fade-up", { delay: 0.2 });
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (data: FormData) => {
    console.log("Form submitted:", data);
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="container-custom">
        <div ref={titleRef} className="text-center mb-20">
          <span className="section-label">Contact</span>
          <h2 className="section-title">
            Get in <span className="gradient-text">Touch</span>
          </h2>
          <p className="section-desc mx-auto">
            Ready to discuss your next project? Our team is here to help.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          <div ref={formRef} className="lg:col-span-2">
            {submitted ? (
              <div className="glass-card p-12 text-center">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[#00C853]/20 flex items-center justify-center">
                  <Send size={28} className="text-[#00C853]" />
                </div>
                <h3 className="font-[family-name:var(--font-heading)] text-2xl font-semibold text-white mb-3">
                  Message Sent
                </h3>
                <p className="text-[#9E9E9E]">
                  Thank you for reaching out. Our team will respond within 24
                  hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <input
                      {...register("name")}
                      placeholder="Full Name *"
                      className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl px-5 py-4 text-white placeholder:text-[#9E9E9E] focus:border-[#00C853] focus:outline-none transition-colors"
                    />
                    {errors.name && (
                      <p className="text-red-400 text-xs mt-2">{errors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <input
                      {...register("email")}
                      placeholder="Email Address *"
                      className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl px-5 py-4 text-white placeholder:text-[#9E9E9E] focus:border-[#00C853] focus:outline-none transition-colors"
                    />
                    {errors.email && (
                      <p className="text-red-400 text-xs mt-2">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <input
                    {...register("company")}
                    placeholder="Company"
                    className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl px-5 py-4 text-white placeholder:text-[#9E9E9E] focus:border-[#00C853] focus:outline-none transition-colors"
                  />
                  <input
                    {...register("phone")}
                    placeholder="Phone Number"
                    className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl px-5 py-4 text-white placeholder:text-[#9E9E9E] focus:border-[#00C853] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <input
                    {...register("subject")}
                    placeholder="Subject *"
                    className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl px-5 py-4 text-white placeholder:text-[#9E9E9E] focus:border-[#00C853] focus:outline-none transition-colors"
                  />
                  {errors.subject && (
                    <p className="text-red-400 text-xs mt-2">{errors.subject.message}</p>
                  )}
                </div>

                <div>
                  <textarea
                    {...register("message")}
                    rows={6}
                    placeholder="Your Message *"
                    className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl px-5 py-4 text-white placeholder:text-[#9E9E9E] focus:border-[#00C853] focus:outline-none transition-colors resize-none"
                  />
                  {errors.message && (
                    <p className="text-red-400 text-xs mt-2">{errors.message.message}</p>
                  )}
                </div>

                <button type="submit" className="btn-primary">
                  Send Message <Send size={18} />
                </button>
              </form>
            )}
          </div>

          <div className="space-y-8">
            <div className="glass-card p-8">
              <MapPin size={24} className="text-[#00C853] mb-4" />
              <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-white mb-2">
                Head Office
              </h3>
              <p className="text-[#9E9E9E] text-sm leading-relaxed">
                Gastec Group of Companies
                <br />
                Energy Tower, Business District
                <br />
                International City
              </p>
            </div>

            <div className="glass-card p-8">
              <Phone size={24} className="text-[#00C853] mb-4" />
              <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-white mb-2">
                Phone
              </h3>
              <p className="text-[#9E9E9E] text-sm">+1 (555) 000-0000</p>
              <p className="text-[#9E9E9E] text-sm">+1 (555) 000-0001</p>
            </div>

            <div className="glass-card p-8">
              <Mail size={24} className="text-[#00C853] mb-4" />
              <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-white mb-2">
                Email
              </h3>
              <p className="text-[#9E9E9E] text-sm">info@gastec.com</p>
              <p className="text-[#9E9E9E] text-sm">projects@gastec.com</p>
            </div>

            <div className="glass-card p-8">
              <Clock size={24} className="text-[#00C853] mb-4" />
              <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-white mb-2">
                Business Hours
              </h3>
              <p className="text-[#9E9E9E] text-sm">Mon - Fri: 8:00 AM - 6:00 PM</p>
              <p className="text-[#9E9E9E] text-sm">Sat: 9:00 AM - 1:00 PM</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
