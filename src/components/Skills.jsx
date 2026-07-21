import React from 'react';
import { Terminal, Code, Cpu, Globe, Palette, Layers, GitBranch, Database, ShieldAlert } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: [
        { name: "C++", level: 85, icon: <Cpu className="w-5 h-5 text-blue-600 dark:text-blue-400" />, desc: "Data Structures, Algorithms, Object-Oriented Programming" },
        { name: "Python", level: 80, icon: <Code className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />, desc: "Scripting, Automation, Data Operations" },
        { name: "C", level: 75, icon: <Terminal className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />, desc: "Procedural Programming, System Memory Basics" },
        { name: "JavaScript", level: 80, icon: <Globe className="w-5 h-5 text-amber-500" />, desc: "ES6+, Async Programming, DOM manipulation" }
      ]
    },
    {
      title: "Frontend Development",
      skills: [
        { name: "React", level: 85, icon: <Layers className="w-5 h-5 text-cyan-500" />, desc: "State Management, Hooks, Custom Components" },
        { name: "HTML5", level: 90, icon: <Globe className="w-5 h-5 text-orange-500" />, desc: "Semantic tags, Web accessibility, SEO friendly structures" },
        { name: "CSS3 & Tailwind", level: 85, icon: <Palette className="w-5 h-5 text-sky-400" />, desc: "Modern Flexbox/Grid layouts, Responsive Design, Animations" }
      ]
    },
    {
      title: "Tools & Databases",
      skills: [
        { name: "Git & GitHub", level: 80, icon: <GitBranch className="w-5 h-5 text-slate-700 dark:text-slate-300" />, desc: "Version Control, Pull Requests, Collaborative Work" },
        { name: "SQL & Relational DBs", level: 75, icon: <Database className="w-5 h-5 text-emerald-500" />, desc: "Queries, Table schemas, Join statements" }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-indigo-500/5 dark:bg-indigo-600/5 rounded-full blur-[100px] pointer-events-none animate-pulse-glow"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest flex items-center justify-center gap-1.5 mb-2">
            <Code className="w-4 h-4" /> Skills
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            Technical Competencies
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        {/* Categories Grid */}
        <div className="space-y-12">
          {skillCategories.map((category, catIdx) => (
            <div key={catIdx} className="text-left">
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-6 border-b border-slate-200 dark:border-slate-800 pb-2">
                {category.title}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {category.skills.map((skill, skillIdx) => (
                  <div 
                    key={skillIdx}
                    className="p-5 rounded-2xl glass-card border border-slate-200/50 dark:border-slate-800/50 hover:shadow-lg hover:shadow-blue-500/5 dark:hover:shadow-blue-500/2 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      {/* Skill Header */}
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/40">
                            {skill.icon}
                          </div>
                          <span className="text-base font-bold text-slate-800 dark:text-slate-100">
                            {skill.name}
                          </span>
                        </div>
                        <span className="text-xs font-bold text-blue-600 dark:text-blue-400">
                          {skill.level}%
                        </span>
                      </div>
                      
                      {/* Description */}
                      <p className="text-xs text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
                        {skill.desc}
                      </p>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>

                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
