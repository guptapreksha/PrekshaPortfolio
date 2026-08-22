import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#162033] dark:bg-[#0B1220] text-[#CBD5E1] py-10 border-t border-[#2B3B4D] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand & Title */}
          <div className="space-y-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <div className="w-8 h-8 rounded-2xl bg-[#9ECFB8] text-[#0B1220] flex items-center justify-center font-extrabold text-xs shadow-2xs">
                PG
              </div>
              <span className="font-heading font-bold text-base text-[#F8FAFC]">
                Preksha Gupta
              </span>
            </div>
            <p className="text-xs text-[#CBD5E1] font-mono">
              Web & React Native Developer | AI-Integrated Development
            </p>
          </div>

          {/* Quick Nav Links */}
          <nav className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-[#CBD5E1]">
            <a href="#about" className="hover:text-[#9ECFB8] transition-colors">About</a>
            <a href="#skills" className="hover:text-[#9ECFB8] transition-colors">Skills</a>
            <a href="#experience" className="hover:text-[#9ECFB8] transition-colors">Experience</a>
            <a href="#projects" className="hover:text-[#9ECFB8] transition-colors">Projects</a>
            <a href="#process" className="hover:text-[#9ECFB8] transition-colors">Process</a>
            <a href="#ai-workflows" className="hover:text-[#9ECFB8] transition-colors">AI Workflow</a>
            <a href="#contact" className="hover:text-[#9ECFB8] transition-colors">Contact</a>
          </nav>

          {/* Social Icons & Back To Top */}
          <div className="flex items-center gap-2.5">
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-2xl bg-[#2B3B4D] text-[#F8FAFC] hover:bg-[#334155] transition-all duration-250 hover:-translate-y-0.5"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-2xl bg-[#2B3B4D] text-[#F8FAFC] hover:bg-[#334155] transition-all duration-250 hover:-translate-y-0.5"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="p-2 rounded-2xl bg-[#2B3B4D] text-[#F8FAFC] hover:bg-[#334155] transition-all duration-250 hover:-translate-y-0.5"
              aria-label="Send Email"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              className="p-2 rounded-2xl bg-[#9ECFB8] text-[#0B1220] hover:bg-[#88BDA4] transition-all duration-250 hover:-translate-y-0.5 shadow-[0_10px_30px_rgba(0,0,0,0.08)] ml-1 font-bold"
              aria-label="Scroll back to top"
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Copyright Divider */}
        <div className="pt-4 border-t border-[#2B3B4D] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#CBD5E1] font-mono">
          <p>© {new Date().getFullYear()} Preksha Gupta. All rights reserved.</p>
          <p>
            Engineered with React, TypeScript & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};
