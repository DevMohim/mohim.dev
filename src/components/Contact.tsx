'use client';

import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Check,
  Copy,
  Sparkles,
  MessageSquare,
  Loader2,
  CheckCircle2,
  ArrowUpRight,
  Clock,
  AlertCircle,
  RotateCcw,
} from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormData = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const RECIPIENT = 'mohimuddin714@gmail.com';

/** Plain-text body used for the prefilled email and the copy-to-clipboard fallback. */
function buildEmailBody(data: FormData): string {
  return [
    data.message.trim(),
    '',
    '————————————',
    `Name: ${data.name.trim()}`,
    `Email: ${data.email.trim()}`,
  ].join('\n');
}

/** Opens the visitor's own email client, fully addressed and composed — no server, no third party. */
function buildMailtoLink(data: FormData): string {
  const subject =
    data.subject.trim() || `Portfolio enquiry from ${data.name.trim() || 'a visitor'}`;
  return `mailto:${RECIPIENT}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(buildEmailBody(data))}`;
}

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Handle form input change
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formError) setFormError(null);
  };

  // Copy to clipboard helper
  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey(null);
    }, 2200);
  };

  // Simulate form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setFormError('Please fill in all required fields (Name, Email, Message).');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setFormError('Please provide a valid email address.');
      return;
    }

    setFormError(null);
    setIsSubmitting(true);

    // Hand the message to the visitor's email client, prefilled and addressed to me.
    // Nothing is stored on this site — the visitor presses "Send" in their own mail app.
    window.location.href = buildMailtoLink(formData);

    window.setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 500);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setIsSubmitted(false);
    setFormError(null);
  };

  return (
    <section
      id="contact"
      className="relative py-20 lg:py-28 bg-white dark:bg-[#09090B] overflow-hidden border-b border-zinc-200/80 dark:border-zinc-900/80"
    >
      {/* Subtle Background Glow Accents */}
      <div
        className="absolute top-1/4 -left-48 w-96 h-96 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.14),transparent_70%)] dark:bg-[radial-gradient(circle_at_center,rgba(79,70,229,0.18),transparent_70%)] rounded-full pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/3 -right-48 w-96 h-96 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.14),transparent_70%)] dark:bg-[radial-gradient(circle_at_center,rgba(147,51,234,0.18),transparent_70%)] rounded-full pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          {/* Badge: GET IN TOUCH */}
          <div data-anim="fade-down" className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold tracking-wider uppercase mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#6366F1]" />
            <span className="bg-gradient-to-r from-[#6366F1] to-[#A855F7] bg-clip-text text-transparent">
              GET IN TOUCH
            </span>
          </div>

          {/* Title */}
          <h2
            data-split
            className="text-3xl md:text-5xl font-bold text-zinc-900 dark:text-[#FAFAFA] tracking-tight leading-[1.2] mb-4"
          >
            Let&apos;s Work Together
          </h2>

          {/* Subtitle */}
          <p data-anim="fade-up" className="text-zinc-600 dark:text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Have a project in mind, a question, or just want to say hi? Feel free to drop a message!
          </p>
        </div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Quick Contact Info (2 Columns width - lg:col-span-2) */}
          <div
            data-anim-stagger="fade-up"
            data-stagger="0.12"
            className="lg:col-span-2 space-y-6"
          >
            
            {/* Introductory Card & Status */}
            <div className="p-6 rounded-2xl bg-zinc-50/80 dark:bg-zinc-900/50 backdrop-blur-md border border-zinc-200/80 dark:border-zinc-800/80 relative overflow-hidden group">
              <div
                className="absolute inset-0 bg-gradient-to-r from-[#6366F1]/5 via-[#8B5CF6]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                aria-hidden="true"
              />
              
              {/* Availability Indicator */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-medium mb-3">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span>Available for New Projects</span>
              </div>

              <h3 className="text-lg font-bold text-zinc-900 dark:text-[#FAFAFA] mb-2">
                Open to Opportunities
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Whether you need a full-stack Next.js web application, an intuitive UI revamp, or dedicated engineering support, I&apos;m ready to collaborate.
              </p>

              {/* Response Time Badge */}
              <div className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-800/60 flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                <Clock className="w-3.5 h-3.5 text-[#8B5CF6]" />
                <span>Typical response time: <strong className="text-zinc-800 dark:text-zinc-300">Under 24 hours</strong></span>
              </div>
            </div>

            {/* Email Card */}
            <div className="p-5 rounded-2xl bg-zinc-50/80 dark:bg-zinc-900/50 backdrop-blur-md border border-zinc-200/80 dark:border-zinc-800/80 hover:border-zinc-300 dark:hover:border-zinc-700/90 transition-all duration-300 group">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-[#6366F1] flex items-center justify-center flex-shrink-0 group-hover:scale-105 group-hover:border-indigo-500/40 group-hover:bg-indigo-500/15 transition-all duration-300">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider font-semibold text-zinc-500 block mb-0.5">
                      Email Me
                    </span>
                    <a
                      href="mailto:mohimuddin714@gmail.com"
                      className="text-sm sm:text-base font-semibold text-zinc-900 dark:text-[#FAFAFA] hover:text-[#8B5CF6] dark:hover:text-[#8B5CF6] transition-colors break-all"
                    >
                      mohimuddin714@gmail.com
                    </a>
                    <p className="text-xs text-zinc-500 mt-0.5">Click to open default email client</p>
                  </div>
                </div>

                {/* Quick Copy Button */}
                <button
                  type="button"
                  onClick={() => handleCopy('mohimuddin714@gmail.com', 'email')}
                  className="p-2 rounded-lg bg-white dark:bg-zinc-800/50 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 border border-zinc-200 dark:border-zinc-700/50 transition-all text-xs flex items-center gap-1 cursor-pointer flex-shrink-0 shadow-2xs"
                  title="Copy email to clipboard"
                  aria-label="Copy email address"
                >
                  {copiedKey === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium hidden sm:inline">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span className="text-[11px] hidden sm:inline">Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Phone / WhatsApp Card */}
            <div className="p-5 rounded-2xl bg-zinc-50/80 dark:bg-zinc-900/50 backdrop-blur-md border border-zinc-200/80 dark:border-zinc-800/80 hover:border-zinc-300 dark:hover:border-zinc-700/90 transition-all duration-300 group">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-purple-500/10 border border-purple-500/20 text-[#8B5CF6] flex items-center justify-center flex-shrink-0 group-hover:scale-105 group-hover:border-purple-500/40 group-hover:bg-purple-500/15 transition-all duration-300">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider font-semibold text-zinc-500 block mb-0.5">
                      Call / WhatsApp
                    </span>
                    <a
                      href="https://wa.me/8801793075097"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm sm:text-base font-semibold text-zinc-900 dark:text-[#FAFAFA] hover:text-[#8B5CF6] dark:hover:text-[#8B5CF6] transition-colors inline-flex items-center gap-1.5"
                    >
                      +880 1793-075097
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                    </a>
                    <p className="text-xs text-zinc-500 mt-0.5">Voice calls &amp; WhatsApp messaging</p>
                  </div>
                </div>

                {/* Quick Copy Button */}
                <button
                  type="button"
                  onClick={() => handleCopy('+8801793075097', 'phone')}
                  className="p-2 rounded-lg bg-white dark:bg-zinc-800/50 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 border border-zinc-200 dark:border-zinc-700/50 transition-all text-xs flex items-center gap-1 cursor-pointer flex-shrink-0 shadow-2xs"
                  title="Copy phone number to clipboard"
                  aria-label="Copy phone number"
                >
                  {copiedKey === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium hidden sm:inline">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Phone className="w-3.5 h-3.5" />
                      <span className="text-[11px] hidden sm:inline">Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Location Card */}
            <div className="p-5 rounded-2xl bg-zinc-50/80 dark:bg-zinc-900/50 backdrop-blur-md border border-zinc-200/80 dark:border-zinc-800/80 hover:border-zinc-300 dark:hover:border-zinc-700/90 transition-all duration-300 group">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-pink-500/10 border border-pink-500/20 text-[#A855F7] flex items-center justify-center flex-shrink-0 group-hover:scale-105 group-hover:border-pink-500/40 group-hover:bg-pink-500/15 transition-all duration-300">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider font-semibold text-zinc-500 block mb-0.5">
                    Location
                  </span>
                  <p className="text-sm sm:text-base font-semibold text-zinc-900 dark:text-[#FAFAFA]">
                    Faridpur, Bangladesh
                  </p>
                  <p className="text-xs text-zinc-500 mt-0.5">
                    Time Zone: GMT+6 (BST) • Open to remote worldwide
                  </p>
                </div>
              </div>
            </div>

            {/* Social Profiles */}
            <div className="pt-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 block mb-3">
                Social Profiles &amp; Networks
              </span>
              <div className="flex items-center gap-3">
                {/* GitHub */}
                <a
                  href="https://github.com/DevMohim"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex items-center justify-center w-11 h-11 rounded-xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-all duration-300 hover:border-[#8B5CF6]/60 hover:shadow-[0_0_20px_rgba(139,92,246,0.35)] hover:-translate-y-0.5 shadow-2xs"
                  aria-label="GitHub Profile"
                >
                  <svg
                    className="w-5 h-5 transition-transform duration-200 group-hover:scale-110"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    />
                  </svg>
                  <span className="sr-only">GitHub</span>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex items-center justify-center w-11 h-11 rounded-xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-all duration-300 hover:border-[#8B5CF6]/60 hover:shadow-[0_0_20px_rgba(139,92,246,0.35)] hover:-translate-y-0.5 shadow-2xs"
                  aria-label="LinkedIn Profile"
                >
                  <svg
                    className="w-5 h-5 transition-transform duration-200 group-hover:scale-110"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                  <span className="sr-only">LinkedIn</span>
                </a>

                {/* Twitter / X */}
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex items-center justify-center w-11 h-11 rounded-xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-all duration-300 hover:border-[#8B5CF6]/60 hover:shadow-[0_0_20px_rgba(139,92,246,0.35)] hover:-translate-y-0.5 shadow-2xs"
                  aria-label="Twitter / X Profile"
                >
                  <svg
                    className="w-4 h-4 transition-transform duration-200 group-hover:scale-110"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                  <span className="sr-only">Twitter / X</span>
                </a>

                {/* WhatsApp Direct Chat */}
                <a
                  href="https://wa.me/8801793075097"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex items-center justify-center w-11 h-11 rounded-xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-all duration-300 hover:border-emerald-500/60 hover:shadow-[0_0_20px_rgba(16,185,129,0.35)] hover:-translate-y-0.5 shadow-2xs"
                  aria-label="Direct WhatsApp Message"
                >
                  <MessageSquare className="w-4.5 h-4.5 transition-transform duration-200 group-hover:scale-110 text-emerald-600 dark:text-emerald-400" />
                  <span className="sr-only">WhatsApp</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Direct Message Form (3 Columns width - lg:col-span-3) */}
          <div data-anim="slide-right" className="lg:col-span-3 relative">
            
            {/* Ambient Background Glow Accent behind the form */}
            <div
              className="absolute -top-16 -right-16 w-80 h-80 bg-gradient-to-br from-[#6366F1]/15 via-[#8B5CF6]/10 to-transparent rounded-full blur-3xl pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-16 -left-16 w-80 h-80 bg-gradient-to-tr from-[#A855F7]/10 via-[#6366F1]/5 to-transparent rounded-full blur-3xl pointer-events-none"
              aria-hidden="true"
            />

            {/* Form Glassmorphism Container */}
            <div className="relative rounded-2xl bg-zinc-50/80 dark:bg-zinc-900/50 backdrop-blur-md border border-zinc-200/80 dark:border-zinc-800/80 p-6 sm:p-8 md:p-10 shadow-xl dark:shadow-2xl transition-all duration-300">
              
              {isSubmitted ? (
                /* Email-draft confirmation with honest fallbacks */
                <div className="py-8 sm:py-12 text-center animate-in fade-in zoom-in-95 duration-300">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center mb-5 shadow-[0_0_30px_rgba(16,185,129,0.25)]">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[#8B5CF6] text-xs font-semibold uppercase tracking-wider mb-2">
                    Email Draft Ready
                  </span>

                  <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-[#FAFAFA] mb-3">
                    One More Step, {formData.name || 'Friend'}!
                  </h3>

                  <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base max-w-md mx-auto leading-relaxed mb-6">
                    Your email app should have opened with a message addressed to{' '}
                    <span className="text-indigo-600 dark:text-indigo-400 font-medium">
                      {RECIPIENT}
                    </span>{' '}
                    — press <span className="font-medium text-zinc-800 dark:text-zinc-200">Send</span>{' '}
                    there and it lands straight in my inbox. If it didn&apos;t open, use an option below.
                  </p>

                  <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3">
                    <a
                      href={buildMailtoLink(formData)}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#A855F7] text-white text-sm font-medium transition-all hover:shadow-[0_0_20px_rgba(139,92,246,0.35)] cursor-pointer"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Reopen Email Draft</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(buildEmailBody(formData), 'body')}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-zinc-800/80 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700/80 text-sm font-medium transition-all cursor-pointer hover:border-zinc-300 dark:hover:border-zinc-600 shadow-xs"
                    >
                      {copiedKey === 'body' ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-500" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-zinc-800/80 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700/80 text-sm font-medium transition-all cursor-pointer hover:border-zinc-300 dark:hover:border-zinc-600 shadow-xs"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Write Another</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* Interactive Form */
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="border-b border-zinc-200 dark:border-zinc-800/80 pb-4 mb-2">
                    <h3 className="text-xl font-bold text-zinc-900 dark:text-[#FAFAFA] mb-1">
                      Send a Direct Message
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      Fill out the form below — it opens in your email app, prefilled and
                      addressed to me.
                    </p>
                  </div>

                  {/* Form Error Banner */}
                  {formError && (
                    <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs flex items-center gap-2.5 animate-in fade-in duration-200">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span>{formError}</span>
                    </div>
                  )}

                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name Input */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 uppercase tracking-wider mb-2"
                      >
                        Your Name <span className="text-[#8B5CF6]">*</span>
                      </label>
                      <input
                        type="text"
                        id="contact-name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your Name"
                        required
                        className="w-full bg-white dark:bg-zinc-900/50 backdrop-blur-md border border-zinc-300 dark:border-zinc-800/80 focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] outline-none text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 rounded-xl px-4 py-3.5 text-sm transition-all duration-200 shadow-2xs"
                      />
                    </div>

                    {/* Email Input */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 uppercase tracking-wider mb-2"
                      >
                        Email Address <span className="text-[#8B5CF6]">*</span>
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your.email@example.com"
                        required
                        className="w-full bg-white dark:bg-zinc-900/50 backdrop-blur-md border border-zinc-300 dark:border-zinc-800/80 focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] outline-none text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 rounded-xl px-4 py-3.5 text-sm transition-all duration-200 shadow-2xs"
                      />
                    </div>
                  </div>

                  {/* Subject Input */}
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 uppercase tracking-wider mb-2"
                    >
                      Subject
                    </label>
                    <input
                      type="text"
                      id="contact-subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Project Inquiry / Collaboration"
                      className="w-full bg-white dark:bg-zinc-900/50 backdrop-blur-md border border-zinc-300 dark:border-zinc-800/80 focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] outline-none text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 rounded-xl px-4 py-3.5 text-sm transition-all duration-200 shadow-2xs"
                    />
                  </div>

                  {/* Message Textarea */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 uppercase tracking-wider"
                      >
                        Message <span className="text-[#8B5CF6]">*</span>
                      </label>
                      <span className="text-[11px] text-zinc-500">
                        {formData.message.length} characters
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your message here..."
                      required
                      className="w-full bg-white dark:bg-zinc-900/50 backdrop-blur-md border border-zinc-300 dark:border-zinc-800/80 focus:border-[#8B5CF6] focus:ring-1 focus:ring-[#8B5CF6] outline-none text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 rounded-xl p-4 text-sm transition-all duration-200 resize-none shadow-2xs"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#A855F7] text-white font-medium rounded-xl py-3.5 px-6 w-full flex items-center justify-center gap-2 hover:opacity-95 hover:shadow-[0_0_25px_rgba(139,92,246,0.4)] transition-all cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed group active:scale-[0.99]"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span>Sending Message...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Privacy / Security Notice */}
                  <p className="text-[11px] text-zinc-500 text-center pt-2">
                    🔒 Opens in your own email app — nothing is stored or sent from this site.
                  </p>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactSection;