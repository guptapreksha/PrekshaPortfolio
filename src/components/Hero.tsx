import React from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  FileText,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Phone
} from 'lucide-react';
import { PERSONAL_INFO, HIGHLIGHT_STATS } from '../data/portfolioData';

interface HeroProps {
  openResumeModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ openResumeModal }) => {
  return (
    <section id="hero" className="relative pt-24 pb-12 md:pt-32 md:pb-16 overflow-hidden bg-[#F9FBFC] dark:bg-[#0B1220]">
      {/* Soft Pastel Background Accents */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-full max-w-7xl h-72 bg-gradient-to-r from-[#88BDA4]/20 via-[#7CC8BE]/15 to-[#9FBCC4]/20 dark:from-[#9ECFB8]/10 dark:via-[#7DD3C7]/10 dark:to-[#BFD4DA]/10 blur-3xl pointer-events-none -z-10 rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Content */}
        <div className="max-w-3xl space-y-4">
          {/* Status Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-2xl bg-[#EBEDE3] dark:bg-[#162033] text-[#1E293B] dark:text-[#F8FAFC] border border-[#D9E6E9] dark:border-[#2B3B4D] text-xs font-medium shadow-[0_10px_30px_rgba(0,0,0,0.04)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#6BBF7A] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#6BBF7A]"></span>
            </span>
            <span>{PERSONAL_INFO.statusText}</span>
          </div>

          {/* Main Headline */}
          <div className="space-y-1.5">
            <p className="text-xs font-semibold font-mono text-[#88BDA4] dark:text-[#9ECFB8] uppercase tracking-widest">
              Hello, I'm {PERSONAL_INFO.name}
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-[#1E293B] dark:text-[#F8FAFC] tracking-tight leading-tight">
              Web & React Native Developer
            </h1>
            <p className="text-xs sm:text-sm font-medium text-[#64748B] dark:text-[#CBD5E1] flex items-center gap-1.5 pt-1">
              <Sparkles className="w-3.5 h-3.5 text-[#F4B860] shrink-0" />
              <span>AI-Integrated Engineering | Prompt Workflows</span>
            </p>
          </div>

          {/* Value Proposition */}
          <p className="text-xs sm:text-sm text-[#64748B] dark:text-[#CBD5E1] max-w-xl leading-relaxed">
            {PERSONAL_INFO.tagline}
          </p>

          {/* CTA Buttons - Matching Specs: Rounded-2xl, 250ms ease, gentle lift */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl text-xs sm:text-sm font-bold text-[#1E293B] dark:text-[#0B1220] bg-[#88BDA4] dark:bg-[#9ECFB8] hover:bg-[#72A88E] dark:hover:bg-[#88BDA4] shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all duration-250 ease-in-out hover:-translate-y-0.5"
            >
              <span>View Projects</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>

            {/* <button
              onClick={openResumeModal}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl text-xs sm:text-sm font-semibold text-[#1E293B] dark:text-[#F8FAFC] bg-[#EBEDE3] dark:bg-[#162033] hover:bg-[#DFE2D5] dark:hover:bg-[#1F2C45] border border-[#D9E6E9] dark:border-[#2B3B4D] shadow-[0_10px_30px_rgba(0,0,0,0.04)] transition-all duration-250 ease-in-out hover:-translate-y-0.5"
            >
              <FileText className="w-3.5 h-3.5 text-[#88BDA4] dark:text-[#9ECFB8]" />
              <span>Interactive Resume</span>
            </button> */}
          </div>

          {/* Social Links */}
          <div className="pt-3 flex flex-wrap items-center gap-2 text-xs">
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-[#9FBCC4]/20 dark:bg-[#162033] text-[#1E293B] dark:text-[#CBD5E1] border border-[#D9E6E9] dark:border-[#2B3B4D] hover:bg-[#9FBCC4]/40 transition-all duration-250 hover:-translate-y-0.5 font-medium"
            >
              <Linkedin className="w-3.5 h-3.5 text-[#88BDA4] dark:text-[#9ECFB8]" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3 opacity-60" />
            </a>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-[#EBEDE3] dark:bg-[#162033] text-[#1E293B] dark:text-[#CBD5E1] border border-[#D9E6E9] dark:border-[#2B3B4D] hover:bg-[#DFE2D5] transition-all duration-250 hover:-translate-y-0.5 font-medium"
            >
              <Github className="w-3.5 h-3.5 text-[#88BDA4] dark:text-[#9ECFB8]" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3 opacity-60" />
            </a>

            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-[#9FBCC4]/20 dark:bg-[#162033] text-[#1E293B] dark:text-[#CBD5E1] border border-[#D9E6E9] dark:border-[#2B3B4D] hover:bg-[#9FBCC4]/40 transition-all duration-250 hover:-translate-y-0.5 font-medium"
            >
              <Mail className="w-3.5 h-3.5 text-[#88BDA4] dark:text-[#9ECFB8]" />
              <span>Email</span>
            </a>

            <a
              href={`tel:${PERSONAL_INFO.phone}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-[#EBEDE3] dark:bg-[#162033] text-[#1E293B] dark:text-[#CBD5E1] border border-[#D9E6E9] dark:border-[#2B3B4D] hover:bg-[#DFE2D5] transition-all duration-250 hover:-translate-y-0.5 font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-[#7CC8BE]" />
              <span>{PERSONAL_INFO.phone}</span>
            </a>
          </div>
        </div>

        {/* Minimal Highlight Stats Grid */}
        <div className="mt-12 pt-6 border-t border-[#E8EEF0] dark:border-[#334155] grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {HIGHLIGHT_STATS.map((stat, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#FDFDFC] dark:bg-[#162033] border border-[#D9E6E9] dark:border-[#2B3B4D] shadow-[0_10px_30px_rgba(0,0,0,0.04)] text-center space-y-1"
            >
              <p className="text-3xl sm:text-4xl font-heading font-extrabold text-[#1E293B] dark:text-[#F8FAFC]">
                {stat.value}
              </p>
              <h4 className="text-sm font-bold text-[#88BDA4] dark:text-[#9ECFB8]">
                {stat.label}
              </h4>
              <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
                {stat.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
