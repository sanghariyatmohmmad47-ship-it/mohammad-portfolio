import React from 'react';
import { GraduationCap, Calendar, Landmark, Sparkles } from 'lucide-react';

export default function Education() {
  const educationList = [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "College of Computer Applications & IT / State University",
      period: "2024 - 2027",
      grade: "Expected First Class",
      desc: "Pursuing core computer application courses. Built strong conceptual understanding of programming paradigms, relational database designs, and project methodologies.",
      subjects: ["Data Structures & Algorithms (DSA)", "Object-Oriented Programming (OOP)", "Database Management Systems (DBMS)", "Web Technology"]
    },
    {
      degree: "Higher Secondary Certificate (HSC - 12th Grade)",
      institution: "Public High School",
      period: "2022 - 2024",
      grade: "Distinction",
      desc: "Completed secondary education with focused studies in Mathematics, Statistics, and Physics, laying a solid quantitative foundation for computer sciences.",
      subjects: ["Advanced Mathematics", "Statistics", "Computer Application Basics"]
    }
  ];

  return (
    <section id="education" className="py-20 relative overflow-hidden bg-slate-100/50 dark:bg-slate-900/20">
      <div className="absolute bottom-1/4 right-0 w-[350px] h-[350px] bg-purple-500/5 dark:bg-purple-600/5 rounded-full blur-[100px] pointer-events-none animate-pulse-glow"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest flex items-center justify-center gap-1.5 mb-2">
            <GraduationCap className="w-4 h-4" /> Education
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            Academic Background
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        {/* Timeline Layout */}
        <div className="max-w-3xl mx-auto relative border-l-2 border-slate-200 dark:border-slate-800 pl-6 sm:pl-8 space-y-12">
          {educationList.map((edu, idx) => (
            <div key={idx} className="relative text-left group">
              {/* Timeline dot */}
              <div className="absolute -left-[35px] sm:-left-[43px] top-1.5 p-1.5 rounded-full bg-white dark:bg-slate-950 border-2 border-purple-600 dark:border-purple-400 transition-all duration-300 group-hover:scale-125">
                <GraduationCap className="w-3 h-3 text-purple-600 dark:text-purple-400" />
              </div>

              {/* Education Card */}
              <div className="p-6 rounded-2xl glass-card border border-slate-200/50 dark:border-slate-800/50 hover:shadow-lg hover:shadow-purple-500/5 dark:hover:shadow-purple-500/2 hover:-translate-y-1 transition-all duration-300">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-800 dark:text-slate-100">
                      {edu.degree}
                    </h3>
                    <div className="text-sm font-semibold text-purple-600 dark:text-purple-400 mt-1 flex items-center gap-1">
                      <Landmark className="w-4 h-4" />
                      {edu.institution}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 shrink-0 bg-slate-200/50 dark:bg-slate-800/40 px-3 py-1 rounded-full w-fit h-fit">
                    <Calendar className="w-3.5 h-3.5" />
                    {edu.period}
                  </div>
                </div>

                {/* Grade */}
                <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 mb-3 uppercase tracking-wider">
                  Result: {edu.grade}
                </div>

                {/* Description */}
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
                  {edu.desc}
                </p>

                {/* Key Coursework Tags */}
                <div>
                  <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Key Coursework:</div>
                  <div className="flex flex-wrap gap-2">
                    {edu.subjects.map((sub, itemIdx) => (
                      <span 
                        key={itemIdx} 
                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-200/50 dark:bg-slate-800/40 text-slate-700 dark:text-slate-350 border border-slate-200/20 dark:border-slate-800/35"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
