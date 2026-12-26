import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowDown, ArrowUpRight, Check, Copy } from '@phosphor-icons/react';
import { PROFILE } from '../data/portfolioData';
import {
  BOOKLY_ADMIN_SHOTS,
  BOOKLY_MOBILE_SHOTS,
  PROJECT_ICONS,
  ROAMLY_AI_SHOTS,
  ROAMLY_MAP_SHOTS,
  type ShowcaseShot,
} from '../data/screenshots';
import { useApp } from '../hooks/useAppContext';
import { EASE_STUDIO, MaskedLine, SPRING_TACTILE } from './MotionPrimitives';

interface HeroSectionProps {
  onOpenLightbox: (images: ShowcaseShot[], startIndex: number) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenLightbox }) => {
  const { locale } = useApp();
  const [copied, setCopied] = useState(false);
  const [stageApp, setStageApp] = useState<'bookly' | 'roamly'>('bookly');

  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });

  // Gentle Apple-style scale & opposing layer parallax on scroll
  const stageScale = useTransform(scrollYProgress, [0, 0.38, 1], [0.955, 1, 0.985]);
  const centerY = useTransform(scrollYProgress, [0, 1], [18, -32]);
  const sideY = useTransform(scrollYProgress, [0, 1], [34, -54]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="top" className="pt-14 pb-20 sm:pt-20 sm:pb-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Quiet Architectural Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_STUDIO }}
          className="flex flex-wrap items-center justify-between gap-3 text-[13px] text-[var(--text-muted)]"
        >
          <span>
            {locale === 'vi'
              ? 'Mobile & Full-Stack Engineer · Hà Nội'
              : 'Mobile & Full-Stack Engineer · Hanoi'}
          </span>
          <span className="font-mono text-[12px]">
            React Native · Flutter · NestJS · FastAPI
          </span>
        </motion.div>

        {/* Direct, Confident Display Title (Zero Cheesy Serif / AI Slogans) */}
        <h1 className="mt-6 max-w-[20ch] text-[42px] font-bold leading-[1.04] tracking-[-0.04em] text-[var(--text-primary)] sm:text-[62px] lg:text-[74px]">
          <MaskedLine delay={0.04}>{PROFILE.name}</MaskedLine>
          <MaskedLine delay={0.14} className="text-[var(--text-muted)]">
            {locale === 'vi'
              ? 'Mobile & Full-Stack Developer.'
              : 'Mobile & Full-Stack Developer.'}
          </MaskedLine>
        </h1>

        {/* Natural Human Intro + Direct Actions */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28, ease: EASE_STUDIO }}
          className="mt-10 grid items-end gap-8 border-t border-[var(--border-hairline)] pt-7 md:grid-cols-[1.2fr_0.8fr]"
        >
          <p className="max-w-[56ch] text-[16px] leading-[1.7] text-[var(--text-secondary)]">
            {locale === 'vi'
              ? 'Gần 2 năm kinh nghiệm phát triển ứng dụng React Native trên iOS & Android, trong đó hơn 1 năm làm sản phẩm bảo hiểm tại ESCS và APUS. Song song với công việc, tôi tự thiết kế và hoàn thiện Bookly và Roamly từ app di động đến backend.'
              : 'Nearly 2 years building React Native apps on iOS & Android, including 1+ year shipping production insurance products at ESCS and APUS. Outside of work, I build complete mobile and backend systems like Bookly and Roamly.'}
          </p>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="btn-solid inline-flex h-10 items-center gap-2 rounded-full px-5 text-[13.5px] font-medium"
              >
                {locale === 'vi' ? 'Xem dự án nổi bật' : 'Selected work'}
                <ArrowDown size={14} aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn-outline inline-flex h-10 items-center gap-2 rounded-full px-4 text-[13.5px] font-medium"
              >
                {copied ? (
                  <>
                    <Check size={14} aria-hidden="true" />
                    <span>{locale === 'vi' ? 'Đã chép email' : 'Copied'}</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} aria-hidden="true" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-5 text-[13px] text-[var(--text-muted)]">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="editorial-link hover:text-[var(--text-primary)]"
              >
                github.com/haevynx
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <span className="tabular-nums">{PROFILE.phone}</span>
            </div>
          </div>
        </motion.div>

        {/* Full-Bleed High-Contrast Studio Showcase Stage */}
        <motion.div
          ref={stageRef}
          style={{ scale: stageScale }}
          className={`relative mt-14 overflow-hidden rounded-[28px] px-5 pt-10 pb-20 transition-colors duration-500 sm:mt-16 sm:px-10 sm:pt-14 sm:pb-24 ${
            stageApp === 'roamly'
              ? 'bg-[radial-gradient(65%_55%_at_50%_15%,rgba(220,249,92,0.14),transparent_68%),radial-gradient(50%_45%_at_82%_85%,rgba(96,165,250,0.14),transparent_68%),linear-gradient(160deg,#131720_0%,#0c0f15_100%)]'
              : 'bg-[radial-gradient(60%_50%_at_78%_15%,rgba(226,115,73,0.16),transparent_68%),linear-gradient(160deg,#161412_0%,#0c0b0a_100%)]'
          }`}
        >
          <AnimatePresence mode="wait">
            {stageApp === 'bookly' ? (
              <motion.div
                key="hero-bookly"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.42, ease: EASE_STUDIO }}
                className="relative mx-auto flex min-h-[340px] max-w-[1040px] items-end justify-center sm:min-h-[470px]"
              >
                {/* Main macOS Dashboard Frame (Primary LCP) */}
                <motion.button
                  type="button"
                  style={{ y: centerY }}
                  onClick={() => onOpenLightbox(BOOKLY_ADMIN_SHOTS, 0)}
                  aria-label={BOOKLY_ADMIN_SHOTS[0].title[locale]}
                  className="mac-frame relative w-[92%] max-w-[780px] text-left transition-transform duration-300 hover:-translate-y-1 sm:mr-28 sm:w-[74%]"
                >
                  <div className="flex h-7 items-center gap-1.5 border-b border-white/10 bg-[#18181b] px-3.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                    <span className="ml-3 font-mono text-[10px] text-zinc-400">
                      admin.bookly.vn — Classic Saigon Barber
                    </span>
                  </div>
                  <img
                    src={BOOKLY_ADMIN_SHOTS[0].src}
                    alt={BOOKLY_ADMIN_SHOTS[0].alt}
                    fetchPriority="high"
                    width={960}
                    height={600}
                    className="block aspect-[16/10] w-full object-cover object-top"
                  />
                </motion.button>

                {/* Overlapping iPhone 1: Home Liquid Glass */}
                <motion.button
                  type="button"
                  style={{ y: sideY }}
                  onClick={() => onOpenLightbox(BOOKLY_MOBILE_SHOTS, 0)}
                  aria-label={BOOKLY_MOBILE_SHOTS[0].title[locale]}
                  className="phone-frame absolute right-2 bottom-0 hidden w-[188px] transition-transform duration-300 hover:-translate-y-1.5 sm:block lg:right-24 lg:w-[216px]"
                >
                  <div className="phone-screen aspect-[9/19.5]">
                    <img
                      src={BOOKLY_MOBILE_SHOTS[0].src}
                      alt={BOOKLY_MOBILE_SHOTS[0].alt}
                      width={240}
                      height={520}
                      className="block h-full w-full object-cover object-top"
                    />
                  </div>
                </motion.button>

                {/* Secondary Companion Phone: QR Check-in */}
                <motion.button
                  type="button"
                  style={{ y: centerY }}
                  onClick={() => onOpenLightbox(BOOKLY_MOBILE_SHOTS, 4)}
                  aria-label={BOOKLY_MOBILE_SHOTS[4].title[locale]}
                  className="phone-frame absolute right-0 bottom-5 hidden w-[170px] opacity-95 transition-transform duration-300 hover:-translate-y-1.5 lg:block"
                >
                  <div className="phone-screen aspect-[9/19.5]">
                    <img
                      src={BOOKLY_MOBILE_SHOTS[4].src}
                      alt={BOOKLY_MOBILE_SHOTS[4].alt}
                      width={200}
                      height={433}
                      className="block h-full w-full object-cover object-top"
                    />
                  </div>
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                key="hero-roamly"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.42, ease: EASE_STUDIO }}
                className="relative mx-auto flex min-h-[340px] max-w-[920px] items-end justify-center gap-5 sm:min-h-[470px] sm:gap-9"
              >
                {/* Left: Home Dark (Acid Lime + Mountain Lake) */}
                <motion.button
                  type="button"
                  style={{ y: sideY }}
                  onClick={() => onOpenLightbox(ROAMLY_AI_SHOTS, 1)}
                  aria-label={ROAMLY_AI_SHOTS[1].title[locale]}
                  className="phone-frame hidden w-[196px] transition-transform duration-300 hover:-translate-y-1.5 sm:block lg:w-[220px]"
                >
                  <div className="phone-screen aspect-[9/19.5]">
                    <img
                      src={ROAMLY_AI_SHOTS[1].src}
                      alt={ROAMLY_AI_SHOTS[1].alt}
                      width={240}
                      height={520}
                      className="block h-full w-full object-cover object-top"
                    />
                  </div>
                </motion.button>

                {/* Center Hero: Detailed Hội An & Đà Nẵng Vector Map + Command Dock */}
                <motion.button
                  type="button"
                  style={{ y: centerY }}
                  onClick={() => onOpenLightbox(ROAMLY_MAP_SHOTS, 1)}
                  aria-label={ROAMLY_MAP_SHOTS[1].title[locale]}
                  className="phone-frame w-[224px] transition-transform duration-300 hover:-translate-y-1.5 sm:w-[248px]"
                >
                  <div className="phone-screen aspect-[9/19.5]">
                    <img
                      src={ROAMLY_MAP_SHOTS[1].src}
                      alt={ROAMLY_MAP_SHOTS[1].alt}
                      width={260}
                      height={563}
                      className="block h-full w-full object-cover object-top"
                    />
                  </div>
                </motion.button>

                {/* Right: Trip Command Center Dark (Đà Lạt 2N1Đ + Live Weather + AI Swap) */}
                <motion.button
                  type="button"
                  style={{ y: sideY }}
                  onClick={() => onOpenLightbox(ROAMLY_AI_SHOTS, 3)}
                  aria-label={ROAMLY_AI_SHOTS[3].title[locale]}
                  className="phone-frame hidden w-[196px] transition-transform duration-300 hover:-translate-y-1.5 md:block lg:w-[220px]"
                >
                  <div className="phone-screen aspect-[9/19.5]">
                    <img
                      src={ROAMLY_AI_SHOTS[3].src}
                      alt={ROAMLY_AI_SHOTS[3].alt}
                      width={240}
                      height={520}
                      className="block h-full w-full object-cover object-top"
                    />
                  </div>
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Quiet Floating Bottom Pill Switcher */}
          <div className="absolute inset-x-0 bottom-5 flex justify-center px-4">
            <div
              role="tablist"
              aria-label="Preview flagship project"
              className="inline-flex items-center gap-1 rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)]/92 p-1 shadow-lg backdrop-blur-md"
            >
              {(['bookly', 'roamly'] as const).map((key) => {
                const active = stageApp === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setStageApp(key)}
                    className={`relative inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[12.5px] font-medium transition-colors ${
                      active
                        ? 'text-[var(--cta-fg)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="hero-stage-pill"
                        transition={SPRING_TACTILE}
                        className="absolute inset-0 rounded-full bg-[var(--cta-bg)]"
                      />
                    )}
                    <img
                      src={PROJECT_ICONS[key]}
                      alt=""
                      width={16}
                      height={16}
                      className="relative z-10 h-4 w-4 rounded-[4px]"
                    />
                    <span className="relative z-10">
                      {key === 'bookly'
                        ? 'Bookly · Barber & Salon SaaS'
                        : 'Roamly · AI Travel & Offline Maps'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
