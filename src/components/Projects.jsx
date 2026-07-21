import React, { useState } from 'react';
import { ExternalLink, Sparkles, FolderCode } from 'lucide-react';

const GithubIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function Projects() {
  const [filter, setFilter] = useState('all');

  const projectList = [
    {
      id: 1,
      title: "DSA Algorithm Visualizer",
      category: "software",
      desc: "An interactive web app demonstrating sorting (Bubble, Quick, Merge) and pathfinding (Dijkstra, A*) algorithms visually. Built to aid computer application students in understanding time and space complexity.",
      tech: ["React", "JavaScript", "Tailwind CSS"],
      github: "https://github.com/Mohammadsanghariyat/dsa-visualizer",
      demo: "https://github.com/Mohammadsanghariyat/dsa-visualizer",
      color: "from-blue-600 to-indigo-600"
    },
    {
      id: 2,
      title: "CodeBook - Developer Notes",
      category: "frontend",
      desc: "A client-side markdown editor and code snippet manager for developers. Features local storage auto-save, dark mode, tag-based organization, and a side-by-side live rendered preview pane.",
      tech: ["React", "CSS3", "JavaScript"],
      github: "https://github.com/Mohammadsanghariyat/code-book",
      demo: "https://github.com/Mohammadsanghariyat/code-book",
      color: "from-purple-600 to-pink-600"
    },
    {
      id: 3,
      title: "TaskVault System",
      category: "software",
      desc: "A backend task scheduling system utilizing Python on Flask for database operations and a React web dashboard. Integrates relational SQL schemas and token authentication.",
      tech: ["Python", "Flask", "React", "SQL"],
      github: "https://github.com/Mohammadsanghariyat/taskvault",
      demo: "https://github.com/Mohammadsanghariyat/taskvault",
      color: "from-emerald-600 to-teal-600"
    },
    {
      id: 4,
      title: "ChatSphere App",
      category: "frontend",
      desc: "A responsive instant messaging template offering dark modes, room creations, active participant statistics, and a sleek modern sidebar for desktop/mobile views.",
      tech: ["HTML5", "CSS3", "JavaScript"],
      github: "https://github.com/Mohammadsanghariyat/chatsphere",
      demo: "https://github.com/Mohammadsanghariyat/chatsphere",
      color: "from-amber-500 to-orange-600"
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projectList 
    : projectList.filter(proj => proj.category === filter);

  return (
    <section id="projects" className="py-20 relative overflow-hidden bg-slate-100/50 dark:bg-slate-900/20">
      <div className="absolute bottom-1/3 left-0 w-[350px] h-[350px] bg-purple-500/5 dark:bg-purple-600/5 rounded-full blur-[100px] pointer-events-none animate-pulse-glow"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest flex items-center justify-center gap-1.5 mb-2">
            <FolderCode className="w-4 h-4" /> Projects
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            Recent Creations
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        {/* Filter Controls */}
        <div className="flex justify-center items-center gap-3 mb-12">
          {['all', 'frontend', 'software'].map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-xl text-sm font-semibold capitalize transition-all duration-200 cursor-pointer ${
                filter === category
                  ? 'text-white bg-gradient-to-r from-blue-600 to-purple-600 shadow-md shadow-blue-500/10'
                  : 'text-slate-600 dark:text-slate-355 hover:bg-slate-200/50 dark:hover:bg-slate-800/40 glass-card'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div 
              key={project.id}
              className="group rounded-2xl overflow-hidden glass-card border border-slate-200/50 dark:border-slate-800/50 hover:shadow-xl hover:shadow-blue-500/5 dark:hover:shadow-blue-500/2 hover:-translate-y-1.5 transition-all duration-350 flex flex-col h-full text-left"
            >
              {/* Project Card Decorative Cover */}
              <div className={`h-48 bg-gradient-to-br ${project.color} relative p-6 flex flex-col justify-end overflow-hidden`}>
                {/* Decorative Grid Lines */}
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff15_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>
                <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/10 transition-colors duration-300"></div>
                
                {/* Visual Category Label */}
                <span className="absolute top-4 right-4 bg-white/20 backdrop-blur-md text-white text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-full border border-white/10">
                  {project.category}
                </span>

                <div className="relative z-10 flex items-center gap-3 text-white">
                  <FolderCode className="w-8 h-8 opacity-80" />
                  <h3 className="text-xl font-bold tracking-tight">
                    {project.title}
                  </h3>
                </div>
              </div>

              {/* Project Details */}
              <div className="p-6 flex flex-col justify-between flex-grow">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                    {project.desc}
                  </p>
                  
                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tag, idx) => (
                      <span 
                        key={idx}
                        className="px-3 py-1 rounded-lg text-xs font-semibold bg-slate-200/50 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 border border-slate-200/20 dark:border-slate-750/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Project Links */}
                <div className="flex items-center gap-4 pt-4 border-t border-slate-250/20 dark:border-slate-800/40">
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-250 cursor-pointer"
                  >
                    <GithubIcon className="w-4 h-4" /> Code
                  </a>
                  <a 
                    href={project.demo} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-250 cursor-pointer"
                  >
                    <ExternalLink className="w-4 h-4" /> Demo
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
