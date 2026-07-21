import React from 'react';
import { Award, ShieldCheck, ExternalLink } from 'lucide-react';

export default function Certifications() {
  const certifications = [
    {
      title: "React Frontend Developer Certificate",
      issuer: "Meta (via Coursera)",
      date: "May 2025",
      credentialId: "META-RFD-782",
      verifyUrl: "https://coursera.org",
      skills: ["ReactJS", "Component Architecture", "State Hooks"]
    },
    {
      title: "Python for Everybody",
      issuer: "University of Michigan (via Coursera)",
      date: "Mar 2025",
      credentialId: "UMICH-PY4E-904",
      verifyUrl: "https://coursera.org",
      skills: ["Python Core", "Data Structures", "JSON API requests"]
    },
    {
      title: "Problem Solving (Basic & Intermediate)",
      issuer: "HackerRank",
      date: "Jan 2025",
      credentialId: "HR-PS-561A",
      verifyUrl: "https://hackerrank.com",
      skills: ["Algorithms", "Problem Solving", "C++ Logic"]
    },
    {
      title: "Web Development Bootcamp",
      issuer: "Udemy Professional Certificate",
      date: "Nov 2024",
      credentialId: "UDEMY-WD-1029",
      verifyUrl: "https://udemy.com",
      skills: ["HTML5", "CSS3", "JavaScript", "SQL Fundamentals"]
    }
  ];

  return (
    <section id="certifications" className="py-20 relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-[350px] h-[350px] bg-blue-500/5 dark:bg-blue-600/5 rounded-full blur-[100px] pointer-events-none animate-pulse-glow"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest flex items-center justify-center gap-1.5 mb-2">
            <Award className="w-4 h-4" /> Certifications
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            Licenses & Badges
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {certifications.map((cert, idx) => (
            <div 
              key={idx}
              className="p-6 rounded-2xl glass-card border border-slate-200/50 dark:border-slate-800/50 hover:shadow-lg hover:shadow-blue-500/5 dark:hover:shadow-blue-500/2 hover:-translate-y-1 transition-all duration-300 text-left flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-blue-100/50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border border-blue-200/20 dark:border-blue-800/30 shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-slate-850 dark:text-slate-100 leading-snug">
                        {cert.title}
                      </h3>
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
                        {cert.issuer}
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 bg-slate-200/50 dark:bg-slate-800/40 px-2.5 py-1 rounded-full shrink-0">
                    {cert.date}
                  </span>
                </div>

                {/* Skills Learned */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {cert.skills.map((skill, skillIdx) => (
                    <span 
                      key={skillIdx}
                      className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200/10 dark:border-slate-800/20 text-[10px] font-semibold"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Panel */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-200/30 dark:border-slate-800/40 text-xs text-slate-550 dark:text-slate-400">
                <div className="flex items-center gap-1 font-mono text-[10px]">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  ID: {cert.credentialId}
                </div>
                <a 
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                >
                  Verify
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
