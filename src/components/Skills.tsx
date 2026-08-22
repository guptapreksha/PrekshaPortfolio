import React from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { Smartphone, Server, Sparkles, Wrench, LucideIcon } from 'lucide-react';

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  'Mobile & Frontend': Smartphone,
  'Backend & APIs': Server,
  'AI & Methodologies': Sparkles,
  'Tools & Platform': Wrench,
};

const CATEGORY_STYLES: Record<string, {
  glow: string;
  bar: string;
  iconBg: string;
  iconColor: string;
  hoverBorder: string;
}> = {
  'Mobile & Frontend': {
    glow: 'from-[#88BDA4]/15 dark:from-[#9ECFB8]/10',
    bar: 'bg-[#88BDA4] dark:bg-[#9ECFB8]',
    iconBg: 'bg-[#88BDA4]/15 dark:bg-[#9ECFB8]/15',
    iconColor: 'text-[#72A88E] dark:text-[#9ECFB8]',
    hoverBorder: 'hover:border-[#88BDA4] dark:hover:border-[#9ECFB8]',
  },
  'Backend & APIs': {
    glow: 'from-[#7CC8BE]/15 dark:from-[#7DD3C7]/10',
    bar: 'bg-[#7CC8BE] dark:bg-[#7DD3C7]',
    iconBg: 'bg-[#7CC8BE]/15 dark:bg-[#7DD3C7]/15',
    iconColor: 'text-[#5FA89E] dark:text-[#7DD3C7]',
    hoverBorder: 'hover:border-[#7CC8BE] dark:hover:border-[#7DD3C7]',
  },
  'AI & Methodologies': {
    glow: 'from-[#F4B860]/15 dark:from-[#F4B860]/10',
    bar: 'bg-[#F4B860]',
    iconBg: 'bg-[#F4B860]/15',
    iconColor: 'text-[#C98A2E] dark:text-[#F4B860]',
    hoverBorder: 'hover:border-[#F4B860] dark:hover:border-[#F4B860]',
  },
  'Tools & Platform': {
    glow: 'from-[#9FBCC4]/20 dark:from-[#9FBCC4]/10',
    bar: 'bg-[#9FBCC4]',
    iconBg: 'bg-[#9FBCC4]/20',
    iconColor: 'text-[#5F8892] dark:text-[#9FBCC4]',
    hoverBorder: 'hover:border-[#9FBCC4] dark:hover:border-[#9FBCC4]',
  },
};

const SKILL_CHIP =
  'px-3 py-1.5 rounded-xl text-xs font-medium bg-[#EBEDE3] dark:bg-[#0B1220] text-[#1E293B] dark:text-[#F8FAFC] border border-[#D9E6E9]/60 dark:border-[#2B3B4D]/60 transition-colors';

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-16 md:py-20 bg-[#F9FBFC] dark:bg-[#0B1220]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header */}
        <div className="space-y-1.5 max-w-xl">
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#1E293B] dark:text-[#F8FAFC]">
            Skills & Domain Expertise
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B] dark:text-[#CBD5E1]">
            Categorized proficiency across mobile development, web architecture, state management, and AI developer tooling.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.category] ?? Sparkles;
            const style = CATEGORY_STYLES[category.category] ?? CATEGORY_STYLES['Tools & Platform'];

            return (
              <div
                key={category.category}
                className={`group relative overflow-hidden p-5 rounded-3xl bg-[#FDFDFC] dark:bg-[#162033] border border-[#D9E6E9] dark:border-[#2B3B4D] shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_18px_40px_rgba(0,0,0,0.09)] hover:-translate-y-1 ${style.hoverBorder} transition-all duration-300 space-y-3.5`}
              >
                {/* Ambient corner glow */}
                <div className={`pointer-events-none absolute -top-10 -right-10 w-32 h-32 rounded-full bg-linear-to-br ${style.glow} to-transparent blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                {/* Accent bar */}
                <div className={`absolute inset-x-0 top-0 h-1 ${style.bar} scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300`} />

                <div className="relative flex items-center gap-3 border-b border-[#E8EEF0] dark:border-[#334155] pb-3">
                  <div className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 ${style.iconBg} ${style.iconColor}`}>
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-sm text-[#1E293B] dark:text-[#F8FAFC]">
                      {category.category}
                    </h3>
                  </div>
                </div>

                <p className="relative text-[11px] text-[#64748B] dark:text-[#CBD5E1] leading-relaxed">
                  {category.description}
                </p>

                {/* Skill Chips */}
                <div className="relative flex flex-wrap gap-2 pt-1">
                  {category.skills.map((skill) => (
                    <span key={skill.name} className={SKILL_CHIP}>
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
