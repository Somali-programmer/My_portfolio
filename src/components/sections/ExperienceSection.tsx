'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  Award,
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileBadge2,
  Maximize2,
  ScrollText,
  X,
  ZoomIn,
} from 'lucide-react';
import type { CredentialCategory, CredentialItem } from '@/types/portfolio';
import { AccessibleDialog } from '../ui/AccessibleDialog';

interface ExperienceSectionProps {
  items: CredentialItem[];
}

function CredentialTypeIcon({
  type,
  className,
}: {
  type: CredentialCategory;
  className?: string;
}) {
  switch (type) {
    case 'Experience Letter':
      return <FileBadge2 className={className} aria-hidden="true" />;
    case 'Recommendation Letter':
      return <ScrollText className={className} aria-hidden="true" />;
    case 'Certificate of Appreciation':
      return <Award className={className} aria-hidden="true" />;
  }
}

export function ExperienceSection({ items }: ExperienceSectionProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(items.length > 1);
  const [selectedItem, setSelectedItem] = useState<CredentialItem | null>(null);

  const syncScrollMetrics = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const { scrollLeft, scrollWidth, clientWidth } = track;
    const maxScroll = Math.max(0, scrollWidth - clientWidth);
    setCanScrollPrev(scrollLeft > 8);
    setCanScrollNext(scrollLeft < maxScroll - 8);

    const children = Array.from(track.children) as HTMLElement[];
    if (children.length === 0) return;

    let closestIdx = 0;
    let minDistance = Number.POSITIVE_INFINITY;
    children.forEach((child, idx) => {
      const distance = Math.abs(child.offsetLeft - scrollLeft);
      if (distance < minDistance) {
        minDistance = distance;
        closestIdx = idx;
      }
    });
    setActiveIndex(closestIdx);
  }, []);

  useEffect(() => {
    const rafId = window.requestAnimationFrame(syncScrollMetrics);
    window.addEventListener('resize', syncScrollMetrics);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', syncScrollMetrics);
    };
  }, [syncScrollMetrics, items.length]);

  const scrollToIndex = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const children = Array.from(track.children) as HTMLElement[];
    const clamped = Math.max(0, Math.min(index, children.length - 1));
    const target = children[clamped];
    if (!target) return;

    track.scrollTo({
      left: target.offsetLeft,
      behavior: 'smooth',
    });
  }, []);

  const handleStep = (direction: -1 | 1) => {
    scrollToIndex(activeIndex + direction);
  };

  const handleOpen = (item: CredentialItem, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setSelectedItem(item);
  };

  const handleClose = useCallback(() => {
    setSelectedItem(null);
  }, []);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-20 py-7 lg:py-14"
    >
      <div className="portfolio-container">
        {/* Header Row with Carousel Controls */}
        <div className="flex flex-wrap items-end justify-between gap-3 sm:gap-4">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 sm:gap-2.5">
              <Briefcase
                className="h-4 w-4 shrink-0 text-[var(--color-primary)] sm:h-5 sm:w-5 lg:h-6 lg:w-6"
                aria-hidden="true"
              />
              <h2
                id="experience-heading"
                className="text-lg font-bold tracking-tight text-[var(--color-text)] sm:text-2xl lg:text-3xl"
              >
                My Experience &amp; Recommendations
              </h2>
            </div>
            <p className="mt-1.5 max-w-[64ch] text-xs leading-relaxed text-[var(--color-text-secondary)] sm:mt-2 sm:text-sm">
              Official experience certificates, university recommendation letters, and awards. Click any document to inspect or download the original PDF.
            </p>
          </div>

          {items.length > 1 && (
            <div className="hidden shrink-0 items-center gap-2 sm:flex">
              <span className="font-mono text-xs font-medium text-[var(--color-text-muted)] tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => handleStep(-1)}
                disabled={!canScrollPrev}
                aria-label="Previous document"
                className="theme-transition inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] disabled:cursor-not-allowed disabled:opacity-35 sm:h-10 sm:w-10"
              >
                <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                disabled={!canScrollNext}
                aria-label="Next document"
                className="theme-transition inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] disabled:cursor-not-allowed disabled:opacity-35 sm:h-10 sm:w-10"
              >
                <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* Horizontal Snap Carousel */}
        {items.length > 0 ? (
          <>
            <div className="relative mt-5 sm:mt-7">
              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    disabled={!canScrollPrev}
                    aria-label="Previous document"
                    className="theme-transition absolute top-1/2 left-1 z-20 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)]/92 text-[var(--color-text)] shadow-lg backdrop-blur-sm hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] disabled:pointer-events-none disabled:opacity-0 sm:hidden"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    disabled={!canScrollNext}
                    aria-label="Next document"
                    className="theme-transition absolute top-1/2 right-1 z-20 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)]/92 text-[var(--color-text)] shadow-lg backdrop-blur-sm hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] disabled:pointer-events-none disabled:opacity-0 sm:hidden"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </>
              )}

              <div
                ref={trackRef}
                onScroll={syncScrollMetrics}
                role="region"
                aria-roledescription="carousel"
                aria-label="Verified experience letters, recommendations, and certificates"
                className="relative flex snap-x snap-mandatory items-stretch gap-3.5 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] sm:gap-5 md:gap-6 [&::-webkit-scrollbar]:hidden"
              >
              {items.map((item) => {
                const isPortrait = item.orientation === 'portrait';
                return (
                  <article
                    key={item.id}
                    className="theme-transition group flex w-[84%] min-w-[268px] max-w-[340px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] hover:-translate-y-0.5 hover:border-[var(--color-primary)] sm:w-[58%] sm:max-w-none md:w-[48%] lg:w-[440px] xl:w-[475px]"
                    style={{ boxShadow: 'var(--shadow-card)' }}
                  >
                    <button
                      type="button"
                      onClick={(event) => handleOpen(item, event.currentTarget)}
                      aria-haspopup="dialog"
                      className="flex h-full flex-1 cursor-pointer flex-col text-left focus-visible:outline-offset-[-2px]"
                    >
                      {/* Shared Top Header: Identical across Portrait & Landscape cards */}
                      <div className="shrink-0 border-b border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 pt-3 pb-2.5 sm:px-5 sm:pt-3.5 sm:pb-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-semibold sm:text-[11px]">
                          <span className="inline-flex items-center gap-1 tracking-wide text-[var(--color-primary)] uppercase">
                            <CredentialTypeIcon type={item.type} className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
                            <span>{item.type}</span>
                          </span>
                          <span className="inline-flex items-center gap-1 font-medium text-[var(--color-text-muted)]">
                            <Calendar className="h-3 w-3 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                            <span>{item.issuedAt}</span>
                          </span>
                        </div>

                        <h3 className="mt-1.5 line-clamp-1 text-sm font-bold leading-snug tracking-tight text-[var(--color-text)] transition-colors group-hover:text-[var(--color-primary)] sm:text-base">
                          {item.title}
                        </h3>

                        <p className="mt-0.5 truncate text-[11px] font-medium text-[var(--color-text-muted)] sm:text-xs">
                          {item.issuer}
                          {item.referenceCode ? ` · ${item.referenceCode}` : ''}
                        </p>
                      </div>

                      {/* Middle Body: Only layout difference between Portrait and Landscape */}
                      {isPortrait ? (
                        <div className="flex min-h-0 flex-1 items-stretch">
                          <div className="relative w-[60%] shrink-0 overflow-hidden border-r border-[var(--color-border)] bg-white sm:w-[61%]">
                            <Image
                              src={item.previewImageUrl}
                              alt={item.previewAlt}
                              fill
                              sizes="(max-width: 640px) 210px, 300px"
                              className="object-contain object-center transition-transform duration-300 group-hover:scale-[1.02]"
                            />
                          </div>

                          <div className="relative min-w-0 flex-1 bg-[var(--color-surface-soft)]/60">
                            <div className="absolute inset-0 flex flex-col justify-start gap-2.5 overflow-hidden px-2.5 py-2.5 sm:gap-3 sm:p-4">
                              <div className="min-w-0 shrink-0">
                                <p className="flex items-center gap-1.5 text-[9px] font-bold tracking-wider text-[var(--color-primary)] uppercase sm:text-[10px]">
                                  <span
                                    aria-hidden="true"
                                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-primary)]"
                                  />
                                  <span>Summary</span>
                                </p>
                                <p className="mt-1.5 text-pretty text-[10.5px] leading-[1.42] text-[var(--color-text-secondary)] sm:mt-2 sm:text-xs sm:leading-relaxed">
                                  {item.summary}
                                </p>
                              </div>

                              {item.highlights.length > 0 ? (
                                <div className="min-h-0 min-w-0 flex-1 overflow-hidden border-t border-[var(--color-border)]/80 pt-2.5 sm:pt-3">
                                  <p className="text-[9px] font-bold tracking-wider text-[var(--color-text-muted)] uppercase sm:text-[10px]">
                                    Highlights
                                  </p>
                                  <ul className="mt-1.5 space-y-1.5 sm:mt-2 sm:space-y-2">
                                    {item.highlights.map((highlight) => (
                                      <li
                                        key={highlight}
                                        className="flex items-start gap-1.5 text-[10px] leading-[1.35] text-[var(--color-text-secondary)] sm:text-[11px] sm:leading-snug"
                                      >
                                        <CheckCircle2
                                          className="mt-0.5 h-3 w-3 shrink-0 text-[var(--color-primary)]"
                                          aria-hidden="true"
                                        />
                                        <span>{highlight}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ) : (
                                item.signatory && (
                                  <div className="min-w-0 border-t border-[var(--color-border)]/80 pt-2.5 sm:pt-3">
                                    <p className="text-[9px] font-bold tracking-wider text-[var(--color-text-muted)] uppercase sm:text-[10px]">
                                      Issued By
                                    </p>
                                    <p className="mt-1 text-[10px] font-medium leading-snug text-[var(--color-text-secondary)] sm:text-[11px]">
                                      {item.signatory}
                                    </p>
                                  </div>
                                )
                              )}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="flex min-h-0 flex-1 flex-col">
                          <div className="relative aspect-[297/210] w-full shrink-0 overflow-hidden border-b border-[var(--color-border)] bg-white">
                            <Image
                              src={item.previewImageUrl}
                              alt={item.previewAlt}
                              fill
                              sizes="(max-width: 640px) 320px, 475px"
                              className="object-contain object-center transition-transform duration-300 group-hover:scale-[1.02]"
                            />
                          </div>

                          <div className="flex flex-1 flex-col justify-center bg-[var(--color-surface-soft)]/50 px-3.5 py-2.5 sm:px-5 sm:py-3.5">
                            <p className="line-clamp-2 text-xs leading-relaxed text-[var(--color-text-secondary)] sm:text-sm">
                              {item.summary}
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Shared Bottom Footer: Identical across Portrait & Landscape cards */}
                      <div className="flex shrink-0 items-center justify-between gap-2 border-t border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-2.5 text-[11px] sm:px-5 sm:py-3 sm:text-xs">
                        <span className="truncate font-medium text-[var(--color-text-muted)]">
                          {item.period ?? item.signatory ?? 'Official PDF'}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-[var(--color-primary)]">
                          <span>View</span>
                          <ExternalLink
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </button>
                  </article>
                );
              })}
              </div>
            </div>

            {/* Carousel Pagination Dots */}
            {items.length > 1 && (
              <div
                className="mt-4 flex items-center justify-center gap-2"
                aria-label="Carousel slide indicators"
              >
                {items.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToIndex(idx)}
                      aria-label={`Go to ${item.title}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`theme-transition h-2 cursor-pointer rounded-full ${
                        isActive
                          ? 'w-7 bg-[var(--color-primary)]'
                          : 'w-2 bg-[var(--color-border-strong)] hover:bg-[var(--color-primary)]/60'
                      }`}
                    />
                  );
                })}
              </div>
            )}
          </>
        ) : (
          <p className="mt-5 rounded-2xl border border-dashed border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-10 text-center text-xs text-[var(--color-text-muted)] sm:mt-7 sm:text-sm">
            No recommendations or certificates published yet.
          </p>
        )}
      </div>

      {/* Full-Resolution Document Lightbox Modal */}
      <AccessibleDialog
        open={Boolean(selectedItem)}
        onClose={handleClose}
        labelledBy="credential-modal-title"
        describedBy="credential-modal-description"
        triggerRef={triggerRef}
        panelClassName="theme-transition relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-[var(--color-border-strong)] bg-[var(--color-surface)] shadow-2xl focus:outline-none"
      >
        {selectedItem && (
          <div className="grid lg:grid-cols-12">
            {/* Document Preview Pane */}
            <div className="flex flex-col border-b border-[var(--color-border)] bg-[var(--color-surface-soft)] lg:col-span-7 lg:border-r lg:border-b-0">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 sm:px-5">
                <span className="inline-flex min-w-0 items-center gap-1.5 text-xs font-bold tracking-wide text-[var(--color-primary)] uppercase sm:text-sm">
                  <CredentialTypeIcon type={selectedItem.type} className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                  <span className="truncate">{selectedItem.type}</span>
                </span>

                <div className="flex items-center gap-2">
                  <a
                    href={selectedItem.previewImageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="theme-transition inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-xs font-medium text-[var(--color-text)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                  >
                    <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Zoom</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleClose}
                    aria-label="Close document viewer"
                    className="theme-transition inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-primary)] lg:hidden"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="flex max-h-[60vh] flex-1 overflow-auto p-3 sm:p-5 lg:max-h-[78vh]">
                <a
                  href={selectedItem.previewImageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open full image of ${selectedItem.title}`}
                  className="group relative m-auto block w-fit max-w-full shrink-0 overflow-hidden rounded-sm bg-white shadow-lg ring-1 ring-black/15 transition-all duration-200 hover:ring-[var(--color-primary)]"
                >
                  <Image
                    src={selectedItem.previewImageUrl}
                    alt={selectedItem.previewAlt}
                    width={selectedItem.orientation === 'portrait' ? 1818 : 2572}
                    height={selectedItem.orientation === 'portrait' ? 2570 : 1819}
                    sizes="(max-width: 1024px) 92vw, 640px"
                    className="block h-auto max-h-[54vh] w-auto max-w-full transition-transform duration-300 group-hover:scale-[1.01] lg:max-h-[70vh]"
                  />

                  <span
                    aria-hidden="true"
                    className="theme-transition absolute right-2 bottom-2 inline-flex h-7 w-7 items-center justify-center rounded-md border border-black/10 bg-black/75 text-white backdrop-blur-xs group-hover:border-[var(--color-primary)] group-hover:bg-[var(--color-primary)] sm:right-2.5 sm:bottom-2.5 sm:h-8 sm:w-8"
                  >
                    <Maximize2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </span>
                </a>
              </div>
            </div>

            {/* Verified Details & Actions Pane */}
            <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-5">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3
                    id="credential-modal-title"
                    className="text-lg font-bold tracking-tight text-[var(--color-text)] sm:text-xl"
                  >
                    {selectedItem.title}
                  </h3>
                  <button
                    type="button"
                    onClick={handleClose}
                    aria-label="Close document viewer"
                    className="theme-transition hidden h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface-soft)] text-[var(--color-text)] hover:border-[var(--color-primary)] lg:inline-flex"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <p className="mt-1 text-xs font-semibold text-[var(--color-text-secondary)] sm:text-sm">
                  {selectedItem.issuer}
                </p>
                {selectedItem.issuerUnit && (
                  <p className="mt-0.5 text-xs text-[var(--color-text-muted)]">
                    {selectedItem.issuerUnit}
                  </p>
                )}

                <dl className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-soft)] p-3.5 text-xs">
                  <div>
                    <dt className="text-[10px] font-medium text-[var(--color-text-muted)] uppercase">
                      Issued Date
                    </dt>
                    <dd className="mt-0.5 font-semibold text-[var(--color-text)]">
                      {selectedItem.issuedAt}
                    </dd>
                  </div>
                  {selectedItem.period && (
                    <div>
                      <dt className="text-[10px] font-medium text-[var(--color-text-muted)] uppercase">
                        Duration
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[var(--color-text)]">
                        {selectedItem.period}
                      </dd>
                    </div>
                  )}
                  {selectedItem.referenceCode && (
                    <div>
                      <dt className="text-[10px] font-medium text-[var(--color-text-muted)] uppercase">
                        Reference
                      </dt>
                      <dd className="mt-0.5 font-mono font-semibold text-[var(--color-text)]">
                        {selectedItem.referenceCode}
                      </dd>
                    </div>
                  )}
                  {selectedItem.signatory && (
                    <div className="col-span-2">
                      <dt className="text-[10px] font-medium text-[var(--color-text-muted)] uppercase">
                        Authorized By
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[var(--color-text)]">
                        {selectedItem.signatory}
                      </dd>
                    </div>
                  )}
                </dl>

                <p
                  id="credential-modal-description"
                  className="mt-4 text-xs leading-relaxed text-[var(--color-text-secondary)] sm:text-sm"
                >
                  {selectedItem.summary}
                </p>

                <div className="mt-4">
                  <h4 className="text-xs font-semibold text-[var(--color-text)] sm:text-sm">
                    Key Highlights
                  </h4>
                  <ul className="mt-2 space-y-1.5">
                    {selectedItem.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[var(--color-text-secondary)]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-primary)]"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[var(--color-border)] pt-4">
                <a
                  href={selectedItem.documentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="theme-transition inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[var(--color-primary)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--color-primary-hover)] sm:min-h-[42px] sm:text-sm"
                >
                  <ExternalLink className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                  <span>Open PDF</span>
                </a>
                <a
                  href={selectedItem.documentUrl}
                  download
                  className="theme-transition inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[var(--color-border-strong)] px-4 py-2 text-xs font-medium text-[var(--color-text)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] sm:min-h-[42px] sm:text-sm"
                >
                  <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                  <span>Download</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </AccessibleDialog>
    </section>
  );
}
