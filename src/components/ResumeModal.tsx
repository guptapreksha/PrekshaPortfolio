import React, { useState } from 'react';
import { X, Printer, Copy, FileText } from 'lucide-react';
import { PERSONAL_INFO, EXPERIENCE_LIST, PROJECTS_LIST, EDUCATION_LIST, CERTIFICATES_LIST } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyRaw = () => {
    const rawText = `
PREKSHA GUPTA
${PERSONAL_INFO.phone} | ${PERSONAL_INFO.email} | linkedin/prekshagupta1510 | github/guptapreksha

EDUCATION
• B.Tech (CS), SKIT Jaipur | CGPA: 9.2

SKILLS
• React Native, React.js, TypeScript, Zustand, Redux, Expo, Node.js, Express, Claude Code

EXPERIENCE
• Dotsquares — Associate Programmer (Aug 2025 – Present)
• Codebird Technologies — Frontend Developer (Mar 2024 – Jun 2025)
• TREES Enterprise — Frontend Developer (Jun 2023 – Feb 2024)
`;
    navigator.clipboard.writeText(rawText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1220]/75 backdrop-blur-md animate-fade-in print:p-0 print:bg-white print:static">
      <div className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-[#FFFFFF] dark:bg-[#162033] rounded-3xl border border-[#D9E6E9] dark:border-[#2B3B4D] shadow-2xl p-6 sm:p-8 space-y-6 no-scrollbar print:shadow-none print:border-none print:max-h-none print:p-0 print:text-black">
        {/* Header Control */}
        <div className="flex items-center justify-between border-b border-[#E8EEF0] dark:border-[#334155] pb-3 print:hidden">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#88BDA4] dark:text-[#9ECFB8]" />
            <h3 className="font-heading font-bold text-base text-[#1E293B] dark:text-[#F8FAFC]">
              Resume Preview
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyRaw}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-2xl text-xs font-semibold bg-[#EBEDE3] dark:bg-[#0B1220] text-[#1E293B] dark:text-[#CBD5E1] border border-[#D9E6E9] dark:border-[#2B3B4D] hover:bg-[#DFE2D5] transition-all duration-250 hover:-translate-y-0.5"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{copied ? 'Copied!' : 'Copy Text'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl text-xs font-bold bg-[#88BDA4] dark:bg-[#9ECFB8] text-[#1E293B] dark:text-[#0B1220] hover:bg-[#72A88E] transition-all duration-250 hover:-translate-y-0.5 shadow-[0_10px_30px_rgba(0,0,0,0.08)]"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-2xl text-[#64748B] hover:text-[#1E293B] dark:hover:text-[#F8FAFC]"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-5 text-[#1E293B] dark:text-[#CBD5E1] text-xs sm:text-sm leading-relaxed">
          <div className="text-center space-y-1 border-b border-[#E8EEF0] dark:border-[#334155] pb-4">
            <h1 className="text-2xl font-heading font-bold text-[#1E293B] dark:text-[#F8FAFC] uppercase">
              PREKSHA GUPTA
            </h1>
            <p className="text-xs text-[#88BDA4] dark:text-[#9ECFB8] font-mono font-semibold">
              Web & React Native Developer
            </p>
            <p className="text-xs font-mono text-[#64748B] pt-0.5">
              {PERSONAL_INFO.phone} • {PERSONAL_INFO.email} • linkedin.com/in/prekshagupta1510
            </p>
          </div>

          {/* Experience */}
          <div className="space-y-3">
            <h2 className="text-xs font-heading font-bold uppercase text-[#1E293B] dark:text-[#F8FAFC] border-b border-[#E8EEF0] dark:border-[#334155] pb-1">
              EXPERIENCE
            </h2>
            {EXPERIENCE_LIST.map((exp) => (
              <div key={exp.id} className="space-y-1">
                <div className="flex justify-between font-semibold text-xs">
                  <span>{exp.role} — <span className="text-[#88BDA4] dark:text-[#9ECFB8]">{exp.company}</span></span>
                  <span className="font-mono text-[#64748B] text-[11px]">{exp.duration}</span>
                </div>
                <ul className="list-disc list-inside space-y-0.5 text-xs text-[#64748B] dark:text-[#CBD5E1]">
                  {exp.achievements.map((a, i) => (
                    <li key={i}>{a}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Projects */}
          <div className="space-y-3">
            <h2 className="text-xs font-heading font-bold uppercase text-[#1E293B] dark:text-[#F8FAFC] border-b border-[#E8EEF0] dark:border-[#334155] pb-1">
              KEY PROJECTS
            </h2>
            {PROJECTS_LIST.map((proj) => (
              <div key={proj.id} className="space-y-0.5">
                <h3 className="font-semibold text-xs text-[#1E293B] dark:text-[#F8FAFC]">
                  {proj.title}
                </h3>
                <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">{proj.shortDescription}</p>
              </div>
            ))}
          </div>

          {/* Education */}
          <div className="space-y-1">
            <h2 className="text-xs font-heading font-bold uppercase text-[#1E293B] dark:text-[#F8FAFC] border-b border-[#E8EEF0] dark:border-[#334155] pb-1">
              EDUCATION & CERTIFICATIONS
            </h2>
            {EDUCATION_LIST.map((edu, idx) => (
              <p key={idx} className="text-xs">
                <strong>{edu.degree}</strong>, {edu.institution} ({edu.score})
              </p>
            ))}
            {CERTIFICATES_LIST.map((c, idx) => (
              <p key={idx} className="text-xs">
                <strong>{c.title}</strong> — {c.issuer}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
