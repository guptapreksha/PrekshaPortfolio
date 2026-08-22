import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Mail, Phone, MapPin, Linkedin, Github, Send, CheckCircle2 } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-16 md:py-20 bg-[#EBEDE3]/40 dark:bg-[#121B2D]/50 border-t border-[#E8EEF0] dark:border-[#334155]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="space-y-1.5 text-center max-w-xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#1E293B] dark:text-[#F8FAFC]">
            Let's Build Something Together
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B] dark:text-[#CBD5E1]">
            Open for full-time web & React Native roles, project collaborations, and tech discussions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 rounded-3xl bg-[#FFFFFF] dark:bg-[#162033] border border-[#D9E6E9] dark:border-[#2B3B4D] shadow-[0_10px_30px_rgba(0,0,0,0.04)] space-y-4">
              <h3 className="font-heading font-bold text-base text-[#1E293B] dark:text-[#F8FAFC]">
                Contact Information
              </h3>

              <div className="space-y-3 text-xs">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center gap-3 p-3 rounded-2xl bg-[#EBEDE3]/60 dark:bg-[#0B1220] border border-[#D9E6E9] dark:border-[#2B3B4D] hover:border-[#88BDA4] transition-all duration-250 group"
                >
                  <div className="p-2.5 rounded-2xl bg-[#88BDA4]/20 dark:bg-[#9ECFB8]/20 text-[#1E293B] dark:text-[#9ECFB8] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#64748B] block font-mono">Email Address</span>
                    <span className="font-semibold text-[#1E293B] dark:text-[#F8FAFC] group-hover:text-[#88BDA4] dark:group-hover:text-[#9ECFB8]">
                      {PERSONAL_INFO.email}
                    </span>
                  </div>
                </a>

                <a
                  href={`tel:${PERSONAL_INFO.phone}`}
                  className="flex items-center gap-3 p-3 rounded-2xl bg-[#EBEDE3]/60 dark:bg-[#0B1220] border border-[#D9E6E9] dark:border-[#2B3B4D] hover:border-[#88BDA4] transition-all duration-250 group"
                >
                  <div className="p-2.5 rounded-2xl bg-[#7CC8BE]/20 dark:bg-[#7DD3C7]/20 text-[#1E293B] dark:text-[#7DD3C7] shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#64748B] block font-mono">Phone</span>
                    <span className="font-semibold text-[#1E293B] dark:text-[#F8FAFC] group-hover:text-[#7CC8BE]">
                      {PERSONAL_INFO.phone}
                    </span>
                  </div>
                </a>

                <div className="flex items-center gap-3 p-3 rounded-2xl bg-[#EBEDE3]/60 dark:bg-[#0B1220] border border-[#D9E6E9] dark:border-[#2B3B4D]">
                  <div className="p-2.5 rounded-2xl bg-[#9FBCC4]/20 dark:bg-[#BFD4DA]/20 text-[#1E293B] dark:text-[#BFD4DA] shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#64748B] block font-mono">Location</span>
                    <span className="font-semibold text-[#1E293B] dark:text-[#F8FAFC]">
                      {PERSONAL_INFO.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* Social Buttons */}
              <div className="pt-2 border-t border-[#E8EEF0] dark:border-[#334155] space-y-2">
                <span className="text-[10px] font-mono uppercase text-[#64748B] font-bold block">
                  Professional Networks
                </span>
                <div className="flex gap-2">
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 p-2.5 rounded-2xl bg-[#EBEDE3] dark:bg-[#0B1220] text-[#1E293B] dark:text-[#CBD5E1] border border-[#D9E6E9] dark:border-[#2B3B4D] hover:bg-[#DFE2D5] text-xs font-semibold transition-all duration-250 hover:-translate-y-0.5"
                  >
                    <Linkedin className="w-3.5 h-3.5 text-[#88BDA4] dark:text-[#9ECFB8]" />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 p-2.5 rounded-2xl bg-[#EBEDE3] dark:bg-[#0B1220] text-[#1E293B] dark:text-[#CBD5E1] border border-[#D9E6E9] dark:border-[#2B3B4D] hover:bg-[#DFE2D5] text-xs font-semibold transition-all duration-250 hover:-translate-y-0.5"
                  >
                    <Github className="w-3.5 h-3.5 text-[#88BDA4] dark:text-[#9ECFB8]" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 rounded-3xl bg-[#FFFFFF] dark:bg-[#162033] border border-[#D9E6E9] dark:border-[#2B3B4D] shadow-[0_10px_30px_rgba(0,0,0,0.04)] space-y-4"
            >
              <h3 className="font-heading font-bold text-base text-[#1E293B] dark:text-[#F8FAFC]">
                Send a Message
              </h3>

              {submitted && (
                <div className="p-3.5 rounded-2xl bg-[#6BBF7A]/20 border border-[#6BBF7A]/50 text-[#1E293B] dark:text-[#F8FAFC] text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#6BBF7A] shrink-0" />
                  <span>Thank you! Your message has been sent successfully.</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-mono font-bold text-[#1E293B] dark:text-[#CBD5E1]">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Sarah Jenkins"
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F9FBFC] dark:bg-[#0B1220] border border-[#D9E6E9] dark:border-[#2B3B4D] text-xs text-[#1E293B] dark:text-[#F8FAFC] focus:outline-none focus:border-[#88BDA4] dark:focus:border-[#9ECFB8] transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-mono font-bold text-[#1E293B] dark:text-[#CBD5E1]">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. sarah@company.com"
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F9FBFC] dark:bg-[#0B1220] border border-[#D9E6E9] dark:border-[#2B3B4D] text-xs text-[#1E293B] dark:text-[#F8FAFC] focus:outline-none focus:border-[#88BDA4] dark:focus:border-[#9ECFB8] transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-mono font-bold text-[#1E293B] dark:text-[#CBD5E1]">
                  Subject
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. React Native Mobile App Inquiry"
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F9FBFC] dark:bg-[#0B1220] border border-[#D9E6E9] dark:border-[#2B3B4D] text-xs text-[#1E293B] dark:text-[#F8FAFC] focus:outline-none focus:border-[#88BDA4] dark:focus:border-[#9ECFB8] transition-colors"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-mono font-bold text-[#1E293B] dark:text-[#CBD5E1]">
                  Message *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your project, role, or inquiry..."
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F9FBFC] dark:bg-[#0B1220] border border-[#D9E6E9] dark:border-[#2B3B4D] text-xs text-[#1E293B] dark:text-[#F8FAFC] focus:outline-none focus:border-[#88BDA4] dark:focus:border-[#9ECFB8] transition-colors resize-none"
                />
              </div>

              {/* Submit Button - Matching Specs: Rounded-2xl, soft shadow, 250ms ease, gentle lift */}
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl text-xs font-bold text-[#1E293B] dark:text-[#0B1220] bg-[#88BDA4] dark:bg-[#9ECFB8] hover:bg-[#72A88E] dark:hover:bg-[#88BDA4] shadow-[0_10px_30px_rgba(0,0,0,0.08)] transition-all duration-250 ease-in-out hover:-translate-y-0.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Direct Message</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
