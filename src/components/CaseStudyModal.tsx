import React from 'react';
import { X, ExternalLink, Github, CheckCircle2, Zap, Layers } from 'lucide-react';
import { ProjectItem } from '../types';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1220]/75 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FFFFFF] dark:bg-[#162033] rounded-3xl border border-[#D9E6E9] dark:border-[#2B3B4D] shadow-2xl p-6 sm:p-10 space-y-8 no-scrollbar">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-2xl bg-[#EBEDE3] dark:bg-[#0B1220] text-[#1E293B] dark:text-[#F8FAFC] hover:bg-[#DFE2D5] transition-all duration-250"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-2xl text-xs font-semibold bg-[#88BDA4] dark:bg-[#9ECFB8] text-[#1E293B] dark:text-[#0B1220] font-mono font-bold">
              {project.category}
            </span>
            <span className="text-xs font-mono text-[#64748B] dark:text-[#CBD5E1]">Deep-Dive Case Study</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#1E293B] dark:text-[#F8FAFC]">
            {project.title}
          </h2>

          <p className="text-sm text-[#64748B] dark:text-[#CBD5E1] leading-relaxed">
            {project.caseStudy.overview}
          </p>
        </div>

        {/* Hero Image */}
        <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden bg-[#EBEDE3] dark:bg-[#0B1220]">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Architecture Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-5 rounded-3xl bg-[#EBEDE3]/50 dark:bg-[#0B1220] border border-[#D9E6E9] dark:border-[#2B3B4D] space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#1E293B] dark:text-[#9ECFB8]">
              <Layers className="w-4 h-4 text-[#88BDA4]" />
              <span>Architectural Highlights</span>
            </div>

            <ul className="space-y-2 text-xs text-[#1E293B] dark:text-[#CBD5E1]">
              {project.caseStudy.architectureDetails.map((detail, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#88BDA4] dark:text-[#9ECFB8] shrink-0 mt-0.5" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-5 rounded-3xl bg-[#7CC8BE]/15 dark:bg-[#0B1220] border border-[#7CC8BE]/40 dark:border-[#2B3B4D] space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#1E293B] dark:text-[#7DD3C7]">
              <Zap className="w-4 h-4 text-[#7CC8BE]" />
              <span>Verified Metric Gains</span>
            </div>

            <ul className="space-y-2 text-xs text-[#1E293B] dark:text-[#CBD5E1]">
              {project.caseStudy.performanceGains.map((gain, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#7CC8BE] dark:text-[#7DD3C7] shrink-0 mt-0.5" />
                  <span>{gain}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Challenges & My Specific Contribution */}
        <div className="space-y-4">
          <div className="p-5 rounded-3xl bg-[#FDFDFC] dark:bg-[#0B1220] border border-[#D9E6E9] dark:border-[#2B3B4D] space-y-2">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#64748B]">
              My Specific Role & Contribution
            </h4>
            <p className="text-xs sm:text-sm text-[#1E293B] dark:text-[#CBD5E1] leading-relaxed">
              {project.myContribution}
            </p>
          </div>

          <div className="p-5 rounded-3xl bg-[#EBEDE3]/60 dark:bg-[#0B1220] border border-[#D9E6E9] dark:border-[#2B3B4D] space-y-2">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#1E293B] dark:text-[#F8FAFC]">
              Engineering Takeaway & Lessons Learned
            </h4>
            <p className="text-xs text-[#1E293B] dark:text-[#CBD5E1] leading-relaxed">
              {project.caseStudy.lessonsLearned}
            </p>
          </div>
        </div>

        {/* Tech Stack Footer Pills & External Links */}
        <div className="pt-4 border-t border-[#E8EEF0] dark:border-[#334155] flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span key={tech} className="px-2.5 py-1 rounded-2xl text-xs font-mono bg-[#EBEDE3] dark:bg-[#0B1220] text-[#1E293B] dark:text-[#CBD5E1] border border-[#D9E6E9] dark:border-[#2B3B4D]">
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-semibold bg-[#EBEDE3] dark:bg-[#0B1220] text-[#1E293B] dark:text-[#F8FAFC] border border-[#D9E6E9] dark:border-[#2B3B4D] hover:bg-[#DFE2D5] transition-all duration-250 hover:-translate-y-0.5"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub Repo</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold bg-[#88BDA4] dark:bg-[#9ECFB8] text-[#1E293B] dark:text-[#0B1220] hover:bg-[#72A88E] transition-all duration-250 hover:-translate-y-0.5 shadow-[0_10px_30px_rgba(0,0,0,0.08)]"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
