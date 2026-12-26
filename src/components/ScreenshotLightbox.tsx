import React, { useEffect, useId, useRef } from 'react';
import { CaretLeft, CaretRight, X } from '@phosphor-icons/react';
import type { ShowcaseShot } from '../data/screenshots';
import { useApp } from '../hooks/useAppContext';

export type LightboxImage = ShowcaseShot;

interface ScreenshotLightboxProps {
  images: ShowcaseShot[];
  activeIndex: number | null;
  onChangeIndex: (next: number | null) => void;
}

export const ScreenshotLightbox: React.FC<ScreenshotLightboxProps> = ({
  images,
  activeIndex,
  onChangeIndex,
}) => {
  const { locale } = useApp();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const isOpen = activeIndex !== null && images[activeIndex] !== undefined;
  const active = isOpen ? images[activeIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % images.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, activeIndex, images.length, onChangeIndex]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onChangeIndex(null);
      }}
      {...({ closedby: 'any' } as Record<string, string>)}
      className="m-auto w-[min(1080px,calc(100vw-2rem))] max-h-[92vh] overflow-hidden rounded-2xl border border-white/15 bg-[#0e0e10] text-[#f5f4f0] shadow-2xl"
    >
      {active && activeIndex !== null && (
        <div className="flex max-h-[92vh] flex-col">
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5">
            <div className="min-w-0">
              <h1
                id={titleId}
                className="truncate text-[14.5px] font-semibold text-[#f5f4f0]"
              >
                {active.title[locale]}
              </h1>
              <p className="truncate text-[12px] text-zinc-400">
                {active.caption[locale]}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <span className="font-mono text-[11px] text-zinc-400">
                {activeIndex + 1} / {images.length}
              </span>
              <form method="dialog">
                <button
                  type="submit"
                  autoFocus
                  aria-label={locale === 'vi' ? 'Đóng xem ảnh' : 'Close viewer'}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/15 bg-white/5 text-zinc-300 hover:bg-white/10 hover:text-white"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>

          {/* Image Stage */}
          <div className="relative flex flex-1 items-center justify-center overflow-auto bg-[#08080a] p-5 sm:p-8">
            {images.length > 1 && (
              <button
                type="button"
                aria-label={locale === 'vi' ? 'Ảnh trước' : 'Previous image'}
                onClick={() =>
                  onChangeIndex((activeIndex - 1 + images.length) % images.length)
                }
                className="absolute left-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white hover:bg-black"
              >
                <CaretLeft size={18} aria-hidden="true" />
              </button>
            )}

            <img
              src={active.src}
              alt={active.alt}
              className={
                active.aspect === 'phone'
                  ? 'max-h-[72vh] w-auto rounded-[24px] border border-white/15 shadow-2xl'
                  : 'max-h-[72vh] max-w-full rounded-xl border border-white/15 shadow-2xl'
              }
            />

            {images.length > 1 && (
              <button
                type="button"
                aria-label={locale === 'vi' ? 'Ảnh kế tiếp' : 'Next image'}
                onClick={() => onChangeIndex((activeIndex + 1) % images.length)}
                className="absolute right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white hover:bg-black"
              >
                <CaretRight size={18} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
};
