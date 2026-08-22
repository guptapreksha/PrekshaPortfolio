import React from 'react';
import { Code, Smartphone, Zap, Bot } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-[#EBEDE3]/40 dark:bg-[#121B2D]/50 border-y border-[#E8EEF0] dark:border-[#334155]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="space-y-2 text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#1E293B] dark:text-[#F8FAFC]">
            About Preksha Gupta
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B] dark:text-[#CBD5E1]">
            Passionate Web & Mobile Application Developer specialized in cross-platform UI engineering and modern workflow optimization.
          </p>
        </div>

        {/* 2-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Story & Paragraphs */}
          <div className="lg:col-span-7 space-y-4 text-xs sm:text-sm text-[#1E293B] dark:text-[#CBD5E1] leading-relaxed">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFFFF] dark:bg-[#162033] border border-[#D9E6E9] dark:border-[#2B3B4D] shadow-[0_10px_30px_rgba(0,0,0,0.04)] space-y-4">
              <h3 className="font-heading font-bold text-base text-[#1E293B] dark:text-[#F8FAFC]">
                Web Engineer, Increasingly Working in Applied AI
              </h3>
              <p className="text-[#64748B] dark:text-[#CBD5E1]">
                Web and React Native developer (~3 years) building production mobile apps with Expo, TypeScript, and React Query against FastAPI backends. I'm comfortable owning a feature end-to-end — OAuth flows, API contracts, UX specs, and now AI-assisted development pipelines.
              </p>
              <p className="text-[#64748B] dark:text-[#CBD5E1]">
                Increasingly, I work at the intersection of app development and applied AI — integrating LLM tooling (Claude, MCP) into real workflows, from connecting AI agents to Figma, and GitHub for automation, to exploring prompt design for developer tooling.
              </p>
              <p className="text-[#64748B] dark:text-[#CBD5E1]">
                My day-to-day leans heavily on close collaboration with designers and product owners — turning specs into pixel-accurate, type-safe interfaces without losing sight of performance or accessibility. I care about clean architecture as much as shipping speed, and I treat AI tooling as a force multiplier, not a shortcut around code review.
              </p>
            </div>
          </div>

          {/* Core Strengths Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-3.5">
            <div className="p-4 rounded-2xl bg-[#FFFFFF] dark:bg-[#162033] border border-[#D9E6E9] dark:border-[#2B3B4D] shadow-[0_10px_30px_rgba(0,0,0,0.04)] space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-[#1E293B] dark:text-[#F8FAFC]">
                <Smartphone className="w-4 h-4 text-[#88BDA4] dark:text-[#9ECFB8]" />
                <span>React Native & Mobile Performance</span>
              </div>
              <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
                Specialized in Expo, custom native bridges, offline caching, and fluid touch interactions for Android & iOS.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FFFFFF] dark:bg-[#162033] border border-[#D9E6E9] dark:border-[#2B3B4D] shadow-[0_10px_30px_rgba(0,0,0,0.04)] space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-[#1E293B] dark:text-[#F8FAFC]">
                <Code className="w-4 h-4 text-[#9FBCC4] dark:text-[#BFD4DA]" />
                <span>TypeScript & Clean Architecture</span>
              </div>
              <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
                Strict type safety, decoupled modular components, state engines with Zustand & Redux Toolkit.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FFFFFF] dark:bg-[#162033] border border-[#D9E6E9] dark:border-[#2B3B4D] shadow-[0_10px_30px_rgba(0,0,0,0.04)] space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-[#1E293B] dark:text-[#F8FAFC]">
                <Bot className="w-4 h-4 text-[#7CC8BE] dark:text-[#7DD3C7]" />
                <span>Applied AI & MCP Integrations</span>
              </div>
              <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
                Connecting AI agents to Figma & GitHub via MCP, and exploring prompt design for developer tooling.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FFFFFF] dark:bg-[#162033] border border-[#D9E6E9] dark:border-[#2B3B4D] shadow-[0_10px_30px_rgba(0,0,0,0.04)] space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-[#1E293B] dark:text-[#F8FAFC]">
                <Zap className="w-4 h-4 text-[#F4B860]" />
                <span>UI Refinement & Pixel Perfection</span>
              </div>
              <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
                Using Tailwind CSS to build designs that work well on any screen size, meet accessibility color standards, and feel smooth and fast.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
