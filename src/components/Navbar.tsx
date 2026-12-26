import React, { useState } from 'react';
import { Command, List, Moon, Sun, X } from '@phosphor-icons/react';
import { PROFILE, UI_COPY } from '../data/portfolioData';
import { useApp } from '../hooks/useAppContext';

interface NavbarProps {
  onOpenCommand: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCommand }) => {
  const { locale, toggleLocale, theme, toggleTheme } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#projects', label: UI_COPY.nav.projects[locale] },
    { href: '#experience', label: UI_COPY.nav.experience[locale] },
    { href: '#skills', label: UI_COPY.nav.skills[locale] },
    { href: '#contact', label: UI_COPY.nav.contact[locale] },
  ];

  return (
    <header className="sticky top-0 z-40 nav-bar">
      <div className="mx-auto flex h-15 max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="text-[14.5px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]"
        >
          {PROFILE.name}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="editorial-link text-[13.5px] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label={locale === 'vi' ? 'Mở bảng lệnh nhanh' : 'Open command palette'}
            className="hidden h-8 items-center gap-1 rounded-md px-2 font-mono text-[11px] text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] sm:inline-flex"
          >
            <Command size={13} aria-hidden="true" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={toggleLocale}
            aria-label={locale === 'vi' ? 'Switch to English' : 'Chuyển sang Tiếng Việt'}
            className="inline-flex h-8 items-center rounded-md px-2 font-mono text-[11.5px] text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
          >
            {locale === 'vi' ? 'VI' : 'EN'}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark'
                ? locale === 'vi'
                  ? 'Chuyển giao diện sáng'
                  : 'Switch to light theme'
                : locale === 'vi'
                  ? 'Chuyển giao diện tối'
                  : 'Switch to dark theme'
            }
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
          >
            {theme === 'dark' ? (
              <Sun size={15} aria-hidden="true" />
            ) : (
              <Moon size={15} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[var(--text-primary)] md:hidden"
          >
            {mobileOpen ? <X size={17} /> : <List size={17} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 text-[15px] font-medium text-[var(--text-primary)]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
