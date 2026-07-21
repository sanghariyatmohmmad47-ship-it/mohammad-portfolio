import React from 'react';
import { Briefcase, Calendar, Sparkles } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      role: "Freelance Web Developer",
      company: "Self-Employed",
      period: "Jun 2025 - Present",
      desc: "Developing custom web assets and landing pages for local clients and small businesses.",
      highlights: [
        "Created responsive frontend templates using HTML5, CSS3, JavaScript, and React.",
        "Integrated interactive validation forms and responsive grid-based layouts.",
        "Improved website styling layouts to match modern visual design aesthetics, resulting in higher user retention."
      ]
    },
    {
      role: "Open Source Contributor",
      company: "GitHub / Developer Communities",
      period: "Dec 2024 - Present",
      desc: "Actively contributing to repositories, collaborative projects, and academic software repositories.",
      highlights: [
        "Collaborated with peers to debug React state issues and configure Tailwind stylesheets.",
        "Created utilities for common DSA tasks and shared code templates within student groups.",
        "Refactored codebases to optimize rendering speeds and clean up redundant layout utilities."
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 relative overflow-hidden">
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-blue-500/5 dark:bg-blue-600/5 rounded-full blur-[100px] pointer-events-none animate-pulse-glow"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest flex items-center justify-center gap-1.5 mb-2">
            <Briefcase className="w-4 h-4" /> Experience
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            Professional History
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        {/* Timeline Layout */}
        <div className="max-w-3xl mx-auto relative border-l-2 border-slate-200 dark:border-slate-800 pl-6 sm:pl-8 space-y-12">
          {experiences.map((exp, idx) => (
            <div key={idx} className="relative text-left group">
              {/* Timeline dot */}
              <div className="absolute -left-[35px] sm:-left-[43px] top-1.5 p-1.5 rounded-full bg-white dark:bg-slate-950 border-2 border-blue-600 dark:border-blue-400 transition-all duration-300 group-hover:scale-125">
                <Briefcase className="w-3 h-3 text-blue-600 dark:text-blue-400" />
              </div>

              {/* Experience Card */}
              <div className="p-6 rounded-2xl glass-card border border-slate-200/50 dark:border-slate-800/50 hover:shadow-lg hover:shadow-blue-500/5 dark:hover:shadow-blue-500/2 hover:-translate-y-1 transition-all duration-300">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-800 dark:text-slate-100">
                      {exp.role}
                    </h3>
                    <div className="text-sm font-semibold text-blue-600 dark:text-blue-400 mt-0.5">
                      {exp.company}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 shrink-0 bg-slate-200/50 dark:bg-slate-800/40 px-3 py-1 rounded-full w-fit">
                    <Calendar className="w-3.5 h-3.5" />
                    {exp.period}
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 leading-relaxed font-medium">
                  {exp.desc}
                </p>

                {/* Highlights list */}
                <ul className="space-y-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400 list-disc pl-4">
                  {exp.highlights.map((highlight, itemIdx) => (
                    <li key={itemIdx} className="leading-relaxed">
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
