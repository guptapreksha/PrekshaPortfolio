import React, { useState, useEffect } from 'react';
import { Moon, Sun, Menu, X, FileText, ArrowUpRight, Code2 } from 'lucide-react';

interface NavbarProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  openResumeModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isDarkMode, toggleDarkMode, openResumeModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['hero', 'about', 'skills', 'experience', 'projects', 'process', 'ai-workflows', 'contact'];
      const current = sections.find((section) => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 120 && rect.bottom >= 120;
        }
        return false;
      });

      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Process', href: '#process' },
    { name: 'AI Workflow', href: '#ai-workflows' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'py-3 bg-[#FFFFFF]/90 dark:bg-[#162033]/90 backdrop-blur-md border-b border-[#D9E6E9] dark:border-[#2B3B4D] shadow-sm'
          : 'py-4 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 text-[#1E293B] dark:text-[#F8FAFC] font-heading font-bold text-lg tracking-tight group"
          >
            <div className="w-9 h-9 rounded-2xl bg-[#88BDA4] dark:bg-[#9ECFB8] text-[#1E293B] dark:text-[#0B1220] flex items-center justify-center font-extrabold text-sm shadow-xs group-hover:scale-105 transition-transform duration-250">
              PG
            </div>
            <div className="flex flex-col">
              <span className="leading-none text-[#1E293B] dark:text-[#F8FAFC] font-heading font-bold text-base">
                Preksha Gupta
              </span>
              <span className="text-[11px] font-mono text-[#88BDA4] dark:text-[#9ECFB8] font-medium tracking-wider uppercase mt-0.5 flex items-center gap-1">
                <Code2 className="w-3 h-3 inline" /> Web & Mobile
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-1.5">
            {navLinks.map((link) => {
              const sectionId = link.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-[#88BDA4]/25 dark:bg-[#9ECFB8]/20 text-[#1E293B] dark:text-[#9ECFB8] font-bold'
                      : 'text-[#64748B] dark:text-[#CBD5E1] hover:text-[#1E293B] dark:hover:text-[#F8FAFC] hover:bg-[#EBEDE3]/60 dark:hover:bg-[#162033]'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-2xl text-[#64748B] dark:text-[#CBD5E1] hover:bg-[#EBEDE3] dark:hover:bg-[#162033] transition-colors focus:outline-none"
              aria-label="Toggle dark mode"
              title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-[#F4B860]" /> : <Moon className="w-4 h-4 text-[#1E293B]" />}
            </button>

            {/* Resume Trigger Modal Button */}
            {/* <button
              onClick={openResumeModal}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-semibold text-[#1E293B] dark:text-[#F8FAFC] bg-[#9FBCC4]/30 dark:bg-[#162033] hover:bg-[#9FBCC4]/50 dark:hover:bg-[#1F2C45] transition-all duration-250 ease-in-out border border-[#D9E6E9] dark:border-[#2B3B4D] shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:-translate-y-0.5"
            >
              <FileText className="w-3.5 h-3.5 text-[#88BDA4] dark:text-[#9ECFB8]" />
              <span>Resume</span>
            </button> */}

            {/* Contact CTA */}
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold text-[#1E293B] dark:text-[#0B1220] bg-[#88BDA4] dark:bg-[#9ECFB8] hover:bg-[#72A88E] dark:hover:bg-[#88BDA4] transition-all duration-250 ease-in-out shadow-[0_10px_30px_rgba(0,0,0,0.08)] hover:-translate-y-0.5"
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-2xl text-[#64748B] dark:text-[#CBD5E1] hover:bg-[#EBEDE3] dark:hover:bg-[#162033]"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-[#F4B860]" /> : <Moon className="w-4 h-4 text-[#1E293B]" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-2xl text-[#1E293B] dark:text-[#F8FAFC] hover:bg-[#EBEDE3] dark:hover:bg-[#162033]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#FFFFFF]/95 dark:bg-[#162033]/95 backdrop-blur-xl border-b border-[#D9E6E9] dark:border-[#2B3B4D] px-4 pt-3 pb-6 space-y-3 mt-3 shadow-xl">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-xl text-sm font-medium text-[#1E293B] dark:text-[#F8FAFC] hover:bg-[#EBEDE3] dark:hover:bg-[#0B1220]"
              >
                {link.name}
              </a>
            ))}
          </nav>
          <div className="pt-2 border-t border-[#D9E6E9] dark:border-[#2B3B4D] flex flex-col gap-2">
            {/* <button
              onClick={() => {
                setMobileMenuOpen(false);
                openResumeModal();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-2xl text-sm font-semibold bg-[#EBEDE3] dark:bg-[#0B1220] text-[#1E293B] dark:text-[#F8FAFC] border border-[#D9E6E9] dark:border-[#2B3B4D] hover:-translate-y-0.5 transition-all duration-250"
            >
              <FileText className="w-4 h-4 text-[#88BDA4] dark:text-[#9ECFB8]" />
              View Interactive Resume
            </button> */}

            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-2xl text-sm font-bold bg-[#88BDA4] dark:bg-[#9ECFB8] text-[#1E293B] dark:text-[#0B1220] hover:-translate-y-0.5 transition-all duration-250"
            >
              Get In Touch
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
