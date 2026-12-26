import React from 'react';
import { EXPERIENCES, UI_COPY } from '../data/portfolioData';
import { useApp } from '../hooks/useAppContext';
import { EditorialReveal } from './MotionPrimitives';

export const ExperienceSection: React.FC = () => {
  const { locale } = useApp();

  return (
    <section id="experience" className="border-t border-[var(--border-hairline)]">
      <div className="mx-auto max-w-[1200px] px-5 py-24 sm:px-8 sm:py-32">
        <EditorialReveal className="mb-14">
          <p className="font-mono text-[12px] text-[var(--text-muted)]">
            {locale === 'vi' ? 'Kinh nghiệm & Học vấn' : 'Experience & Education'}
          </p>
          <h2 className="mt-2 text-[30px] font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-[38px]">
            {locale === 'vi' ? 'Kinh nghiệm làm việc.' : 'Work experience.'}
          </h2>
        </EditorialReveal>

        {/* Open Editorial Work Ledger */}
        <div className="divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
          {EXPERIENCES.map((exp) => (
            <EditorialReveal key={exp.id}>
              <article className="grid gap-8 py-14 lg:grid-cols-[300px_1fr] lg:gap-16">
                {/* Left Column: Period, Company, Role & Real Scope */}
                <div className="lg:sticky lg:top-24 lg:self-start">
                  <p className="font-mono text-[12.5px] font-medium text-[var(--text-primary)]">
                    {exp.period}
                  </p>
                  <h3 className="mt-2 text-[22px] font-bold tracking-[-0.025em] text-[var(--text-primary)]">
                    {exp.company}
                  </h3>
                  <p className="mt-1 text-[14.5px] font-medium text-[var(--text-secondary)]">
                    {exp.role[locale]}
                  </p>
                  <p className="mt-1 font-mono text-[11.5px] text-[var(--text-muted)]">
                    {exp.location} · {exp.badge[locale]}
                  </p>

                  {exp.scope && (
                    <ul className="mt-5 space-y-2 border-t border-[var(--border-hairline)] pt-4 font-mono text-[11.5px] text-[var(--text-secondary)]">
                      {exp.scope[locale].map((item) => (
                        <li key={item} className="leading-snug">
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Right Column: Narrative & Structured Technical Deliverables */}
                <div>
                  <p className="max-w-[68ch] text-[16px] leading-[1.72] text-[var(--text-primary)]">
                    {exp.summary[locale]}
                  </p>

                  {exp.deliverables ? (
                    <dl className="mt-8 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                      {exp.deliverables.map((d) => (
                        <div
                          key={d.label.en}
                          className="grid gap-2 py-5 sm:grid-cols-[210px_1fr] sm:gap-8"
                        >
                          <dt className="text-[14px] font-semibold leading-snug text-[var(--text-primary)]">
                            {d.label[locale]}
                          </dt>
                          <dd className="text-[14.5px] leading-[1.7] text-[var(--text-secondary)]">
                            {d.detail[locale]}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  ) : (
                    <ul className="mt-5 space-y-2.5">
                      {exp.highlights[locale].map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-[14.5px] leading-[1.68] text-[var(--text-primary)]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-px w-3 shrink-0 bg-[var(--border-strong)]"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <p className="mt-5 font-mono text-[11.5px] leading-relaxed text-[var(--text-muted)]">
                    {exp.stack.join(' · ')}
                  </p>
                </div>
              </article>
            </EditorialReveal>
          ))}

          {/* Education Row */}
          <EditorialReveal>
            <div className="grid gap-6 py-12 lg:grid-cols-[300px_1fr] lg:gap-16">
              <div>
                <p className="font-mono text-[12.5px] font-medium text-[var(--text-primary)]">
                  {UI_COPY.experience.eduPeriod}
                </p>
                <h3 className="mt-2 text-[20px] font-bold tracking-[-0.02em] text-[var(--text-primary)]">
                  {UI_COPY.experience.school}
                </h3>
                <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
                  {UI_COPY.experience.major[locale]}
                </p>
              </div>

              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <p className="max-w-[58ch] text-[15px] leading-[1.7] text-[var(--text-secondary)]">
                  {UI_COPY.experience.eduNote[locale]}{' '}
                  {locale === 'vi'
                    ? 'Đọc hiểu thành thạo tài liệu kỹ thuật tiếng Anh.'
                    : 'Comfortable reading and understanding English technical documentation.'}
                </p>
                <span className="shrink-0 font-mono text-[14px] font-semibold text-[var(--text-primary)]">
                  {UI_COPY.experience.gpa}
                </span>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
};
