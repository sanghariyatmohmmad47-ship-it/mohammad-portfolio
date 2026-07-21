import React from 'react';
import { BookOpen, Award, Target, Sparkles } from 'lucide-react';

export default function About() {
  const cards = [
    {
      icon: <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
      title: "Education Focus",
      desc: "Currently pursuing BCA, focusing on software engineering principles, algorithms, and database management systems."
    },
    {
      icon: <Target className="w-6 h-6 text-purple-600 dark:text-purple-400" />,
      title: "Coding Philosophy",
      desc: "Writing clean, readable, and highly maintainable code. Passionate about solving complex issues step-by-step."
    },
    {
      icon: <Award className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />,
      title: "Future Aspirations",
      desc: "Aspiring to become a Full-Stack Software Developer, contributing to impactful open-source and commercial products."
    }
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden bg-slate-100/50 dark:bg-slate-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest flex items-center justify-center gap-1.5 mb-2">
            <Sparkles className="w-4 h-4" /> About Me
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            My Journey as a Developer
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        {/* Section Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Block */}
          <div className="lg:col-span-6 flex flex-col justify-center text-left">
            <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4">
              I am Mohammad Sanghariyat, a computer application student and developer.
            </h3>
            
            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              I am currently pursuing my Bachelor of Computer Applications (BCA). My academic path has allowed me to dive deep into computer science fundamentals, including Object-Oriented Programming (OOPs), Data Structures & Algorithms (DSA), and Database systems.
            </p>
            
            <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
              I find joy in bridging the gap between back-end programming logic and front-end user experience. Whether it's optimization in C++ or crafting interfaces in React, I constantly strive to expand my knowledge and adopt industry best practices.
            </p>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-3 gap-4 border-t border-slate-200 dark:border-slate-800 pt-8">
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-blue-600 dark:text-blue-400">10+</div>
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-1">Projects</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-purple-600 dark:text-purple-400">500+</div>
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-1">LeetCode / DSA</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">BCA</div>
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-1">Student</div>
              </div>
            </div>
          </div>

          {/* Right Highlights Deck */}
          <div className="lg:col-span-6 space-y-6">
            {cards.map((card, idx) => (
              <div 
                key={idx}
                className="p-6 rounded-2xl glass-card flex gap-5 hover:translate-x-2 transition-all duration-300 border border-slate-200/50 dark:border-slate-800/50 text-left"
              >
                <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/40 h-fit shadow-sm shrink-0">
                  {card.icon}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-2">
                    {card.title}
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
