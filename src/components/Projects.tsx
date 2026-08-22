import React from 'react';
import { PROJECTS_LIST } from '../data/portfolioData';
import { ProjectItem } from '../types';
import { ExternalLink, Github, Sparkles, Layers, ArrowUpRight } from 'lucide-react';

interface ProjectsProps {
  onSelectProjectForCaseStudy: (project: ProjectItem) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProjectForCaseStudy }) => {
  return (
    <section id="projects" className="py-16 md:py-20 bg-[#F9FBFC] dark:bg-[#0B1220]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="space-y-1.5 max-w-xl">
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#1E293B] dark:text-[#F8FAFC]">
            Featured Applications
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B] dark:text-[#CBD5E1]">
            Production mobile & web builds featuring React Native, Zustand, Expo Router, and responsive web UIs.
          </p>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS_LIST.map((project) => (
            <div
              key={project.id}
              className="group relative rounded-3xl bg-[#FDFDFC] dark:bg-[#162033] border border-[#D9E6E9] dark:border-[#2B3B4D] shadow-[0_10px_30px_rgba(0,0,0,0.04)] overflow-hidden hover:border-[#88BDA4] dark:hover:border-[#9ECFB8] transition-all duration-250 flex flex-col justify-between"
            >
              <div>
                {/* Image & Category Pill */}
                <div className="relative h-48 overflow-hidden bg-[#EBEDE3] dark:bg-[#0B1220]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-2xl text-[10px] font-mono font-bold bg-[#FFFFFF]/90 dark:bg-[#162033]/90 text-[#1E293B] dark:text-[#F8FAFC] backdrop-blur-md shadow-2xs">
                      {project.category}
                    </span>
                  </div>

                  {project.caseStudy && (
                    <div className="absolute top-3 right-3">
                      <span className="px-2.5 py-1 rounded-2xl text-[10px] font-mono font-bold bg-[#88BDA4] dark:bg-[#9ECFB8] text-[#1E293B] dark:text-[#0B1220] flex items-center gap-1 shadow-2xs">
                        <Sparkles className="w-3 h-3" /> Case Study
                      </span>
                    </div>
                  )}
                </div>

                {/* Card Content */}
                <div className="p-5 space-y-3">
                  <div className="space-y-1">
                    <h3 className="font-heading font-bold text-base text-[#1E293B] dark:text-[#F8FAFC] group-hover:text-[#88BDA4] dark:group-hover:text-[#9ECFB8] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-[#64748B] dark:text-[#CBD5E1] line-clamp-2 leading-relaxed">
                      {project.shortDescription}
                    </p>
                  </div>

                  {/* High level impact snippet */}
                  <div className="p-2.5 rounded-2xl bg-[#EBEDE3]/50 dark:bg-[#0B1220] border border-[#D9E6E9] dark:border-[#2B3B4D] text-[11px] text-[#1E293B] dark:text-[#CBD5E1] space-y-0.5">
                    <span className="font-mono text-[10px] uppercase text-[#88BDA4] dark:text-[#9ECFB8] font-bold block">
                      Architectural Highlight
                    </span>
                    <p className="line-clamp-1">{project.myContribution}</p>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1 pt-1">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-2xl text-[10px] font-mono bg-[#EBEDE3] dark:bg-[#0B1220] text-[#1E293B] dark:text-[#CBD5E1] border border-[#D9E6E9] dark:border-[#2B3B4D]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="p-5 pt-0 flex items-center justify-between gap-2 border-t border-[#E8EEF0] dark:border-[#334155] mt-3 pt-3">
                <button
                  onClick={() => onSelectProjectForCaseStudy(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E293B] dark:text-[#9ECFB8] hover:text-[#72A88E] transition-colors"
                >
                  <Layers className="w-3.5 h-3.5 text-[#88BDA4] dark:text-[#9ECFB8]" />
                  <span>Deep Dive Case Study</span>
                </button>

                <div className="flex items-center gap-1.5">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-2xl bg-[#EBEDE3] dark:bg-[#0B1220] text-[#1E293B] dark:text-[#CBD5E1] hover:bg-[#DFE2D5] transition-all duration-250 hover:-translate-y-0.5"
                      aria-label="GitHub Repository"
                    >
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-2xl bg-[#88BDA4] dark:bg-[#9ECFB8] text-[#1E293B] dark:text-[#0B1220] hover:bg-[#72A88E] transition-all duration-250 hover:-translate-y-0.5"
                      aria-label="Live Demo"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
