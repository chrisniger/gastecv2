import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Earth from "@/components/Earth";
import ParticleSystem from "@/components/ParticleSystem";
import About from "@/sections/About";
import Services from "@/sections/Services";
import Industries from "@/sections/Industries";
import Innovation from "@/sections/Innovation";
import Statistics from "@/sections/Statistics";
import Projects from "@/sections/Projects";
import Testimonials from "@/sections/Testimonials";
import Insights from "@/sections/Insights";
import CTA from "@/sections/CTA";
import Contact from "@/sections/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Earth />
      <ParticleSystem />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Industries />
        <Innovation />
        <Statistics />
        <Projects />
        <Testimonials />
        <Insights />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
