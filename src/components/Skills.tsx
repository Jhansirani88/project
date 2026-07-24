'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Code, Sparkles, Eye, Brain, Target, FileText, Binary, 
  BarChart3, LineChart, FileSpreadsheet, PieChart, Database, 
  TableProperties, Layers, FileCode, Palette, Laptop, 
  Presentation, GitBranch, Terminal, Layers2, Cpu 
} from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';
import { Skill } from '@/types/portfolio';

// Icon Map for dynamic lookup
const iconMap: Record<string, any> = {
  Code, Sparkles, Eye, Brain, Target, FileText, Binary, 
  BarChart3, LineChart, FileSpreadsheet, PieChart, Database, 
  TableProperties, Layers, FileCode, Palette, Laptop, 
  Presentation, GitBranch, Terminal
};

const categories = [
  'All',
  'Data Analysis',
  'AI/ML',
  'Databases',
  'Frontend',
  'Tools & Platforms'
];

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredSkills = selectedCategory === 'All'
    ? portfolioData.skills
    : portfolioData.skills.filter(s => s.category === selectedCategory);

  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border border-sky-500/30 text-sky-400 text-xs font-semibold mb-4 uppercase tracking-wider"
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight"
          >
            Skills & <span className="gradient-text">Tech Stack</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 mt-4 text-base"
          >
            Categorized tools, machine learning frameworks, databases, and visualization packages.
          </motion.p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg shadow-sky-500/25 scale-105'
                  : 'glass-card text-slate-400 hover:text-white hover:bg-white/5 border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skill Cards Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          {filteredSkills.map((skill, index) => {
            const IconComp = iconMap[skill.icon] || Code;

            return (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className="glass-card glass-card-hover p-5 rounded-2xl border border-white/10 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20 group-hover:bg-sky-500 group-hover:text-black transition-colors duration-300">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] uppercase font-mono px-2.5 py-1 rounded-full bg-white/5 text-slate-400 border border-white/5">
                      {skill.category}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white group-hover:text-sky-300 transition-colors">
                    {skill.name}
                  </h3>
                </div>

                {/* Level Progress Bar */}
                {skill.level && (
                  <div className="mt-4 pt-3 border-t border-white/5">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="text-slate-400 font-mono text-[11px]">Proficiency</span>
                      <span className="text-sky-400 font-bold font-mono">{skill.level}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="h-full bg-gradient-to-r from-sky-400 to-blue-600 rounded-full"
                      />
                    </div>
                  </div>
                )}

              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
