import React from 'react';
import { EDUCATION_LIST, CERTIFICATES_LIST } from '../data/portfolioData';
import { GraduationCap, Award, Calendar, CheckCircle, ExternalLink } from 'lucide-react';

export const EducationCertificates: React.FC = () => {
  return (
    <section className="py-16 md:py-20 bg-[#EBEDE3]/40 dark:bg-[#121B2D]/50 border-y border-[#E8EEF0] dark:border-[#334155]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="space-y-1.5 text-center max-w-xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#1E293B] dark:text-[#F8FAFC]">
            Education & Certifications
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B] dark:text-[#CBD5E1]">
            Academic background in Computer Science and verified technical certifications.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Academic Education */}
          <div className="flex flex-col h-full">
            <div className="flex items-center gap-2 border-b border-[#D9E6E9] dark:border-[#2B3B4D] pb-3 mb-4">
              <GraduationCap className="w-5 h-5 text-[#88BDA4] dark:text-[#9ECFB8]" />
              <h3 className="font-heading font-bold text-lg text-[#1E293B] dark:text-[#F8FAFC]">
                Academic Education
              </h3>
            </div>

            <div className="flex-1 flex flex-col justify-between gap-4">
              {EDUCATION_LIST.map((edu, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-3xl bg-[#FFFFFF] dark:bg-[#162033] border border-[#D9E6E9] dark:border-[#2B3B4D] shadow-[0_10px_30px_rgba(0,0,0,0.04)] space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-2xl text-[10px] font-mono font-bold bg-[#88BDA4]/20 dark:bg-[#9ECFB8]/20 text-[#1E293B] dark:text-[#9ECFB8]">
                      {edu.score}
                    </span>
                    <span className="text-xs font-mono text-[#64748B] dark:text-[#CBD5E1] flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#88BDA4] dark:text-[#9ECFB8]" />
                      {edu.duration}
                    </span>
                  </div>

                  <h4 className="font-heading font-bold text-base text-[#1E293B] dark:text-[#F8FAFC]">
                    {edu.degree}
                  </h4>
                  <p className="text-xs font-semibold text-[#88BDA4] dark:text-[#9ECFB8]">
                    {edu.institution}
                  </p>

                  <ul className="space-y-1 text-xs text-[#64748B] dark:text-[#CBD5E1] pt-1">
                    {edu.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <CheckCircle className="w-3.5 h-3.5 text-[#88BDA4] dark:text-[#9ECFB8] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="flex flex-col h-full">
            <div className="flex items-center gap-2 border-b border-[#D9E6E9] dark:border-[#2B3B4D] pb-3 mb-4">
              <Award className="w-5 h-5 text-[#7CC8BE] dark:text-[#7DD3C7]" />
              <h3 className="font-heading font-bold text-lg text-[#1E293B] dark:text-[#F8FAFC]">
                Verified Certifications
              </h3>
            </div>

            <div className="flex-1 flex flex-col justify-between gap-4">
              {CERTIFICATES_LIST.map((cert, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-3xl bg-[#FFFFFF] dark:bg-[#162033] border border-[#D9E6E9] dark:border-[#2B3B4D] shadow-[0_10px_30px_rgba(0,0,0,0.04)] space-y-2 hover:border-[#7CC8BE] transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-heading font-bold text-base text-[#1E293B] dark:text-[#F8FAFC]">
                      {cert.title}
                    </h4>
                    {cert.date && (
                      <span className="text-[10px] font-mono text-[#64748B] dark:text-[#CBD5E1]">
                        {cert.date}
                      </span>
                    )}
                  </div>

                  <p className="text-xs font-semibold text-[#7CC8BE] dark:text-[#7DD3C7]">
                    Issuer: {cert.issuer}
                  </p>

                  <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
                    {cert.description}
                  </p>

                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#88BDA4] dark:text-[#9ECFB8] hover:text-[#72A88E] dark:hover:text-[#7DD3C7] pt-1"
                    >
                      Verify credential
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
