'use client';

import { ArrowUp, Github, Linkedin, Mail, Heart } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';

export default function Footer() {
  const { personalInfo } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-white/10 glass-nav py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand Info */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center text-white font-extrabold text-lg shadow-lg">
              JR
            </div>
            <div>
              <div className="text-base font-bold text-white tracking-tight">
                Ande Jhansi Rani
              </div>
              <div className="text-xs text-slate-400 font-mono">
                Data Analyst & AI/ML Engineer
              </div>
            </div>
          </div>

          {/* Nav Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-400">
            <a href="#about" className="hover:text-sky-400 transition-colors">About</a>
            <span>•</span>
            <a href="#skills" className="hover:text-sky-400 transition-colors">Skills</a>
            <span>•</span>
            <a href="#projects" className="hover:text-sky-400 transition-colors">Projects</a>
            <span>•</span>
            <a href="#experience" className="hover:text-sky-400 transition-colors">Experience</a>
            <span>•</span>
            <a href="#education" className="hover:text-sky-400 transition-colors">Education</a>
            <span>•</span>
            <a href="#certifications" className="hover:text-sky-400 transition-colors">Certifications</a>
            <span>•</span>
            <a href="#contact" className="hover:text-sky-400 transition-colors">Contact</a>
          </div>

          {/* Social Icons & Back to Top */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl glass-card text-slate-400 hover:text-white hover:border-sky-500/40 transition-all"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl glass-card text-slate-400 hover:text-white hover:border-sky-500/40 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="p-2.5 rounded-xl glass-card text-slate-400 hover:text-white hover:border-sky-500/40 transition-all"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-xl glass-card text-sky-400 hover:bg-sky-500 hover:text-black border border-sky-500/30 transition-all shadow-lg shadow-sky-500/10"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-white/5 text-center text-xs text-slate-500 font-mono flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>
            © {new Date().getFullYear()} Ande Jhansi Rani. All rights reserved.
          </div>
          <div className="flex items-center gap-1">
            <span>Built with Next.js 15, TypeScript & Tailwind CSS</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
