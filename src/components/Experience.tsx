import React from 'react';
import { EXPERIENCE_LIST } from '../data/portfolioData';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-16 md:py-20 bg-[#EBEDE3]/40 dark:bg-[#121B2D]/50 border-y border-[#E8EEF0] dark:border-[#334155]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="space-y-1.5 text-center max-w-xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#1E293B] dark:text-[#F8FAFC]">
            Professional Experience
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B] dark:text-[#CBD5E1]">
            Hands-on software development across agencies, startups, and enterprise applications.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative max-w-4xl mx-auto space-y-6">
          {/* Vertical Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-[#D9E6E9] dark:bg-[#2B3B4D] -translate-x-1/2 hidden md:block" />

          {EXPERIENCE_LIST.map((item, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={item.id}
                className={`relative flex flex-col md:flex-row items-stretch gap-6 ${
                  isEven ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 top-6 w-8 h-8 rounded-2xl bg-[#88BDA4] dark:bg-[#9ECFB8] text-[#1E293B] dark:text-[#0B1220] flex items-center justify-center font-bold text-xs -translate-x-1/2 z-10 shadow-[0_10px_30px_rgba(0,0,0,0.08)] hidden md:flex">
                  <Briefcase className="w-4 h-4" />
                </div>

                {/* Content Card */}
                <div className="w-full md:w-1/2 pl-0 md:px-6">
                  <div className="p-6 rounded-3xl bg-[#FFFFFF] dark:bg-[#162033] border border-[#D9E6E9] dark:border-[#2B3B4D] shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:border-[#88BDA4] dark:hover:border-[#9ECFB8] transition-all duration-250 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E8EEF0] dark:border-[#334155] pb-3">
                      <div>
                        {item.type && (
                          <span className="px-2.5 py-0.5 rounded-2xl text-[10px] font-mono font-bold bg-[#88BDA4]/20 dark:bg-[#9ECFB8]/20 text-[#1E293B] dark:text-[#9ECFB8]">
                            {item.type}
                          </span>
                        )}
                        <h3 className="font-heading font-bold text-base text-[#1E293B] dark:text-[#F8FAFC] mt-1">
                          {item.role}
                        </h3>
                        <p className="text-xs font-semibold text-[#88BDA4] dark:text-[#9ECFB8]">
                          {item.company}
                        </p>
                      </div>

                      <div className="text-right text-[11px] font-mono text-[#64748B] dark:text-[#CBD5E1] space-y-0.5">
                        <div className="flex items-center gap-1 justify-end">
                          <Calendar className="w-3 h-3 text-[#88BDA4] dark:text-[#9ECFB8]" />
                          <span>{item.duration}</span>
                        </div>
                        {item.location && (
                          <div className="flex items-center gap-1 justify-end">
                            <MapPin className="w-3 h-3 text-[#9FBCC4]" />
                            <span>{item.location}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Bullet Achievements */}
                    <div className="space-y-1.5 pt-1">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-[#64748B] font-bold">
                        Key Deliverables & Impact
                      </p>
                      <ul className="space-y-1 text-xs text-[#1E293B] dark:text-[#CBD5E1]">
                        {item.achievements.map((ach, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#88BDA4] dark:text-[#9ECFB8] shrink-0 mt-0.5" />
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Pills */}
                    <div className="pt-2 flex flex-wrap gap-1">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-2xl text-[10px] font-mono bg-[#EBEDE3] dark:bg-[#0B1220] text-[#1E293B] dark:text-[#CBD5E1] border border-[#D9E6E9] dark:border-[#2B3B4D]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Empty Half for balance on desktop */}
                <div className="hidden md:block w-1/2" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
