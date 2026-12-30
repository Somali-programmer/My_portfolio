'use client';

import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  BookOpen,
  Check,
  Eye,
  Heart,
  MessageSquare,
  Send,
  Share2,
} from 'lucide-react';
import type { BlogArticle } from '@/types/portfolio';
import { useArticleEngagementById } from './ArticleEngagement';
import { BlogCategoryIcon } from './BlogCategoryIcon';

function ListingCoverImage({
  article,
  priority = false,
}: {
  article: BlogArticle;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !article.coverImage) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[var(--color-surface-soft)] text-[var(--color-text-muted)]">
        <BookOpen className="h-8 w-8 text-[var(--color-primary)] sm:h-10 sm:w-10" aria-hidden="true" />
        <span className="px-4 text-center text-xs font-medium sm:text-sm">
          {article.category}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={article.coverImage}
      alt={article.coverAlt}
      fill
      priority={priority}
      sizes="(max-width: 768px) 100vw, 768px"
      onError={() => setFailed(true)}
      className="object-cover object-center transition-transform duration-500 group-hover/media:scale-[1.02]"
    />
  );
}

interface BlogListingCardProps {
  article: BlogArticle;
  priority?: boolean;
}

export function BlogListingCard({ article, priority = false }: BlogListingCardProps) {
  const { hydrated, state, toggleLike, addComment } = useArticleEngagementById(article.id, article.slug);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const [shareStatus, setShareStatus] = useState<'idle' | 'copied' | 'shared'>('idle');
  const [commentText, setCommentText] = useState('');
  const [commentName, setCommentName] = useState('');
  const [commentSent, setCommentSent] = useState(false);
  const descRef = useRef<HTMLParagraphElement | null>(null);
  const shareTimerRef = useRef<number | null>(null);
  const commentTimerRef = useRef<number | null>(null);

  const measureOverflow = useCallback(() => {
    const el = descRef.current;
    if (!el) return;
    const computed = window.getComputedStyle(el);
    const lineHeight = Number.parseFloat(computed.lineHeight) || 20;
    setIsOverflowing(el.scrollHeight > lineHeight * 3 + 2);
  }, []);

  useEffect(() => {
    const rafId = window.requestAnimationFrame(measureOverflow);
    const el = descRef.current;
    if (!el || typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measureOverflow);
      return () => {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener('resize', measureOverflow);
      };
    }

    const observer = new ResizeObserver(() => {
      measureOverflow();
    });
    observer.observe(el);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [measureOverflow, article.excerpt]);

  useEffect(() => {
    return () => {
      if (shareTimerRef.current !== null) {
        window.clearTimeout(shareTimerRef.current);
      }
      if (commentTimerRef.current !== null) {
        window.clearTimeout(commentTimerRef.current);
      }
    };
  }, []);

  const handleShare = useCallback(async () => {
    const shareUrl = `${window.location.origin}/blog/${article.slug}`;

    const resetSoon = () => {
      if (shareTimerRef.current !== null) {
        window.clearTimeout(shareTimerRef.current);
      }
      shareTimerRef.current = window.setTimeout(() => {
        setShareStatus('idle');
      }, 2200);
    };

    try {
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        await navigator.share({
          title: article.title,
          text: article.excerpt,
          url: shareUrl,
        });
        setShareStatus('shared');
        resetSoon();
        return;
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return;
      }
    }

    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(shareUrl);
        setShareStatus('copied');
        resetSoon();
        return;
      }
    } catch {
      // Fall through to legacy copy
    }

    try {
      const helper = document.createElement('textarea');
      helper.value = shareUrl;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(helper);
      if (copied) {
        setShareStatus('copied');
        resetSoon();
      }
    } catch {
      // Ignore unavailable clipboard
    }
  }, [article.slug, article.title, article.excerpt]);

  const handleQuickComment = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (commentText.trim().length < 2) return;
    const saved = addComment(commentName, commentText);
    if (!saved) return;

    setCommentText('');
    setCommentName('');
    setCommentSent(true);
    if (commentTimerRef.current !== null) {
      window.clearTimeout(commentTimerRef.current);
    }
    commentTimerRef.current = window.setTimeout(() => {
      setCommentSent(false);
    }, 2200);
  };

  const likesCount = hydrated ? state.likes : 0;
  const viewsCount = hydrated ? state.views : 0;
  const commentsCount = hydrated ? state.comments.length : 0;
  const isLiked = hydrated && state.liked;

  return (
    <article
      className="theme-transition overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-primary)]/70"
      style={{ boxShadow: 'var(--shadow-card)' }}
    >
      {/* Card Header: Avatar + Author Name, Category & Date, Title & 3-line Description */}
      <header className="px-4 pt-4 pb-3.5 sm:px-6 sm:pt-5 sm:pb-4">
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-1 ring-[var(--color-border-strong)] sm:h-11 sm:w-11">
            <Image
              src="/images/logo.jpg"
              alt="Somali Programmer"
              fill
              sizes="44px"
              className="object-cover"
            />
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold leading-tight text-[var(--color-text)] sm:text-[15px]">
              Somali Programmer
            </p>
            <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] font-medium text-[var(--color-text-muted)] sm:text-xs">
              <span className="inline-flex items-center gap-1 whitespace-nowrap text-[var(--color-text-secondary)]">
                <BlogCategoryIcon
                  category={article.category}
                  className="h-3 w-3 shrink-0 text-[var(--color-primary)]"
                />
                <span>
                  <span className="text-[var(--color-text-muted)]">Category:</span>{' '}
                  {article.category}
                </span>
              </span>
              <span aria-hidden="true" className="opacity-50">·</span>
              <span className="whitespace-nowrap">{article.publishedAt}</span>
            </p>
          </div>
        </div>

        <h2 className="mt-3 text-base font-bold leading-snug tracking-tight text-[var(--color-text)] sm:mt-3.5 sm:text-xl md:text-[22px]">
          <Link
            href={`/blog/${article.slug}`}
            className="transition-colors hover:text-[var(--color-primary)]"
          >
            {article.title}
          </Link>
        </h2>

        {/* Description capped at 3 lines with ...read more always linking to /blog/[slug] */}
        <div className="relative mt-1.5 sm:mt-2">
          {/* Hidden natural-height probe avoids resize flicker at borderline widths */}
          <p
            ref={descRef}
            aria-hidden="true"
            className="pointer-events-none invisible absolute inset-x-0 top-0 -z-10 text-xs leading-[1.55] sm:text-sm sm:leading-[1.6]"
          >
            {article.excerpt.trim().replace(/[.…]+$/, '')} ...read more
          </p>

          <p className="line-clamp-3 text-xs leading-[1.55] text-[var(--color-text-secondary)] sm:text-sm sm:leading-[1.6]">
            {article.excerpt.trim().replace(/[.…]+$/, '')}
            {!isOverflowing && (
              <>
                {' '}
                <Link
                  href={`/blog/${article.slug}`}
                  className="inline whitespace-nowrap font-semibold text-[var(--color-primary)] hover:underline"
                >
                  ...read more
                </Link>
              </>
            )}
          </p>

          {isOverflowing && (
            <Link
              href={`/blog/${article.slug}`}
              className="absolute right-0 bottom-0 whitespace-nowrap bg-gradient-to-l from-[var(--color-surface)] from-80% via-[var(--color-surface)] to-transparent pl-7 text-xs leading-[1.55] font-semibold text-[var(--color-primary)] hover:underline sm:text-sm sm:leading-[1.6]"
            >
              ...read more
            </Link>
          )}
        </div>
      </header>

      {/* Card Body: Full-Width Crisp Cover Image */}
      <Link
        href={`/blog/${article.slug}`}
        tabIndex={-1}
        aria-hidden="true"
        className="group/media relative block aspect-[16/9] w-full overflow-hidden border-y border-[var(--color-border)] bg-[var(--color-surface-soft)]"
      >
        <ListingCoverImage article={article} priority={priority} />
      </Link>

      {/* Card Footer: Action Row + Compact Quick Comment Field */}
      <footer className="space-y-2.5 px-3 py-2.5 sm:space-y-3 sm:px-5 sm:py-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={toggleLike}
              aria-pressed={isLiked}
              aria-label={isLiked ? `Unlike ${article.title} (${likesCount})` : `Like ${article.title} (${likesCount})`}
              className={`theme-transition inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border px-2.5 text-xs font-semibold sm:h-10 sm:px-3.5 sm:text-[13px] ${
                isLiked
                  ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white shadow-xs'
                  : 'border-[var(--color-border)] bg-[var(--color-surface-soft)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-text)]'
              }`}
            >
              <Heart
                className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${isLiked ? 'fill-current' : 'text-[var(--color-primary)]'}`}
                aria-hidden="true"
              />
              <span className="tabular-nums">{likesCount}</span>
              <span className="hidden sm:inline">Like</span>
            </button>

            <Link
              href={`/blog/${article.slug}#comments`}
              aria-label={`${commentsCount} comments on ${article.title}`}
              className="theme-transition inline-flex h-9 items-center gap-1.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-soft)] px-2.5 text-xs font-semibold text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-text)] sm:h-10 sm:px-3.5 sm:text-[13px]"
            >
              <MessageSquare
                className="h-3.5 w-3.5 text-[var(--color-primary)] sm:h-4 sm:w-4"
                aria-hidden="true"
              />
              <span className="tabular-nums">{commentsCount}</span>
              <span className="hidden sm:inline">Comments</span>
            </Link>

            <button
              type="button"
              onClick={handleShare}
              aria-label={`Share ${article.title}`}
              className="theme-transition inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-soft)] px-2.5 text-xs font-semibold text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] sm:h-10 sm:px-3.5 sm:text-[13px]"
            >
              {shareStatus !== 'idle' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[var(--color-primary)] sm:h-4 sm:w-4" aria-hidden="true" />
                  <span className="text-[var(--color-primary)]">
                    {shareStatus === 'copied' ? 'Copied' : 'Shared'}
                  </span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5 text-[var(--color-primary)] sm:h-4 sm:w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Share</span>
                </>
              )}
            </button>
          </div>

          <span
            title={`${viewsCount} views`}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-soft)] px-2.5 text-xs font-semibold text-[var(--color-text-secondary)] sm:h-10 sm:px-3.5 sm:text-[13px]"
          >
            <Eye className="h-3.5 w-3.5 shrink-0 text-[var(--color-primary)] sm:h-4 sm:w-4" aria-hidden="true" />
            <span className="tabular-nums">{viewsCount}</span>
            <span className="hidden sm:inline">Views</span>
          </span>
        </div>

        {/* Compact Quick-Comment Field */}
        <form onSubmit={handleQuickComment} className="space-y-2 border-t border-[var(--color-border)]/70 pt-2.5 sm:pt-3">
          {commentText.trim().length > 0 && (
            <input
              type="text"
              value={commentName}
              onChange={(event) => setCommentName(event.target.value)}
              placeholder="Your name (optional)"
              aria-label={`Your name for commenting on ${article.title}`}
              className="theme-transition h-8 w-full rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 text-xs text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none sm:max-w-[220px]"
            />
          )}

          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <label htmlFor={`quick-comment-${article.id}`} className="sr-only">
                Comment on {article.title}
              </label>
              <input
                id={`quick-comment-${article.id}`}
                type="text"
                value={commentText}
                onChange={(event) => setCommentText(event.target.value)}
                placeholder={commentSent ? 'Comment posted!' : 'Comment this article...'}
                className="theme-transition h-9 w-full rounded-full border border-[var(--color-border)] bg-[var(--color-surface-soft)] px-4 pr-10 text-xs text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:bg-[var(--color-bg)] focus:outline-none sm:h-10 sm:text-sm"
              />
              <button
                type="submit"
                disabled={commentText.trim().length < 2}
                aria-label={`Send comment on ${article.title}`}
                className="theme-transition absolute top-1/2 right-1.5 inline-flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-hover)] disabled:cursor-not-allowed disabled:bg-transparent disabled:text-[var(--color-text-muted)] sm:h-7 sm:w-7"
              >
                {commentSent ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Send className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </form>
      </footer>
    </article>
  );
}
