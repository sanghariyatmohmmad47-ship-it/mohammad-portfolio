import React, { useState } from 'react';
import { Mail, Send, AlertCircle, CheckCircle2, MapPin } from 'lucide-react';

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

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' or 'error'

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear field-specific error as user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    // Simulate API request (e.g. Formspree or EmailJS)
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden bg-slate-100/50 dark:bg-slate-900/20">
      {/* Background glow */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-500/5 dark:bg-blue-600/5 rounded-full blur-[100px] pointer-events-none animate-pulse-glow"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest flex items-center justify-center gap-1.5 mb-2">
            <Mail className="w-4 h-4" /> Contact
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            Get In Touch
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          
          {/* Left Column: Contact Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6 text-left">
            <div>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4">
                Let's discuss your next project
              </h3>
              <p className="text-sm text-slate-650 dark:text-slate-400 leading-relaxed mb-6">
                Feel free to reach out to me for internship positions, freelance opportunities, or collaboration on open source projects. I am always excited to learn new things and solve interesting challenges.
              </p>
            </div>

            {/* Info Items */}
            <div className="space-y-4">
              <a 
                href="mailto:mohammadsanghariyat@gmail.com" 
                className="flex items-center gap-4 p-4 rounded-xl glass-card border border-slate-200/50 dark:border-slate-850/40 hover:translate-x-1.5 transition-all duration-200 cursor-pointer"
              >
                <div className="p-2.5 rounded-lg bg-blue-100/50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Email Me</div>
                  <div className="text-sm font-semibold text-slate-700 dark:text-slate-200">mohammadsanghariyat@gmail.com</div>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-xl glass-card border border-slate-200/50 dark:border-slate-855/40 hover:translate-x-1.5 transition-all duration-200">
                <div className="p-2.5 rounded-lg bg-purple-100/50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Location</div>
                  <div className="text-sm font-semibold text-slate-700 dark:text-slate-200">Gujarat, India</div>
                </div>
              </div>
            </div>

            {/* Social Panel */}
            <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
              <div className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-3 uppercase tracking-wider">Follow me on:</div>
              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/Mohammadsanghariyat"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl glass-card text-slate-650 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:scale-105 transition-all duration-205 cursor-pointer"
                >
                  <GithubIcon className="w-5 h-5" />
                </a>
                <a
                  href="https://linkedin.com/in/mohammadsanghariyat"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl glass-card text-slate-650 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:scale-105 transition-all duration-205 cursor-pointer"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="p-6 sm:p-8 rounded-2xl glass-card border border-slate-200/50 dark:border-slate-800/50 text-left space-y-5 shadow-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl text-sm font-medium glass-input focus:outline-none dark:text-white"
                    placeholder="John Doe"
                  />
                  {errors.name && (
                    <div className="flex items-center gap-1 text-red-500 text-xs font-semibold mt-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.name}
                    </div>
                  )}
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl text-sm font-medium glass-input focus:outline-none dark:text-white"
                    placeholder="john@example.com"
                  />
                  {errors.email && (
                    <div className="flex items-center gap-1 text-red-500 text-xs font-semibold mt-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.email}
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl text-sm font-medium glass-input focus:outline-none dark:text-white"
                  placeholder="How can I help you?"
                />
                {errors.subject && (
                  <div className="flex items-center gap-1 text-red-500 text-xs font-semibold mt-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errors.subject}
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl text-sm font-medium glass-input focus:outline-none dark:text-white resize-none"
                  placeholder="Your message goes here..."
                ></textarea>
                {errors.message && (
                  <div className="flex items-center gap-1 text-red-500 text-xs font-semibold mt-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    {errors.message}
                  </div>
                )}
              </div>

              {/* Status Alert Banner */}
              {submitStatus === 'success' && (
                <div className="flex items-center gap-2 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs sm:text-sm font-bold animate-fade-in">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  Thank you! Your message was sent successfully.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 shadow-md shadow-blue-500/10 active:scale-98 disabled:opacity-70 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    Sending Message...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
