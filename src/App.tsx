import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Process } from './components/Process';
import { AiWorkflows } from './components/AiWorkflows';
import { EducationCertificates } from './components/EducationCertificates';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CaseStudyModal } from './components/CaseStudyModal';
// import { ResumeModal } from './components/ResumeModal';
import { ProjectItem } from './types';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('theme');
    if (saved !== null) {
      return saved === 'dark';
    }
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [resumeModalOpen, setResumeModalOpen] = useState<boolean>(false);
  const [selectedProjectForCaseStudy, setSelectedProjectForCaseStudy] = useState<ProjectItem | null>(null);

  // Sync dark mode class on <html> tag and persist preference
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-[#F9FBFC] dark:bg-[#0B1220] text-[#1E293B] dark:text-[#F8FAFC] font-sans selection:bg-[#6CBFD1] selection:text-[#1E293B] transition-colors duration-300">
      {/* Navigation */}
      <Navbar
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
        openResumeModal={() => setResumeModalOpen(true)}
      />

      {/* Main Content Sections */}
      <main>
        <Hero openResumeModal={() => setResumeModalOpen(true)} />
        <About />
        <Skills />
        <Experience />
        <Projects onSelectProjectForCaseStudy={(proj) => setSelectedProjectForCaseStudy(proj)} />
        <Process />
        <AiWorkflows />
        <EducationCertificates />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Case Study Deep Dive Modal */}
      <CaseStudyModal
        project={selectedProjectForCaseStudy}
        onClose={() => setSelectedProjectForCaseStudy(null)}
      />

      {/* Interactive Resume View Modal */}
      {/* <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      /> */}
    </div>
  );
}
