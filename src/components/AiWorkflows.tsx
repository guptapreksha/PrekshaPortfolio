import React from 'react';
import { AI_WORKFLOWS } from '../data/portfolioData';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export const AiWorkflows: React.FC = () => {
  return (
    <section id="ai-workflows" className="py-16 md:py-20 bg-[#F9FBFC] dark:bg-[#0B1220]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="space-y-1.5 text-center max-w-xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#1E293B] dark:text-[#F8FAFC]">
            My AI Workflow
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B] dark:text-[#CBD5E1]">
            From first prompt to production — how AI tools speed up each stage.
          </p>
        </div>

        {/* Pipeline: Engineering -> Development -> Deployment */}
        <div className="flex flex-col md:flex-row items-stretch gap-3 md:gap-0">
          {AI_WORKFLOWS.map((wf, idx) => (
            <React.Fragment key={wf.title}>
              <div className="flex-1 p-5 rounded-3xl bg-[#FDFDFC] dark:bg-[#162033] border border-[#D9E6E9] dark:border-[#2B3B4D] shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:border-[#7CC8BE] dark:hover:border-[#7DD3C7] transition-all duration-250 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#88BDA4] dark:text-[#9ECFB8]">
                    {String(idx + 1).padStart(2, '0')} · {wf.category}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-base text-[#1E293B] dark:text-[#F8FAFC]">
                  {wf.title}
                </h3>

                <p className="text-xs text-[#64748B] dark:text-[#CBD5E1] leading-relaxed">
                  {wf.description}
                </p>

                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="px-2.5 py-0.5 rounded-2xl text-[10px] font-mono font-bold bg-[#EBEDE3] dark:bg-[#0B1220] text-[#1E293B] dark:text-[#CBD5E1] border border-[#D9E6E9] dark:border-[#2B3B4D]">
                    {wf.toolUsed}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-2xl text-[10px] font-mono font-bold bg-[#88BDA4]/20 text-[#1E293B] dark:text-[#9ECFB8]">
                    {wf.productivityGain}
                  </span>
                </div>
              </div>

              {/* Connector arrow */}
              {idx < AI_WORKFLOWS.length - 1 && (
                <div className="flex items-center justify-center shrink-0 rotate-90 md:rotate-0 py-1 md:py-0 md:px-3">
                  <ArrowRight className="w-4 h-4 text-[#7CC8BE] dark:text-[#7DD3C7]" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* One-line takeaway */}
        <div className="flex items-center justify-center gap-2 text-xs text-[#64748B] dark:text-[#CBD5E1]">
          <CheckCircle2 className="w-4 h-4 text-[#6BBF7A] shrink-0" />
          <span>Every AI output goes through a manual code review before it ships.</span>
        </div>
      </div>
    </section>
  );
};
