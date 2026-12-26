import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Copy,
  GithubLogo,
  MagnifyingGlass,
  Moon,
  Sun,
  Translate,
  X,
} from '@phosphor-icons/react';
import { PROFILE, PROJECTS, type ProjectItem } from '../data/portfolioData';
import { useApp } from '../hooks/useAppContext';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: React.ReactNode;
  run: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onSelectProject,
}) => {
  const { locale, toggleLocale, theme, toggleTheme } = useApp();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      setQuery('');
      if (!dialog.open) dialog.showModal();
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const items: CommandItem[] = useMemo(() => {
    const jump = (hash: string) => {
      onClose();
      const target = document.querySelector(hash);
      target?.scrollIntoView({ behavior: 'smooth' });
    };

    return [
      {
        id: 'nav-projects',
        group: locale === 'vi' ? 'Điều hướng' : 'Navigation',
        label: locale === 'vi' ? 'Đi tới Dự án tiêu biểu' : 'Jump to Flagship Projects',
        hint: '#projects',
        icon: <ArrowRight size={15} aria-hidden="true" />,
        run: () => jump('#projects'),
      },
      {
        id: 'nav-exp',
        group: locale === 'vi' ? 'Điều hướng' : 'Navigation',
        label: locale === 'vi' ? 'Đi tới Kinh nghiệm & Học vấn' : 'Jump to Experience & Education',
        hint: '#experience',
        icon: <ArrowRight size={15} aria-hidden="true" />,
        run: () => jump('#experience'),
      },
      {
        id: 'nav-skills',
        group: locale === 'vi' ? 'Điều hướng' : 'Navigation',
        label: locale === 'vi' ? 'Đi tới Hệ sinh thái công nghệ' : 'Jump to Technical Matrix',
        hint: '#skills',
        icon: <ArrowRight size={15} aria-hidden="true" />,
        run: () => jump('#skills'),
      },
      {
        id: 'nav-contact',
        group: locale === 'vi' ? 'Điều hướng' : 'Navigation',
        label: locale === 'vi' ? 'Đi tới Liên hệ' : 'Jump to Contact',
        hint: '#contact',
        icon: <ArrowRight size={15} aria-hidden="true" />,
        run: () => jump('#contact'),
      },
      ...PROJECTS.map((p) => ({
        id: `proj-${p.id}`,
        group: locale === 'vi' ? 'Mở Case Study' : 'Open Case Study',
        label: `${p.name} — ${p.tagline[locale]}`,
        hint: p.period,
        icon: <ArrowRight size={15} aria-hidden="true" />,
        run: () => {
          onClose();
          onSelectProject(p);
        },
      })),
      {
        id: 'act-theme',
        group: locale === 'vi' ? 'Tác vụ nhanh' : 'Quick Actions',
        label:
          theme === 'dark'
            ? locale === 'vi'
              ? 'Chuyển sang Light Mode'
              : 'Switch to Light Mode'
            : locale === 'vi'
              ? 'Chuyển sang Dark Mode'
              : 'Switch to Dark Mode',
        icon:
          theme === 'dark' ? (
            <Sun size={15} aria-hidden="true" />
          ) : (
            <Moon size={15} aria-hidden="true" />
          ),
        run: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: 'act-lang',
        group: locale === 'vi' ? 'Tác vụ nhanh' : 'Quick Actions',
        label:
          locale === 'vi'
            ? 'Switch language to English (EN)'
            : 'Chuyển ngôn ngữ sang Tiếng Việt (VI)',
        icon: <Translate size={15} aria-hidden="true" />,
        run: () => {
          toggleLocale();
          onClose();
        },
      },
      {
        id: 'act-copy-email',
        group: locale === 'vi' ? 'Tác vụ nhanh' : 'Quick Actions',
        label: `${locale === 'vi' ? 'Sao chép Email' : 'Copy Email'} (${PROFILE.email})`,
        icon: <Copy size={15} aria-hidden="true" />,
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => undefined);
          onClose();
        },
      },
      {
        id: 'act-github',
        group: locale === 'vi' ? 'Tác vụ nhanh' : 'Quick Actions',
        label: `GitHub (${PROFILE.githubDisplay})`,
        icon: <GithubLogo size={15} aria-hidden="true" />,
        run: () => {
          window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];
  }, [locale, theme, onClose, onSelectProject, toggleLocale, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint?.toLowerCase().includes(q) ?? false),
    );
  }, [items, query]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
      {...({ closedby: 'any' } as Record<string, string>)}
      className="m-auto w-[min(600px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] shadow-2xl"
    >
      <h1 id={titleId} className="sr-only">
        {locale === 'vi' ? 'Bảng lệnh điều hướng nhanh' : 'Quick command palette'}
      </h1>

      <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3.5">
        <MagnifyingGlass size={17} className="shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            locale === 'vi'
              ? 'Tìm dự án (Bookly, Roamly...), mục hoặc thao tác...'
              : 'Search projects (Bookly, Roamly...), sections or actions...'
          }
          className="w-full bg-transparent text-[14.5px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
        />
        <form method="dialog">
          <button
            type="submit"
            aria-label="Close"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-hairline)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            <X size={14} aria-hidden="true" />
          </button>
        </form>
      </div>

      <div className="modal-scroll max-h-[60vh] overflow-y-auto p-2">
        {filtered.length === 0 ? (
          <p className="py-10 text-center text-[13.5px] text-[var(--text-muted)]">
            {locale === 'vi' ? 'Không tìm thấy kết quả phù hợp.' : 'No matching commands.'}
          </p>
        ) : (
          filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={item.run}
              className="flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-[13.5px] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <span className="text-[var(--text-muted)]">{item.icon}</span>
                <span className="truncate font-medium">{item.label}</span>
              </span>
              <span className="shrink-0 font-mono text-[10.5px] text-[var(--text-muted)]">
                {item.hint ?? item.group}
              </span>
            </button>
          ))
        )}
      </div>

      <div className="flex items-center justify-between border-t border-[var(--border-hairline)] px-4 py-2.5 font-mono text-[10.5px] text-[var(--text-muted)]">
        <span>haevynx · ⌘K</span>
        <span>ESC {locale === 'vi' ? 'để đóng' : 'to close'}</span>
      </div>
    </dialog>
  );
};
