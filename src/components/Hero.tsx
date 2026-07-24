'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Phone, ArrowRight, Download, Sparkles, Database, Brain, BarChart3, Code2 } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';
import { portfolioData } from '@/data/portfolioData';

export default function Hero() {
  const { personalInfo } = portfolioData;

  return (
    <section id="hero" className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline & Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 flex flex-col gap-6 text-left"
          >
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-emerald-500/30 text-emerald-400 text-xs font-semibold w-fit shadow-lg shadow-emerald-500/10">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Available for Data Analyst & AI/ML Roles</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight">
                Hi, I'm <span className="gradient-text">{personalInfo.name}</span>
              </h1>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-slate-300 flex items-center gap-3">
                <span className="text-sky-400 font-mono">&gt;</span> {personalInfo.title}
              </h2>
            </div>

            {/* Introduction */}
            <p className="text-slate-400 text-base sm:text-lg max-w-2xl leading-relaxed">
              {personalInfo.tagline} Experienced in computer vision, automated Power BI dashboards, SQL query optimization, and training data models.
            </p>

            {/* Quick Tech Badges */}
            <div className="flex flex-wrap gap-2 pt-2">
              {[
                { label: 'Python', icon: Code2 },
                { label: 'SQL & MySQL', icon: Database },
                { label: 'Power BI', icon: BarChart3 },
                { label: 'AI/ML & OpenCV', icon: Brain },
                { label: 'Gen AI', icon: Sparkles }
              ].map((badge) => {
                const IconComponent = badge.icon;
                return (
                  <div
                    key={badge.label}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-card text-xs font-medium text-slate-300 border border-white/10 hover:border-sky-400/40 hover:text-sky-300 transition-all"
                  >
                    <IconComponent className="w-3.5 h-3.5 text-sky-400" />
                    <span>{badge.label}</span>
                  </div>
                );
              })}
            </div>

            {/* Call to Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="#projects"
                className="px-6 py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 hover:scale-[1.02] active:scale-95 transition-all duration-200 flex items-center gap-2"
              >
                <span>View Featured Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="px-6 py-3.5 rounded-xl font-semibold text-sm glass-card border border-white/15 text-slate-200 hover:text-sky-400 hover:border-sky-400/50 hover:bg-white/5 active:scale-95 transition-all duration-200 flex items-center gap-2"
              >
                <Mail className="w-4 h-4 text-sky-400" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 pt-4 border-t border-white/10">
              <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold">Connect:</span>
              <div className="flex items-center gap-3">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl glass-card text-slate-400 hover:text-sky-400 hover:border-sky-500/40 hover:scale-110 transition-all duration-200"
                  aria-label="GitHub"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl glass-card text-slate-400 hover:text-sky-400 hover:border-sky-500/40 hover:scale-110 transition-all duration-200"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="p-2.5 rounded-xl glass-card text-slate-400 hover:text-sky-400 hover:border-sky-500/40 hover:scale-110 transition-all duration-200"
                  aria-label="Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
                <a
                  href={`tel:${personalInfo.phone}`}
                  className="p-2.5 rounded-xl glass-card text-slate-400 hover:text-sky-400 hover:border-sky-500/40 hover:scale-110 transition-all duration-200"
                  aria-label="Phone"
                >
                  <Phone className="w-5 h-5" />
                </a>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Profile Visual Card & Stats */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-5 flex flex-col items-center justify-center relative"
          >
            {/* Glowing Graphic Container */}
            <div className="relative w-full max-w-md aspect-square rounded-3xl glass-card p-6 border border-white/10 flex flex-col items-center justify-between shadow-2xl overflow-hidden group">
              
              {/* Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-sky-500/10 via-purple-500/5 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

              {/* Top Card Bar */}
              <div className="w-full flex items-center justify-between border-b border-white/10 pb-4 relative z-10">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-xs font-mono text-slate-400">ande_jhansi_profile.py</span>
              </div>

              {/* Avatar Frame */}
              <div className="relative my-6 relative z-10">
                <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full p-1.5 bg-gradient-to-tr from-sky-400 via-blue-500 to-indigo-600 shadow-xl shadow-sky-500/30 animate-pulse-slow">
                  <div className="w-full h-full rounded-full bg-slate-900 overflow-hidden flex items-center justify-center border-4 border-slate-950 relative">
                    {/* Visual Avatar Placeholder / Graphic */}
                    <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-950 flex flex-col items-center justify-center text-sky-400 p-4">
                      <div className="text-4xl font-extrabold tracking-widest gradient-text">
                        AJR
                      </div>
                      <span className="text-[10px] text-slate-400 font-mono mt-1">Data & AI Specialist</span>
                    </div>
                  </div>
                </div>

                {/* Floating Micro Tech Badges */}
                <motion.div
                  animate={{ y: [-5, 5, -5] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -top-2 -right-4 px-3 py-1.5 rounded-xl glass-card border border-sky-400/40 text-sky-300 text-xs font-bold shadow-lg flex items-center gap-1.5"
                >
                  <BarChart3 className="w-3.5 h-3.5 text-sky-400" />
                  Power BI
                </motion.div>

                <motion.div
                  animate={{ y: [5, -5, 5] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -bottom-2 -left-4 px-3 py-1.5 rounded-xl glass-card border border-indigo-400/40 text-indigo-300 text-xs font-bold shadow-lg flex items-center gap-1.5"
                >
                  <Brain className="w-3.5 h-3.5 text-indigo-400" />
                  Computer Vision
                </motion.div>
              </div>

              {/* Bottom Card Summary */}
              <div className="w-full text-center relative z-10 border-t border-white/10 pt-4">
                <div className="text-xs font-mono text-slate-400 mb-1">
                  Education: <span className="text-slate-200">B.Tech CSE (AIML)</span>
                </div>
                <div className="text-xs font-mono text-slate-400">
                  CGPA: <span className="text-sky-400 font-semibold">7.22 / 10</span> (2021-2025)
                </div>
              </div>

            </div>

            {/* Stats Counter Row */}
            <div className="grid grid-cols-3 gap-3 w-full mt-6">
              <AnimatedCounter value="92%" label="OCR Accuracy" />
              <AnimatedCounter value="10+" label="Projects" />
              <AnimatedCounter value="2+" label="Years Exp." />
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
