import React from 'react';
import { PROCESS_STEPS } from '../data/portfolioData';
import {
  CheckCircle,
  Search,
  Figma,
  Code2,
  Layers,
  Database,
  CheckCircle2,
  Rocket,
  Activity,
  LucideIcon,
} from 'lucide-react';

const STEP_ICONS: Record<string, LucideIcon> = {
  Search,
  Figma,
  Code2,
  Layers,
  Database,
  CheckCircle2,
  Rocket,
  Activity,
};

export const Process: React.FC = () => {
  return (
    <section id="process" className="py-16 md:py-20 bg-[#EBEDE3]/40 dark:bg-[#121B2D]/50 border-y border-[#E8EEF0] dark:border-[#334155]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="space-y-1.5 text-center max-w-xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#1E293B] dark:text-[#F8FAFC]">
            Development Workflow
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B] dark:text-[#CBD5E1]">
            From first requirement to production release — the step-by-step process behind every build.
          </p>
        </div>

        {/* Step-by-step Timeline */}
        <div className="overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="relative flex gap-6 min-w-max sm:min-w-0 sm:grid sm:grid-cols-4 lg:grid-cols-8">
            {/* Connecting line */}
            <div className="hidden sm:block absolute top-[22px] left-0 right-0 h-0.5 bg-[#88BDA4]/40 dark:bg-[#9ECFB8]/30" />

            {PROCESS_STEPS.map((step) => {
              const Icon = STEP_ICONS[step.icon] ?? Code2;

              return (
                <div key={step.stepNumber} className="relative w-[200px] sm:w-auto shrink-0 space-y-3">
                  {/* Node: icon circle + step number badge */}
                  <div className="relative flex justify-center sm:justify-start">
                    <div className="relative z-10 w-11 h-11 rounded-full bg-[#FFFFFF] dark:bg-[#162033] border-2 border-[#88BDA4] dark:border-[#9ECFB8] flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
                      <Icon className="w-4.5 h-4.5 text-[#72A88E] dark:text-[#9ECFB8]" />
                      <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#88BDA4] dark:bg-[#9ECFB8] text-[#FFFFFF] dark:text-[#0B1220] text-[10px] font-extrabold flex items-center justify-center border-2 border-[#EBEDE3] dark:border-[#121B2D]">
                        {Number(step.stepNumber)}
                      </span>
                    </div>
                  </div>

                  {/* Card */}
                  <div className="p-4 rounded-2xl bg-[#FFFFFF] dark:bg-[#162033] border border-[#D9E6E9] dark:border-[#2B3B4D] shadow-[0_10px_30px_rgba(0,0,0,0.04)] space-y-2 text-center sm:text-left">
                    <h3 className="font-heading font-bold text-sm text-[#1E293B] dark:text-[#F8FAFC]">
                      {step.title}
                    </h3>
                    <p className="text-[11px] text-[#88BDA4] dark:text-[#9ECFB8] font-mono font-semibold">
                      {step.subtitle}
                    </p>
                    <p className="text-xs text-[#64748B] dark:text-[#CBD5E1] leading-relaxed">
                      {step.description}
                    </p>

                    {/* Deliverables */}
                    <div className="pt-2 border-t border-[#E8EEF0] dark:border-[#334155] space-y-1 text-xs">
                      {step.deliverables.map((del, i) => (
                        <div key={i} className="flex items-center justify-center sm:justify-start gap-1.5 text-[11px] text-[#1E293B] dark:text-[#CBD5E1]">
                          <CheckCircle className="w-3 h-3 text-[#88BDA4] dark:text-[#9ECFB8] shrink-0" />
                          <span>{del}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
