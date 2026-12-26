import React from 'react';
import { SKILL_GROUPS } from '../data/portfolioData';
import { useApp } from '../hooks/useAppContext';
import { EditorialReveal } from './MotionPrimitives';

export const SkillsSection: React.FC = () => {
  const { locale } = useApp();

  return (
    <section id="skills" className="border-t border-[var(--border-hairline)]">
      <div className="mx-auto max-w-[1200px] px-5 py-24 sm:px-8 sm:py-28">
        <EditorialReveal className="mb-12">
          <p className="font-mono text-[12px] text-[var(--text-muted)]">
            {locale === 'vi' ? 'Công nghệ sử dụng hằng ngày' : 'Daily toolkit'}
          </p>
          <h2 className="mt-2 text-[30px] font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-[38px]">
            {locale === 'vi' ? 'Kỹ năng & Công cụ.' : 'Skills & tools.'}
          </h2>
        </EditorialReveal>

        {/* Clean 6-Row Editorial Specification Ledger (Zero Tag-Soup Clutter) */}
        <div className="divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
          {SKILL_GROUPS.map((group) => (
            <EditorialReveal key={group.id}>
              <div className="grid gap-3 py-5 sm:grid-cols-[240px_1fr] sm:items-baseline sm:gap-10">
                <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">
                  {group.title[locale]}
                </h3>
                <p className="text-[15px] leading-[1.7] text-[var(--text-secondary)]">
                  {group.skills.join('  ·  ')}
                </p>
              </div>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
