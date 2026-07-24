'use client';

import { motion } from 'framer-motion';
import { Target, Users, Clock, Award, ShieldCheck, Cpu, Database, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';

export default function About() {
  const { personalInfo } = portfolioData;

  const softSkills = [
    { title: 'Communication & Collaboration', icon: Users, desc: 'Effective cross-functional communication and research presentations.' },
    { title: 'Adaptability & Flexibility', icon: Cpu, desc: 'Quickly learning cutting-edge AI frameworks and data tools.' },
    { title: 'Time Management', icon: Clock, desc: 'Optimizing project workflows and meeting tight technical deadlines.' },
    { title: 'Leadership & Teamwork', icon: Award, desc: 'Leading academic group projects and mentoring junior data enthusiasts.' },
    { title: 'Ethical & Responsible AI', icon: ShieldCheck, desc: 'Ensuring unbiased model evaluations and data security standards.' }
  ];

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border border-sky-500/30 text-sky-400 text-xs font-semibold mb-4 uppercase tracking-wider"
          >
            <Target className="w-3.5 h-3.5" />
            <span>About Me</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight"
          >
            Driven by Data & <span className="gradient-text">Powered by AI</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-400 mt-4 text-base sm:text-lg"
          >
            Combining analytical rigor with deep neural networks to extract valuable insights from complex raw data.
          </motion.p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Summary & Objective */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 glass-card p-8 rounded-3xl border border-white/10 flex flex-col justify-between"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Career Objective</h3>
                  <span className="text-xs text-sky-400 font-mono">Data Analysis & Machine Learning Focus</span>
                </div>
              </div>

              <p className="text-slate-300 leading-relaxed text-base">
                {personalInfo.careerObjective}
              </p>

              <p className="text-slate-400 leading-relaxed text-sm">
                {personalInfo.aboutSummary}
              </p>

              {/* Key Bullet Points */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
                {[
                  'B.Tech in CSE (AIML) - CGPA 7.22/10',
                  'Expertise in Python, SQL & MySQL',
                  'Power BI Dashboarding & EDA',
                  'Computer Vision & Tesseract OCR',
                  'Model Optimization & Speedups (1.5x)',
                  'Gen AI & LLM Applications'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Metrics Footer */}
            <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-xs text-slate-400">Degree</div>
                <div className="text-sm font-bold text-white mt-1">B.Tech CSE (AIML)</div>
              </div>
              <div>
                <div className="text-xs text-slate-400">Location</div>
                <div className="text-sm font-bold text-white mt-1">Telangana, India</div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="text-xs text-slate-400">Core Specialty</div>
                <div className="text-sm font-bold text-sky-400 mt-1">Data & Vision AI</div>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Soft Skills & Capabilities */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 flex flex-col justify-between gap-4"
          >
            <div className="glass-card p-6 rounded-3xl border border-white/10 h-full flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                  <Award className="w-5 h-5 text-sky-400" />
                  Professional Soft Skills
                </h3>
                <p className="text-xs text-slate-400 mb-6">
                  Essential interpersonal strengths that drive team efficiency and project success.
                </p>

                <div className="space-y-3">
                  {softSkills.map((skill, index) => {
                    const SkillIcon = skill.icon;
                    return (
                      <div
                        key={index}
                        className="p-3.5 rounded-2xl glass-card border border-white/5 hover:border-sky-500/30 transition-all duration-300 flex items-start gap-3.5 group"
                      >
                        <div className="p-2 rounded-xl bg-sky-500/10 text-sky-400 group-hover:bg-sky-500 group-hover:text-black transition-colors shrink-0">
                          <SkillIcon className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-white group-hover:text-sky-300 transition-colors">
                            {skill.title}
                          </h4>
                          <p className="text-xs text-slate-400 mt-0.5">
                            {skill.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
