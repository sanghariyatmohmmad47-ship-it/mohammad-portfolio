import React, { useState, useEffect } from 'react';
import { Mail, ArrowRight, Download, Terminal, Code2 } from 'lucide-react';

const GithubIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Hero() {
  const roles = ["BCA Student", "Aspiring Software Developer", "React Developer", "Problem Solver"];
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const currentFullText = roles[roleIndex];

    const type = () => {
      if (!isDeleting) {
        setDisplayText(currentFullText.substring(0, displayText.length + 1));
        if (displayText === currentFullText) {
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        setDisplayText(currentFullText.substring(0, displayText.length - 1));
        if (displayText === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
          return;
        }
      }
      timer = setTimeout(type, isDeleting ? 40 : 100);
    };

    timer = setTimeout(type, isDeleting ? 40 : 100);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden">
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-blue-500/10 dark:bg-blue-600/10 rounded-full blur-[80px] sm:blur-[120px] pointer-events-none animate-pulse-glow"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[300px] sm:w-[450px] h-[300px] sm:h-[450px] bg-purple-500/10 dark:bg-purple-600/10 rounded-full blur-[80px] sm:blur-[120px] pointer-events-none animate-pulse-glow" style={{ animationDelay: '2.5s' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs sm:text-sm font-semibold bg-blue-100/60 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border border-blue-200/50 dark:border-blue-800/30 mb-5 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-blue-500 mr-2 animate-ping"></span>
              Open for Internships & Projects
            </span>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4 text-slate-900 dark:text-white">
              Hi, I'm <br />
              <span className="text-gradient">
                Mohammad Sanghariyat
              </span>
            </h1>

            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-600 dark:text-slate-300 mb-6 h-8 sm:h-10">
              I am a <span className="text-blue-600 dark:text-blue-400 border-r-2 border-blue-600 dark:border-blue-400 pr-1 animate-pulse">{displayText}</span>
            </h2>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-xl mb-8 leading-relaxed">
              BCA student passionate about building efficient software solutions. Specializing in React frontend apps and algorithmic problem solving using C++, Python, and modern Web Technologies.
            </p>

            {/* Action CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-8">
              <button
                onClick={() => handleScrollTo('projects')}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/30 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                View Projects
                <ArrowRight className="w-5 h-5" />
              </button>
              
              <a
                href="/Mohammad_Sanghariyat_Resume.pdf"
                download
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-slate-800 dark:text-white glass-card border border-slate-200 dark:border-slate-800 hover:bg-slate-100/50 dark:hover:bg-slate-800/50 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                Download Resume
                <Download className="w-5 h-5" />
              </a>
            </div>

            {/* Social Links Bar */}
            <div className="flex items-center gap-4">
              <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 mr-2">Connect:</span>
              <a
                href="https://github.com/Mohammadsanghariyat"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl glass-card text-slate-650 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
                aria-label="GitHub"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com/in/mohammadsanghariyat"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl glass-card text-slate-650 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>
              <a
                href="mailto:mohammadsanghariyat@gmail.com"
                className="p-2.5 rounded-xl glass-card text-slate-650 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Hero Right Visuals (Simulated Code Terminal) */}
          <div className="lg:col-span-5 w-full flex justify-center items-center animate-float">
            <div className="w-full max-w-md rounded-2xl overflow-hidden glass-card shadow-2xl border border-slate-200/50 dark:border-slate-800/50">
              {/* Terminal Window Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-200/40 dark:bg-slate-900/60 border-b border-slate-300/40 dark:border-slate-800/60">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="flex items-center space-x-2 text-xs font-mono text-slate-600 dark:text-slate-400">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>developer.js</span>
                </div>
                <div className="w-4"></div>
              </div>
              
              {/* Terminal Body */}
              <div className="p-5 sm:p-6 font-mono text-xs sm:text-sm leading-relaxed text-left overflow-x-auto bg-slate-50/20 dark:bg-slate-950/20">
                <div>
                  <span className="text-purple-600 dark:text-purple-400">const</span>{' '}
                  <span className="text-blue-600 dark:text-blue-400">developer</span>{' '}
                  <span className="text-slate-800 dark:text-white">=</span>{' '}
                  <span className="text-slate-800 dark:text-white">&#123;</span>
                </div>
                <div className="pl-4">
                  <span className="text-slate-700 dark:text-slate-400">name:</span>{' '}
                  <span className="text-emerald-600 dark:text-emerald-400">'Mohammad Sanghariyat'</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-700 dark:text-slate-400">degree:</span>{' '}
                  <span className="text-emerald-600 dark:text-emerald-400">'BCA (Computer Applications)'</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-700 dark:text-slate-400">passions:</span>{' '}
                  <span className="text-slate-800 dark:text-white">[</span>
                  <span className="text-emerald-600 dark:text-emerald-400">'Coding'</span>,{' '}
                  <span className="text-emerald-600 dark:text-emerald-400">'System Design'</span>
                  <span className="text-slate-800 dark:text-white">]</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-700 dark:text-slate-400">coreTech:</span>{' '}
                  <span className="text-slate-800 dark:text-white">&#123;</span>
                </div>
                <div className="pl-8">
                  <span className="text-slate-700 dark:text-slate-400">languages:</span>{' '}
                  <span className="text-slate-800 dark:text-white">[</span>
                  <span className="text-emerald-600 dark:text-emerald-400">'C++'</span>,{' '}
                  <span className="text-emerald-600 dark:text-emerald-400">'Python'</span>,{' '}
                  <span className="text-emerald-600 dark:text-emerald-400">'JS'</span>
                  <span className="text-slate-800 dark:text-white">]</span>,
                </div>
                <div className="pl-8">
                  <span className="text-slate-700 dark:text-slate-400">frontend:</span>{' '}
                  <span className="text-emerald-600 dark:text-emerald-400">'React'</span>
                </div>
                <div className="pl-4">
                  <span className="text-slate-800 dark:text-white">&#125;</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-700 dark:text-slate-400">solvingProblems:</span>{' '}
                  <span className="text-amber-600 dark:text-amber-400">true</span>
                </div>
                <div>
                  <span className="text-slate-800 dark:text-white">&#125;;</span>
                </div>
                
                {/* Simulated interactive output preview */}
                <div className="mt-6 pt-4 border-t border-slate-300/40 dark:border-slate-800/40">
                  <div className="text-slate-500 dark:text-slate-500 text-[10px] uppercase tracking-wider mb-2">Console Output:</div>
                  <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 text-xs sm:text-sm">
                    <Code2 className="w-4 h-4 shrink-0" />
                    <span>Ready to build amazing software!</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
