import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, EnvelopeSimple } from '@phosphor-icons/react';
import { PROFILE } from '../data/portfolioData';
import { useApp } from '../hooks/useAppContext';
import { EASE_STUDIO, EditorialReveal } from './MotionPrimitives';

export const ContactSection: React.FC = () => {
  const { locale } = useApp();
  const [copied, setCopied] = useState(false);
  const [composerOpen, setComposerOpen] = useState(false);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[Portfolio] ${name.trim() || 'Hello'} — Trao đổi công việc`,
    );
    const body = encodeURIComponent(message.trim());
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <footer id="contact" className="border-t border-[var(--border-hairline)]">
      <div className="mx-auto max-w-[1200px] px-5 pt-24 pb-12 sm:px-8 sm:pt-32">
        <EditorialReveal>
          <p className="font-mono text-[12px] text-[var(--text-muted)]">
            {locale === 'vi' ? 'Liên hệ' : 'Get in touch'}
          </p>

          <h2 className="mt-3 max-w-[18ch] text-[34px] font-bold leading-[1.08] tracking-[-0.035em] text-[var(--text-primary)] sm:text-[48px]">
            {locale === 'vi' ? 'Liên hệ trao đổi công việc.' : 'Get in touch.'}
          </h2>

          {/* Oversized Direct Email Row */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="editorial-link font-display text-[24px] font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-[36px]"
            >
              {PROFILE.email}
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="btn-outline inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-[12.5px] font-medium"
            >
              {copied ? (
                <>
                  <Check size={14} aria-hidden="true" />
                  <span>{locale === 'vi' ? 'Đã chép' : 'Copied'}</span>
                </>
              ) : (
                <>
                  <Copy size={14} aria-hidden="true" />
                  <span>{locale === 'vi' ? 'Sao chép' : 'Copy'}</span>
                </>
              )}
            </button>
          </div>

          {/* Direct Metadata Links */}
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-[14.5px] text-[var(--text-secondary)]">
            <a
              href={`tel:${PROFILE.phoneHref}`}
              className="editorial-link tabular-nums hover:text-[var(--text-primary)]"
            >
              {PROFILE.phone}
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="editorial-link hover:text-[var(--text-primary)]"
            >
              github.com/haevynx
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <span>{PROFILE.location[locale]}</span>
            <button
              type="button"
              onClick={() => setComposerOpen((v) => !v)}
              className="editorial-link text-[var(--text-primary)]"
            >
              <EnvelopeSimple size={15} aria-hidden="true" />
              {composerOpen
                ? locale === 'vi'
                  ? 'Ẩn lời nhắn nhanh'
                  : 'Hide quick note'
                : locale === 'vi'
                  ? 'Viết lời nhắn nhanh'
                  : 'Write a quick note'}
            </button>
          </div>

          {/* Progressive-Disclosure Quick Composer */}
          <AnimatePresence>
            {composerOpen && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: EASE_STUDIO }}
                onSubmit={handleSend}
                className="mt-8 max-w-[560px] overflow-hidden"
              >
                <div className="space-y-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={locale === 'vi' ? 'Tên của bạn' : 'Your name'}
                    className="w-full rounded-lg border border-[var(--border-default)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:outline-none"
                  />
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      locale === 'vi'
                        ? 'Nội dung muốn trao đổi...'
                        : 'What would you like to discuss...'
                    }
                    className="w-full resize-none rounded-lg border border-[var(--border-default)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="btn-solid inline-flex h-9 items-center gap-2 rounded-full px-4 text-[13px] font-medium"
                  >
                    {locale === 'vi' ? 'Mở ứng dụng Mail' : 'Open Mail app'}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </EditorialReveal>

        {/* Quiet Colophon */}
        <div className="mt-20 flex flex-col justify-between gap-2 border-t border-[var(--border-hairline)] pt-6 font-mono text-[11.5px] text-[var(--text-muted)] sm:flex-row">
          <span>{PROFILE.name} · Mobile &amp; Full-Stack Engineer</span>
          <span>© {new Date().getFullYear()} {PROFILE.handle}</span>
        </div>
      </div>
    </footer>
  );
};
