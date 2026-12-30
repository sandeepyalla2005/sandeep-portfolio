import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import {
  CONTACT_CONFIG,
  SITE_META,
  SOCIAL_LINKS,
  SocialLink,
} from '../data/portfolioData';
import { RevealBlock, SectionTag } from '../animations/Reveal';
import MagneticButton from '../animations/MagneticButton';

interface ContactSectionProps {
  onSocialClick: (link: SocialLink) => void;
  onDownloadResume: () => void;
  onNotice: (message: string) => void;
}

type SubmitStatus = 'idle' | 'submitting' | 'sent' | 'mailto-opened' | 'error';

export default function ContactSection({
  onSocialClick,
  onDownloadResume,
  onNotice,
}: ContactSectionProps) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopied(true);
      onNotice(`Copied email: ${SITE_META.email}`);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      onNotice(`Email: ${SITE_META.email}`);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;

    if (CONTACT_CONFIG.formEndpoint) {
      setStatus('submitting');
      try {
        const res = await fetch(CONTACT_CONFIG.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error('Submission failed');
        setStatus('sent');
        setForm({ name: '', email: '', subject: '', message: '' });
        onNotice('Thank you! Your message was sent successfully.');
      } catch {
        setStatus('error');
        onNotice(
          `Could not reach the form endpoint. Please email ${CONTACT_CONFIG.directEmail} directly.`
        );
      }
      return;
    }

    const subject = encodeURIComponent(
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    window.location.href = `mailto:${CONTACT_CONFIG.directEmail}?subject=${subject}&body=${body}`;
    setStatus('mailto-opened');
    onNotice(
      `Opened your email app addressed to ${CONTACT_CONFIG.directEmail}. Set formEndpoint in src/data/portfolioData.ts for direct server submission.`
    );
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-studio-muted/70 px-5 pb-24 pt-24 sm:px-8 lg:px-12 lg:pb-32 lg:pt-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="studio-rule mb-16" aria-hidden="true" />

        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <RevealBlock>
            <SectionTag index="06" label="Contact" accent="lavender" />
            <h2
              id="contact-heading"
              className="font-display text-4xl font-bold leading-[0.98] tracking-[-0.04em] text-ink-950 sm:text-5xl lg:text-6xl"
            >
              <span className="block">Have an idea?</span>
              <span className="block text-electric-600">Let&apos;s build it.</span>
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink-600">
              Open to AI/ML engineering roles, full-stack collaborations, and meaningful
              product experiments.
            </p>

            <div className="mt-8 space-y-2.5">
              {SOCIAL_LINKS.map((link) => {
                const Icon =
                  link.id === 'github'
                    ? Github
                    : link.id === 'linkedin'
                      ? Linkedin
                      : link.id === 'leetcode'
                        ? Code2
                        : link.id === 'phone'
                          ? Phone
                          : Mail;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => onSocialClick(link)}
                    className="group flex w-full max-w-md items-center justify-between rounded-2xl border border-studio-line bg-studio-surface px-4 py-3 text-left shadow-sm transition-all hover:border-electric-400"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-electric-50 text-electric-600">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-ink-950">{link.label}</p>
                        <p className="font-mono text-xs text-ink-500">{link.handle}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-ink-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-electric-600" />
                  </button>
                );
              })}

              <div className="flex max-w-md items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-studio-lineStrong bg-studio-surface px-4 py-3 text-xs font-semibold text-ink-950 transition-colors hover:border-electric-500 hover:text-electric-700"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      Email Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-electric-600" />
                      Copy Email Address
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={onDownloadResume}
                className="group flex w-full max-w-md items-center justify-between rounded-2xl bg-ink-950 px-4 py-3.5 text-left text-white transition-colors hover:bg-electric-600"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                    <Download className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">Download Resume</p>
                    <p className="font-mono text-xs text-white/70">{SITE_META.resumeFileName}</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-white/70" />
              </button>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.08}>
            <form onSubmit={handleSubmit} className="studio-panel rounded-[1.85rem] p-6 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-500"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => {
                      setStatus('idle');
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                    }}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-studio-line bg-studio-canvas px-4 py-3 text-sm text-ink-950 placeholder:text-ink-400 transition-colors focus:border-electric-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-500"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => {
                      setStatus('idle');
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                    }}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-studio-line bg-studio-canvas px-4 py-3 text-sm text-ink-950 placeholder:text-ink-400 transition-colors focus:border-electric-500 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-500"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => {
                    setStatus('idle');
                    setForm((prev) => ({ ...prev, subject: e.target.value }));
                  }}
                  placeholder="Role, project idea, or collaboration"
                  className="w-full rounded-xl border border-studio-line bg-studio-canvas px-4 py-3 text-sm text-ink-950 placeholder:text-ink-400 transition-colors focus:border-electric-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-500"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => {
                    setStatus('idle');
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                  }}
                  placeholder="Tell me about what you're building..."
                  className="w-full resize-none rounded-xl border border-studio-line bg-studio-canvas px-4 py-3 text-sm text-ink-950 placeholder:text-ink-400 transition-colors focus:border-electric-500 focus:bg-white focus:outline-none"
                />
              </div>

              <p className="mt-3 text-[11px] leading-relaxed text-ink-500">
                {CONTACT_CONFIG.formEndpoint
                  ? 'Messages submit directly to the configured backend endpoint.'
                  : `No backend endpoint attached yet: submitting opens your email app addressed to ${CONTACT_CONFIG.directEmail}. Set formEndpoint in portfolioData.ts for direct delivery.`}
              </p>

              <MagneticButton
                type="submit"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink-950 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-electric-600"
              >
                {status === 'sent' ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    Message Sent
                  </>
                ) : status === 'submitting' ? (
                  <>Sending...</>
                ) : status === 'mailto-opened' ? (
                  <>
                    <Mail className="h-4 w-4" />
                    Email App Opened
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </MagneticButton>
            </form>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
