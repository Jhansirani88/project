import BackgroundEffect from '@/components/BackgroundEffect';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Education from '@/components/Education';
import Certifications from '@/components/Certifications';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-slate-950 text-slate-100 selection:bg-sky-500 selection:text-black">
      {/* Dynamic Background */}
      <BackgroundEffect />

      {/* Glass Navigation Header */}
      <Navbar />

      {/* Core Sections */}
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Certifications />
      <Testimonials />
      <Contact />

      {/* Footer */}
      <Footer />
    </main>
  );
}
