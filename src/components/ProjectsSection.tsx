import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ArrowsLeftRight,
} from '@phosphor-icons/react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import {
  BOOKLY_ADMIN_SHOTS,
  BOOKLY_MOBILE_SHOTS,
  PROJECT_ICONS,
  ROAMLY_AI_SHOTS,
  ROAMLY_MAP_SHOTS,
  type ShowcaseShot,
} from '../data/screenshots';
import { useApp } from '../hooks/useAppContext';
import { EASE_STUDIO, EditorialReveal, SPRING_TACTILE } from './MotionPrimitives';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onOpenLightbox: (images: ShowcaseShot[], startIndex: number) => void;
}

/**
 * Interactive Dark / Light Theme Peel Slider — authentic proof of @bookly/design-tokens parity
 */
const ThemePeelCompare: React.FC<{
  darkShot: ShowcaseShot;
  lightShot: ShowcaseShot;
  onInspect: (idx: number) => void;
}> = ({ darkShot, lightShot, onInspect }) => {
  const { locale } = useApp();
  const [split, setSplit] = useState(54);

  return (
    <div className="rounded-[22px] bg-[var(--bg-stage)] p-4 sm:p-6">
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[var(--text-secondary)]">
        <span className="font-medium text-[var(--text-primary)]">
          {locale === 'vi'
            ? 'Executive Dashboard · Kéo thanh để so sánh Dark / Light'
            : 'Executive Dashboard · Drag to compare Dark / Light'}
        </span>
        <button
          type="button"
          onClick={() => onInspect(0)}
          className="font-mono text-[11px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
        >
          {locale === 'vi' ? 'Phóng to ↗' : 'Expand ↗'}
        </button>
      </div>

      <div className="mac-frame relative select-none">
        <div className="flex h-7 items-center justify-between border-b border-white/10 bg-[#18181b] px-3.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          <span className="font-mono text-[10px] text-zinc-400">
            admin.bookly.vn/overview · 63.313.000 ₫
          </span>
          <span className="font-mono text-[10px] text-zinc-400">
            {split}%
          </span>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0e0e10]">
          {/* Base: Light Mode */}
          <img
            src={lightShot.src}
            alt={lightShot.alt}
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top"
          />

          {/* Top Clipped: Dark Mode */}
          <img
            src={darkShot.src}
            alt={darkShot.alt}
            loading="lazy"
            decoding="async"
            style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top"
          />

          {/* Crisp Vertical Divider & Drag Handle */}
          <div
            aria-hidden="true"
            style={{ left: `${split}%` }}
            className="pointer-events-none absolute inset-y-0 z-10 w-px -translate-x-1/2 bg-white/85 shadow-[0_0_12px_rgba(0,0,0,0.65)]"
          >
            <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-[#121214]/90 text-white shadow-lg backdrop-blur-md">
              <ArrowsLeftRight size={15} />
            </div>
          </div>

          {/* Labels */}
          <span className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-full bg-black/75 px-2.5 py-0.5 font-mono text-[10px] text-white backdrop-blur-sm">
            Dark
          </span>
          <span className="pointer-events-none absolute right-3 bottom-3 z-10 rounded-full bg-white/90 px-2.5 py-0.5 font-mono text-[10px] text-zinc-900 backdrop-blur-sm">
            Light
          </span>

          {/* Accessible Native Range Input Overlay for Butter Drag + Keyboard */}
          <input
            type="range"
            min={6}
            max={94}
            value={split}
            aria-label={
              locale === 'vi'
                ? 'So sánh giao diện Dark và Light của Bookly Dashboard'
                : 'Compare Dark and Light themes on Bookly Dashboard'
            }
            onChange={(e) => setSplit(Number(e.target.value))}
            className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
          />
        </div>
      </div>
    </div>
  );
};

/**
 * Opposing Vertical Scroll Parallax 3-Phone Triptych
 */
const ParallaxPhoneTriptych: React.FC<{
  shots: ShowcaseShot[];
  allShots: ShowcaseShot[];
  indices: [number, number, number];
  caption: string;
  onOpenLightbox: (images: ShowcaseShot[], idx: number) => void;
}> = ({ shots, allShots, indices, caption, onOpenLightbox }) => {
  const { locale } = useApp();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const ySide = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const yCenter = useTransform(scrollYProgress, [0, 1], [-14, 18]);

  return (
    <div ref={ref} className="rounded-[22px] bg-[var(--bg-stage)] px-4 pt-8 pb-6 sm:px-7 sm:pt-10">
      <div className="grid grid-cols-3 items-start gap-3 sm:gap-5">
        {indices.map((shotIndex, pos) => {
          const shot = shots[shotIndex];
          const isCenter = pos === 1;
          return (
            <motion.button
              key={shot.src}
              type="button"
              style={{ y: isCenter ? yCenter : ySide }}
              onClick={() => onOpenLightbox(allShots, shotIndex)}
              className={`group text-left ${isCenter ? 'mt-5 sm:mt-8' : ''}`}
            >
              <div className="phone-frame transition-transform duration-300 group-hover:-translate-y-1.5">
                <div className="phone-screen aspect-[9/19.5]">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    loading="lazy"
                    decoding="async"
                    className="block h-full w-full object-cover object-top"
                  />
                </div>
              </div>
              <p className="mt-3 text-center text-[12px] font-medium text-[var(--text-primary)]">
                {shot.title[locale]}
              </p>
            </motion.button>
          );
        })}
      </div>
      <p className="mt-6 text-center text-[12.5px] text-[var(--text-muted)]">
        {caption}
      </p>
    </div>
  );
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onSelectProject,
  onOpenLightbox,
}) => {
  const { locale } = useApp();
  const [roamlyMapMode, setRoamlyMapMode] = useState<'day' | 'night'>('day');

  const bookly = PROJECTS.find((p) => p.id === 'bookly')!;
  const roamly = PROJECTS.find((p) => p.id === 'roamly')!;
  const archive = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="projects" className="border-t border-[var(--border-hairline)]">
      <div className="mx-auto max-w-[1200px] px-5 py-24 sm:px-8 sm:py-32">
        {/* Quiet Section Opener */}
        <EditorialReveal className="mb-20 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[12px] text-[var(--text-muted)]">
              {locale === 'vi' ? 'Dự án flagship' : 'Selected work'}
            </p>
            <h2 className="mt-2 text-[30px] font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-[38px]">
              {locale === 'vi' ? 'Dự án đã xây dựng.' : 'Selected projects.'}
            </h2>
          </div>
          <p className="max-w-[36ch] text-[14px] leading-relaxed text-[var(--text-secondary)]">
            {locale === 'vi'
              ? 'Bấm vào bất kỳ màn hình nào để xem ảnh độ phân giải gốc.'
              : 'Click any screen to inspect full-resolution captures.'}
          </p>
        </EditorialReveal>

        {/* ==================== STORY 1: BOOKLY ==================== */}
        <article className="grid items-start gap-12 border-t border-[var(--border-hairline)] pt-14 lg:grid-cols-[0.4fr_0.6fr] lg:gap-16">
          {/* Left Sticky Story */}
          <div className="lg:sticky lg:top-24">
            <div className="flex items-center gap-3.5">
              <img
                src={PROJECT_ICONS.bookly}
                alt="Bookly icon"
                width={48}
                height={48}
                loading="lazy"
                className="h-12 w-12"
              />
              <div>
                <h3 className="text-[30px] font-bold leading-none tracking-[-0.035em] text-[var(--text-primary)]">
                  {bookly.name}
                </h3>
                <p className="mt-1 font-mono text-[12px] text-[var(--text-muted)]">
                  {bookly.period} · Monorepo
                </p>
              </div>
            </div>

            <p className="mt-6 text-[16px] leading-[1.7] text-[var(--text-secondary)]">
              {locale === 'vi'
                ? 'Hệ thống đặt lịch và quản lý cửa hàng cho Barber Shop & Hair Salon, gồm ứng dụng khách hàng viết bằng React Native (23 màn hình), trang quản trị cho chủ tiệm và backend NestJS + PostgreSQL.'
                : 'Booking and shop management platform for Barber Shops & Hair Salons, combining a 23-screen React Native customer app, a web admin console, and a NestJS + PostgreSQL backend.'}
            </p>

            {/* Clean Hairline Facts (Zero Box Soup) */}
            <dl className="mt-7 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              <div className="py-3.5">
                <dt className="text-[13.5px] font-semibold text-[var(--text-primary)]">
                  {locale === 'vi'
                    ? 'Chống double-booking 3 lớp'
                    : '3-layer double-booking defense'}
                </dt>
                <dd className="mt-1 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                  {locale === 'vi'
                    ? 'Idempotency-Key + pg_advisory_xact_lock + PostgreSQL Exclusion Constraint (23P01), kiểm chứng bằng E2E concurrency tests.'
                    : 'Idempotency-Key, per-staff advisory locks & PostgreSQL btree_gist Exclusion Constraint (23P01), verified by concurrent E2E tests.'}
                </dd>
              </div>

              <div className="py-3.5">
                <dt className="text-[13.5px] font-semibold text-[var(--text-primary)]">
                  {locale === 'vi'
                    ? 'Giá dịch vụ 3 tầng & Single-Flight Auth'
                    : '3-tier pricing & Single-Flight auth'}
                </dt>
                <dd className="mt-1 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                  {locale === 'vi'
                    ? 'Ưu tiên staff → branch → base kèm price snapshot, Argon2id, Refresh Token Rotation & lưu Keychain.'
                    : 'staff → branch → base override precedence with order snapshots, Argon2id, token rotation & Keychain storage.'}
                </dd>
              </div>

              <div className="py-3.5">
                <dt className="text-[13.5px] font-semibold text-[var(--text-primary)]">
                  {locale === 'vi'
                    ? 'Quy trình thương mại & Docker Production'
                    : 'Commercial ops & Docker production'}
                </dt>
                <dd className="mt-1 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                  {locale === 'vi'
                    ? 'Walk-in POS + in biên lai, QR Check-in, Loyalty 5 tem, Waitlist, Chat 1-1, Resend OTP & Cloudflare R2 SigV4.'
                    : 'Walk-in POS + receipts, QR Check-in, Loyalty stamp cards, Waitlist, 1-on-1 Chat, Resend OTP & SigV4 R2/S3 storage.'}
                </dd>
              </div>
            </dl>

            <p className="mt-5 font-mono text-[11.5px] leading-relaxed text-[var(--text-muted)]">
              React Native 0.88 · TypeScript · NestJS 11 · PostgreSQL 16 · Prisma · React 19 · HeroUI v3 · Docker
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onSelectProject(bookly)}
                className="btn-solid inline-flex h-10 items-center gap-2 rounded-full px-5 text-[13px] font-medium"
              >
                {locale === 'vi' ? 'Kiến trúc & bài toán kỹ thuật' : 'Architecture & deep dive'}
                <ArrowRight size={14} aria-hidden="true" />
              </button>
              <a
                href={bookly.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="editorial-link text-[13.5px] font-medium text-[var(--text-primary)]"
              >
                GitHub
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Scrolling Artboards */}
          <div className="space-y-6">
            {/* Artboard 1: Interactive Dark / Light Peel Slider */}
            <ThemePeelCompare
              darkShot={BOOKLY_ADMIN_SHOTS[0]}
              lightShot={BOOKLY_ADMIN_SHOTS[1]}
              onInspect={(idx) => onOpenLightbox(BOOKLY_ADMIN_SHOTS, idx)}
            />

            {/* Artboard 2: Scroll-Parallax 3-Phone Triptych */}
            <ParallaxPhoneTriptych
              shots={BOOKLY_MOBILE_SHOTS}
              allShots={BOOKLY_MOBILE_SHOTS}
              indices={[0, 3, 4]}
              caption={
                locale === 'vi'
                  ? 'Bookly Mobile · Khám phá Liquid Glass, Xác nhận Voucher LUMI100K & Vé QR Check-in'
                  : 'Bookly Mobile · Liquid Glass Discovery, LUMI100K Voucher Checkout & ISO QR Boarding Pass'
              }
              onOpenLightbox={onOpenLightbox}
            />

            {/* Artboard 3: Operations Split (Timeline + Kanban) */}
            <div className="grid gap-4 sm:grid-cols-2">
              {[BOOKLY_ADMIN_SHOTS[2], BOOKLY_ADMIN_SHOTS[3]].map((shot, idx) => (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => onOpenLightbox(BOOKLY_ADMIN_SHOTS, idx + 2)}
                  className="group rounded-[20px] bg-[var(--bg-stage)] p-4 text-left"
                >
                  <div className="mac-frame transition-transform duration-300 group-hover:-translate-y-1">
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      loading="lazy"
                      decoding="async"
                      className="block aspect-[16/10] w-full object-cover object-top"
                    />
                  </div>
                  <p className="mt-3 text-[13px] font-semibold text-[var(--text-primary)]">
                    {shot.title[locale]}
                  </p>
                  <p className="mt-0.5 text-[12px] leading-relaxed text-[var(--text-secondary)]">
                    {shot.caption[locale]}
                  </p>
                </button>
              ))}
            </div>

            {/* Artboard 4: Remaining Deep Mobile Screens (Search, Branch, Loyalty) */}
            <div className="grid grid-cols-3 gap-3 rounded-[22px] bg-[var(--bg-stage)] p-4 sm:gap-5 sm:p-6">
              {[1, 2, 5].map((i) => {
                const shot = BOOKLY_MOBILE_SHOTS[i];
                return (
                  <button
                    key={shot.src}
                    type="button"
                    onClick={() => onOpenLightbox(BOOKLY_MOBILE_SHOTS, i)}
                    className="group text-left"
                  >
                    <div className="phone-frame transition-transform duration-300 group-hover:-translate-y-1">
                      <div className="phone-screen aspect-[9/19.5]">
                        <img
                          src={shot.src}
                          alt={shot.alt}
                          loading="lazy"
                          decoding="async"
                          className="block h-full w-full object-cover object-top"
                        />
                      </div>
                    </div>
                    <p className="mt-2.5 text-center text-[11.5px] font-medium text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]">
                      {shot.title[locale]}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </article>

        {/* ==================== STORY 2: ROAMLY ==================== */}
        <article className="mt-28 grid items-start gap-12 border-t border-[var(--border-hairline)] pt-14 lg:grid-cols-[0.4fr_0.6fr] lg:gap-16">
          {/* Left Sticky Story */}
          <div className="lg:sticky lg:top-24">
            <div className="flex items-center gap-3.5">
              <img
                src={PROJECT_ICONS.roamly}
                alt="Roamly icon"
                width={48}
                height={48}
                loading="lazy"
                className="h-12 w-12"
              />
              <div>
                <h3 className="text-[30px] font-bold leading-none tracking-[-0.035em] text-[var(--text-primary)]">
                  {roamly.name}
                </h3>
                <p className="mt-1 font-mono text-[12px] text-[var(--text-muted)]">
                  {roamly.period} · Flutter + FastAPI
                </p>
              </div>
            </div>

            <p className="mt-6 text-[16px] leading-[1.7] text-[var(--text-secondary)]">
              {locale === 'vi'
                ? 'Ứng dụng lập lịch trình du lịch bằng AI cho iOS & Android viết bằng Flutter và FastAPI. Gợi ý điểm đến dựa trên tọa độ thật từ PostGIS và hỗ trợ tải sẵn bản đồ vector để dùng khi không có mạng.'
                : 'AI travel planner for iOS & Android built with Flutter and FastAPI. Generates day-by-day itineraries from real PostGIS place data and supports downloadable offline vector maps.'}
            </p>

            <dl className="mt-7 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              <div className="py-3.5">
                <dt className="text-[13.5px] font-semibold text-[var(--text-primary)]">
                  {locale === 'vi'
                    ? 'Bản đồ Vector Offline (.pmtiles) & OSRM'
                    : 'True Offline Vector Maps & OSRM'}
                </dt>
                <dd className="mt-1 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                  {locale === 'vi'
                    ? 'Tự vẽ style Day & Obsidian Night trên MapLibre GL, tuyến lái xe OSRM thực tế và tải gói bản đồ thành phố từ Cloudflare R2/MinIO.'
                    : 'Handcrafted Day & Obsidian Night MapLibre GL styles, real OSRM driving routes & compact regional .pmtiles packs from R2/MinIO.'}
                </dd>
              </div>

              <div className="py-3.5">
                <dt className="text-[13.5px] font-semibold text-[var(--text-primary)]">
                  {locale === 'vi'
                    ? 'AI Co-pilot có tọa độ thật PostGIS'
                    : 'PostGIS-grounded AI Co-pilot'}
                </dt>
                <dd className="mt-1 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                  {locale === 'vi'
                    ? 'Stream lịch trình SSE bằng Gemini & OpenAI, đổi từng điểm đến trong 1 chạm và tối ưu thứ tự di chuyển theo địa lý.'
                    : 'SSE itinerary generation via Gemini & OpenAI, 1-tap contextual stop swapping & geospatial day route optimization.'}
                </dd>
              </div>

              <div className="py-3.5">
                <dt className="text-[13.5px] font-semibold text-[var(--text-primary)]">
                  {locale === 'vi'
                    ? 'Offline-First SQLite & Chuẩn App Store'
                    : 'Offline-first SQLite & App Store ready'}
                </dt>
                <dd className="mt-1 text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
                  {locale === 'vi'
                    ? 'Đồng bộ hàng đợi Outbox, chia chi tiêu nhóm đa tiền tệ, Apple/Google Sign-in, RevenueCat Pro, song ngữ VI/EN & Sentry.'
                    : 'SQLite outbox sync, multi-currency group expense split, Apple/Google Sign-in, RevenueCat Pro, VI/EN & Sentry.'}
                </dd>
              </div>
            </dl>

            <p className="mt-5 font-mono text-[11.5px] leading-relaxed text-[var(--text-muted)]">
              Flutter 3 · Riverpod · MapLibre GL · PMTiles · FastAPI · PostGIS · Redis/ARQ · Gemini · RevenueCat
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onSelectProject(roamly)}
                className="btn-solid inline-flex h-10 items-center gap-2 rounded-full px-5 text-[13px] font-medium"
              >
                {locale === 'vi' ? 'Kiến trúc & bài toán kỹ thuật' : 'Architecture & deep dive'}
                <ArrowRight size={14} aria-hidden="true" />
              </button>
              <a
                href={roamly.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="editorial-link text-[13.5px] font-medium text-[var(--text-primary)]"
              >
                GitHub
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Scrolling Artboards */}
          <div className="space-y-6">
            {/* Artboard 1: Interactive Day vs Night Vector Map Showcase */}
            <div className="rounded-[22px] bg-[var(--bg-stage)] p-5 sm:p-7">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <span className="text-[13px] font-medium text-[var(--text-primary)]">
                  {locale === 'vi'
                    ? 'Bản đồ Vector MapLibre GL · OSRM & Gói Offline'
                    : 'MapLibre GL Vector Maps · OSRM & Offline Packs'}
                </span>

                <div
                  role="tablist"
                  aria-label="Roamly map style"
                  className="inline-flex rounded-full border border-[var(--border-default)] bg-[var(--bg-surface)] p-0.5"
                >
                  {(['day', 'night'] as const).map((mode) => {
                    const active = roamlyMapMode === mode;
                    return (
                      <button
                        key={mode}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setRoamlyMapMode(mode)}
                        className={`relative rounded-full px-3 py-1 text-[11.5px] font-medium transition-colors ${
                          active
                            ? 'text-[var(--cta-fg)]'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="roamly-map-mode"
                            transition={SPRING_TACTILE}
                            className="absolute inset-0 rounded-full bg-[var(--cta-bg)]"
                          />
                        )}
                        <span className="relative z-10">
                          {mode === 'day'
                            ? locale === 'vi'
                              ? 'Day · OSRM'
                              : 'Day · OSRM'
                            : locale === 'vi'
                              ? 'Night · .pmtiles'
                              : 'Night · .pmtiles'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait">
                {roamlyMapMode === 'day' ? (
                  <motion.div
                    key="roamly-day"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.32, ease: EASE_STUDIO }}
                    className="grid grid-cols-2 gap-4 sm:mx-auto sm:max-w-[520px] sm:gap-7"
                  >
                    {[0, 1].map((idx) => (
                      <button
                        key={ROAMLY_MAP_SHOTS[idx].src}
                        type="button"
                        onClick={() => onOpenLightbox(ROAMLY_MAP_SHOTS, idx)}
                        className="group text-left"
                      >
                        <div className="phone-frame transition-transform duration-300 group-hover:-translate-y-1.5">
                          <div className="phone-screen aspect-[9/19.5]">
                            <img
                              src={ROAMLY_MAP_SHOTS[idx].src}
                              alt={ROAMLY_MAP_SHOTS[idx].alt}
                              loading="lazy"
                              decoding="async"
                              className="block h-full w-full object-cover object-top"
                            />
                          </div>
                        </div>
                        <p className="mt-3 text-center text-[12px] font-medium text-[var(--text-primary)]">
                          {ROAMLY_MAP_SHOTS[idx].title[locale]}
                        </p>
                      </button>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div
                    key="roamly-night"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.32, ease: EASE_STUDIO }}
                    className="grid grid-cols-2 gap-4 sm:mx-auto sm:max-w-[520px] sm:gap-7"
                  >
                    {[2, 3].map((idx) => (
                      <button
                        key={ROAMLY_MAP_SHOTS[idx].src}
                        type="button"
                        onClick={() => onOpenLightbox(ROAMLY_MAP_SHOTS, idx)}
                        className="group text-left"
                      >
                        <div className="phone-frame transition-transform duration-300 group-hover:-translate-y-1.5">
                          <div className="phone-screen aspect-[9/19.5]">
                            <img
                              src={ROAMLY_MAP_SHOTS[idx].src}
                              alt={ROAMLY_MAP_SHOTS[idx].alt}
                              loading="lazy"
                              decoding="async"
                              className="block h-full w-full object-cover object-top"
                            />
                          </div>
                        </div>
                        <p className="mt-3 text-center text-[12px] font-medium text-[var(--text-primary)]">
                          {ROAMLY_MAP_SHOTS[idx].title[locale]}
                        </p>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Artboard 2: Scroll-Parallax AI Planner & Co-pilot Triptych */}
            <ParallaxPhoneTriptych
              shots={ROAMLY_AI_SHOTS}
              allShots={ROAMLY_AI_SHOTS}
              indices={[2, 3, 4]}
              caption={
                locale === 'vi'
                  ? 'Roamly AI · Trình tạo lịch trình, Trip Command Center 4 tab & AI Co-pilot đổi điểm'
                  : 'Roamly AI · Itinerary Wizard, 4-Tab Trip Command Center & Contextual AI Co-pilot'
              }
              onOpenLightbox={onOpenLightbox}
            />

            {/* Artboard 3: Dual Language & Dual Theme Proof (VI Light vs EN Dark) */}
            <div className="grid grid-cols-2 gap-4 rounded-[22px] bg-[var(--bg-stage)] p-5 sm:px-14 sm:py-7 sm:gap-8">
              {[0, 1].map((idx) => (
                <button
                  key={ROAMLY_AI_SHOTS[idx].src}
                  type="button"
                  onClick={() => onOpenLightbox(ROAMLY_AI_SHOTS, idx)}
                  className="group text-left"
                >
                  <div className="phone-frame transition-transform duration-300 group-hover:-translate-y-1">
                    <div className="phone-screen aspect-[9/19.5]">
                      <img
                        src={ROAMLY_AI_SHOTS[idx].src}
                        alt={ROAMLY_AI_SHOTS[idx].alt}
                        loading="lazy"
                        decoding="async"
                        className="block h-full w-full object-cover object-top"
                      />
                    </div>
                  </div>
                  <p className="mt-3 text-center text-[12px] font-medium text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]">
                    {ROAMLY_AI_SHOTS[idx].title[locale]}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </article>

        {/* ==================== ARCHIVE: SELLSMART & HEALTH MATE ==================== */}
        <EditorialReveal className="mt-28 border-t border-[var(--border-hairline)] pt-14">
          <div className="mb-8 flex items-baseline justify-between">
            <h3 className="text-[22px] font-bold tracking-[-0.025em] text-[var(--text-primary)]">
              {locale === 'vi' ? 'Dự án khác' : 'More projects'}
            </h3>
            <span className="font-mono text-[12px] text-[var(--text-muted)]">
              2024 — 2025
            </span>
          </div>

          <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
            {archive.map((project) => (
              <article
                key={project.id}
                className="group grid items-baseline gap-4 py-7 md:grid-cols-[160px_1fr_auto] md:gap-10"
              >
                <div className="font-mono text-[12px] text-[var(--text-muted)]">
                  <div>{project.period}</div>
                  <div className="mt-1">{project.team[locale]}</div>
                </div>

                <div>
                  <div className="flex flex-wrap items-baseline gap-2.5 transition-transform duration-200 group-hover:translate-x-1">
                    <h4 className="text-[20px] font-bold text-[var(--text-primary)]">
                      {project.name}
                    </h4>
                    <span className="text-[14px] text-[var(--text-secondary)]">
                      — {project.tagline[locale]}
                    </span>
                  </div>
                  <p className="mt-2 max-w-[66ch] text-[14.5px] leading-relaxed text-[var(--text-secondary)]">
                    {project.summary[locale]}
                  </p>
                  <p className="mt-2.5 font-mono text-[11.5px] text-[var(--text-muted)]">
                    {project.stack.join(' · ')}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-5 pt-1 text-[13.5px] font-medium">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="editorial-link text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    {locale === 'vi' ? 'Chi tiết' : 'Case note'}
                  </button>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="editorial-link text-[var(--text-primary)]"
                    >
                      GitHub
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
};
