'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type ReactNode,
} from 'react';
import {
  AlertCircle,
  Check,
  Eye,
  Heart,
  MessageSquare,
  Send,
  Share2,
} from 'lucide-react';
import type { BlogComment } from '@/types/portfolio';

interface StoredEngagementState {
  views: number;
  likes: number;
  liked: boolean;
  comments: BlogComment[];
}

interface AddCommentResult {
  ok: boolean;
  mode: 'remote' | 'local';
  error?: string;
  fieldErrors?: Record<string, string>;
}

interface ArticleEngagementContextValue {
  articleId: string;
  hydrated: boolean;
  views: number;
  likes: number;
  liked: boolean;
  comments: BlogComment[];
  commentsBackendActive: boolean;
  shareStatus: 'idle' | 'copied' | 'shared' | 'error';
  storageWarning: string | null;
  toggleLike: () => void;
  handleShare: () => Promise<void>;
  addComment: (
    name: string,
    email: string,
    message: string,
    website?: string,
  ) => Promise<AddCommentResult>;
}

const ArticleEngagementContext =
  createContext<ArticleEngagementContextValue | null>(null);

const STORAGE_PREFIX = 'mawliid-blog-engagement:id:';
const LEGACY_STORAGE_PREFIX = 'mawliid-blog-engagement:';
const SESSION_VIEW_PREFIX = 'mawliid-blog-viewed:id:';
const LEGACY_SESSION_VIEW_PREFIX = 'mawliid-blog-viewed:';

const EMPTY_STATE: StoredEngagementState = {
  views: 0,
  likes: 0,
  liked: false,
  comments: [],
};

const listenersByArticleId = new Map<string, Set<() => void>>();
const snapshotCache = new Map<string, { raw: string | null; value: StoredEngagementState }>();

function emitChange(articleId: string) {
  const listeners = listenersByArticleId.get(articleId);
  if (!listeners) return;
  listeners.forEach((listener) => listener());
}

function readSnapshot(articleId: string, legacySlug?: string): StoredEngagementState {
  if (typeof window === 'undefined') return EMPTY_STATE;
  try {
    const storageKey = `${STORAGE_PREFIX}${articleId}`;
    let raw = window.localStorage.getItem(storageKey);
    if (!raw && legacySlug) {
      const legacyRaw = window.localStorage.getItem(`${LEGACY_STORAGE_PREFIX}${legacySlug}`);
      if (legacyRaw) {
        const legacyParsed = JSON.parse(legacyRaw) as Partial<StoredEngagementState>;
        const migratedComments = Array.isArray(legacyParsed.comments)
          ? legacyParsed.comments.map((comment) => ({
              ...comment,
              articleId,
            }))
          : [];
        raw = JSON.stringify({ ...legacyParsed, comments: migratedComments });
        window.localStorage.setItem(storageKey, raw);
      }
    }
    const cached = snapshotCache.get(articleId);
    if (cached && cached.raw === raw) {
      return cached.value;
    }

    if (!raw) {
      snapshotCache.set(articleId, { raw: null, value: EMPTY_STATE });
      return EMPTY_STATE;
    }

    const parsed = JSON.parse(raw) as Partial<StoredEngagementState>;
    const value: StoredEngagementState = {
      views: typeof parsed.views === 'number' && parsed.views >= 0 ? parsed.views : 0,
      likes: typeof parsed.likes === 'number' && parsed.likes >= 0 ? parsed.likes : 0,
      liked: Boolean(parsed.liked),
      comments: Array.isArray(parsed.comments)
        ? parsed.comments.map((comment) => ({ ...comment, articleId }))
        : [],
    };
    snapshotCache.set(articleId, { raw, value });
    return value;
  } catch {
    return EMPTY_STATE;
  }
}

function writeEngagement(articleId: string, next: StoredEngagementState): boolean {
  try {
    const raw = JSON.stringify(next);
    window.localStorage.setItem(`${STORAGE_PREFIX}${articleId}`, raw);
    snapshotCache.set(articleId, { raw, value: next });
    emitChange(articleId);
    return true;
  } catch {
    return false;
  }
}

const AUTHOR_PROFILE_KEY = 'mawliid-blog-comment-author';
const EMPTY_AUTHOR_PROFILE = { name: '', email: '' };
const authorProfileListeners = new Set<() => void>();
let cachedAuthorProfile: { raw: string | null; value: { name: string; email: string } } | null = null;

function readAuthorProfileSnapshot(): { name: string; email: string } {
  if (typeof window === 'undefined') return EMPTY_AUTHOR_PROFILE;
  try {
    const raw = window.localStorage.getItem(AUTHOR_PROFILE_KEY);
    if (cachedAuthorProfile && cachedAuthorProfile.raw === raw) {
      return cachedAuthorProfile.value;
    }
    if (!raw) {
      cachedAuthorProfile = { raw: null, value: EMPTY_AUTHOR_PROFILE };
      return EMPTY_AUTHOR_PROFILE;
    }
    const parsed = JSON.parse(raw) as { name?: unknown; email?: unknown };
    const value = {
      name: typeof parsed.name === 'string' ? parsed.name : '',
      email: typeof parsed.email === 'string' ? parsed.email : '',
    };
    cachedAuthorProfile = { raw, value };
    return value;
  } catch {
    return EMPTY_AUTHOR_PROFILE;
  }
}

function writeAuthorProfile(name: string, email: string) {
  try {
    const value = { name: name.trim(), email: email.trim().toLowerCase() };
    const raw = JSON.stringify(value);
    window.localStorage.setItem(AUTHOR_PROFILE_KEY, raw);
    cachedAuthorProfile = { raw, value };
    authorProfileListeners.forEach((listener) => listener());
  } catch {
    // The comment itself was saved; remembering author details is optional.
  }
}

function subscribeAuthorProfile(onStoreChange: () => void) {
  authorProfileListeners.add(onStoreChange);
  const onStorage = (event: StorageEvent) => {
    if (event.key === AUTHOR_PROFILE_KEY) {
      onStoreChange();
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    authorProfileListeners.delete(onStoreChange);
    window.removeEventListener('storage', onStorage);
  };
}

const COMMENT_DRAFT_PREFIX = 'mawliid-blog-comment-draft:id:';
const commentDraftListeners = new Map<string, Set<() => void>>();

function emitCommentDraftChange(articleId: string) {
  const listeners = commentDraftListeners.get(articleId);
  if (!listeners) return;
  listeners.forEach((listener) => listener());
}

export function saveCommentDraft(articleId: string, draft: string) {
  if (typeof window === 'undefined') return;
  try {
    const trimmed = draft.trim();
    if (!trimmed) {
      window.sessionStorage.removeItem(`${COMMENT_DRAFT_PREFIX}${articleId}`);
    } else {
      window.sessionStorage.setItem(`${COMMENT_DRAFT_PREFIX}${articleId}`, trimmed);
    }
    emitCommentDraftChange(articleId);
  } catch {
    // Ignore sessionStorage unavailability; navigation still proceeds.
  }
}

function clearCommentDraft(articleId: string) {
  saveCommentDraft(articleId, '');
}

function readCommentDraftSnapshot(articleId: string): string {
  if (typeof window === 'undefined') return '';
  try {
    return window.sessionStorage.getItem(`${COMMENT_DRAFT_PREFIX}${articleId}`) ?? '';
  } catch {
    return '';
  }
}

function subscribeCommentDraft(articleId: string, onStoreChange: () => void) {
  let set = commentDraftListeners.get(articleId);
  if (!set) {
    set = new Set();
    commentDraftListeners.set(articleId, set);
  }
  set.add(onStoreChange);
  return () => {
    set?.delete(onStoreChange);
  };
}

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const emptySubscribe = () => () => {};

function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'G';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function formatCommentDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return 'Just now';
  }
}

export function ArticleEngagementProvider({
  articleId,
  slug,
  title,
  children,
}: {
  articleId: string;
  slug: string;
  title: string;
  children: ReactNode;
}) {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      let set = listenersByArticleId.get(articleId);
      if (!set) {
        set = new Set();
        listenersByArticleId.set(articleId, set);
      }
      set.add(onStoreChange);

      const onStorage = (event: StorageEvent) => {
        if (event.key === `${STORAGE_PREFIX}${articleId}`) {
          onStoreChange();
        }
      };
      window.addEventListener('storage', onStorage);

      return () => {
        set?.delete(onStoreChange);
        window.removeEventListener('storage', onStorage);
      };
    },
    [articleId],
  );

  const state = useSyncExternalStore(
    subscribe,
    () => readSnapshot(articleId, slug),
    () => EMPTY_STATE,
  );
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const [shareStatus, setShareStatus] = useState<'idle' | 'copied' | 'shared' | 'error'>('idle');
  const [storageWarning, setStorageWarning] = useState<string | null>(null);
  const [remoteComments, setRemoteComments] = useState<BlogComment[] | null>(null);
  const [commentsBackendActive, setCommentsBackendActive] = useState(false);
  const hasRecordedMountView = useRef(false);
  const shareTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!UUID_PATTERN.test(articleId)) return;
    let active = true;

    fetch(`/api/comments?postId=${encodeURIComponent(articleId)}`)
      .then(async (response) => {
        if (!response.ok) return null;
        return (await response.json()) as {
          comments?: BlogComment[];
          configured?: boolean;
        };
      })
      .then((payload) => {
        if (!active || !payload || !payload.configured) return;
        setCommentsBackendActive(true);
        setRemoteComments(Array.isArray(payload.comments) ? payload.comments : []);
      })
      .catch(() => {
        // Keep browser preview fallback when backend comments endpoint is unreachable.
      });

    return () => {
      active = false;
    };
  }, [articleId]);

  useEffect(() => {
    if (!hasRecordedMountView.current) {
      hasRecordedMountView.current = true;
      let alreadyViewedInSession = false;
      try {
        alreadyViewedInSession = Boolean(
          window.sessionStorage.getItem(`${SESSION_VIEW_PREFIX}${articleId}`) ||
          window.sessionStorage.getItem(`${LEGACY_SESSION_VIEW_PREFIX}${slug}`),
        );
      } catch {
        alreadyViewedInSession = false;
      }

      if (!alreadyViewedInSession) {
        const current = readSnapshot(articleId, slug);
        writeEngagement(articleId, {
          ...current,
          views: current.views + 1,
        });
        try {
          window.sessionStorage.setItem(`${SESSION_VIEW_PREFIX}${articleId}`, '1');
        } catch {
          // Ignore sessionStorage unavailability
        }
      }
    }

    return () => {
      if (shareTimerRef.current !== null) {
        window.clearTimeout(shareTimerRef.current);
      }
    };
  }, [articleId, slug]);

  const toggleLike = useCallback(() => {
    const current = readSnapshot(articleId, slug);
    const nextLiked = !current.liked;
    const nextLikes = nextLiked ? current.likes + 1 : Math.max(0, current.likes - 1);
    const saved = writeEngagement(articleId, {
      ...current,
      liked: nextLiked,
      likes: nextLikes,
    });
    if (!saved) {
      setStorageWarning('Browser storage is unavailable; likes cannot be saved.');
    } else {
      setStorageWarning(null);
    }
  }, [articleId, slug]);

  const addLocalPreviewComment = useCallback(
    (name: string, email: string, message: string): AddCommentResult => {
      const current = readSnapshot(articleId, slug);
      const newComment: BlogComment = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        articleId,
        name: name.trim(),
        email: email.trim().toLowerCase(),
        message: message.trim(),
        createdAt: new Date().toISOString(),
      };

      const saved = writeEngagement(articleId, {
        ...current,
        comments: [newComment, ...current.comments].slice(0, 50),
      });

      if (!saved) {
        const warning = 'Unable to persist your comment in browser storage right now.';
        setStorageWarning(warning);
        return { ok: false, mode: 'local', error: warning };
      }
      setStorageWarning(null);
      return { ok: true, mode: 'local' };
    },
    [articleId, slug],
  );

  const addComment = useCallback(
    async (
      name: string,
      email: string,
      message: string,
      website = '',
    ): Promise<AddCommentResult> => {
      if (!UUID_PATTERN.test(articleId)) {
        return addLocalPreviewComment(name, email, message);
      }

      try {
        const response = await fetch('/api/comments', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            postId: articleId,
            name: name.trim(),
            email: email.trim().toLowerCase(),
            message: message.trim(),
            website,
          }),
        });

        const payload = (await response.json().catch(() => ({}))) as {
          comment?: BlogComment | null;
          code?: string;
          error?: string;
          fieldErrors?: Record<string, string>;
          filtered?: boolean;
        };

        if (response.status === 503 && payload.code === 'SERVICE_UNAVAILABLE') {
          return addLocalPreviewComment(name, email, message);
        }

        if (!response.ok) {
          return {
            ok: false,
            mode: 'remote',
            error: payload.error ?? 'Unable to post your comment right now.',
            fieldErrors: payload.fieldErrors,
          };
        }

        if (payload.comment) {
          setCommentsBackendActive(true);
          setRemoteComments((prev) => [payload.comment!, ...(prev ?? [])]);
        }
        setStorageWarning(null);
        return { ok: true, mode: 'remote' };
      } catch {
        return {
          ok: false,
          mode: 'remote',
          error: 'Network error while posting your comment. Please try again.',
        };
      }
    },
    [articleId, addLocalPreviewComment],
  );

  const handleShare = useCallback(async () => {
    const shareUrl = window.location.href;

    const resetSoon = () => {
      if (shareTimerRef.current !== null) {
        window.clearTimeout(shareTimerRef.current);
      }
      shareTimerRef.current = window.setTimeout(() => {
        setShareStatus('idle');
      }, 2400);
    };

    try {
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        await navigator.share({
          title,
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
      // Continue to textarea fallback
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
      setShareStatus(copied ? 'copied' : 'error');
      resetSoon();
    } catch {
      setShareStatus('error');
      resetSoon();
    }
  }, [title]);

  return (
    <ArticleEngagementContext.Provider
      value={{
        articleId,
        hydrated,
        views: state.views,
        likes: state.likes,
        liked: state.liked,
        comments: commentsBackendActive && remoteComments !== null ? remoteComments : state.comments,
        commentsBackendActive,
        shareStatus,
        storageWarning,
        toggleLike,
        handleShare,
        addComment,
      }}
    >
      {children}
    </ArticleEngagementContext.Provider>
  );
}

function useArticleEngagement() {
  const ctx = useContext(ArticleEngagementContext);
  if (!ctx) {
    throw new Error('useArticleEngagement must be used within ArticleEngagementProvider');
  }
  return ctx;
}

export function ArticleHeaderStats() {
  const { hydrated, views, likes, liked, comments, shareStatus, toggleLike, handleShare } =
    useArticleEngagement();

  return (
    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
      <span
        title="Views in this browser"
        className="inline-flex h-7 items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 text-[11px] font-medium text-[var(--color-text-secondary)] sm:h-8 sm:px-3 sm:text-xs"
      >
        <Eye className="h-3.5 w-3.5 text-[var(--color-primary)]" aria-hidden="true" />
        <span className="tabular-nums">{hydrated ? views : 0}</span>
        <span className="sr-only">views</span>
      </span>

      <button
        type="button"
        onClick={toggleLike}
        aria-pressed={liked}
        aria-label={liked ? `Unlike article (${likes} likes)` : `Like article (${likes} likes)`}
        className={`theme-transition inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 text-[11px] font-medium sm:h-8 sm:px-3 sm:text-xs ${
          liked
            ? 'border-[var(--color-primary)] bg-[var(--color-accent-soft)] text-[var(--color-primary)]'
            : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-text)]'
        }`}
      >
        <Heart
          className={`h-3.5 w-3.5 ${liked ? 'fill-current text-[var(--color-primary)]' : 'text-[var(--color-primary)]'}`}
          aria-hidden="true"
        />
        <span className="tabular-nums">{hydrated ? likes : 0}</span>
      </button>

      <a
        href="#comments"
        aria-label={`Jump to comments (${comments.length})`}
        className="theme-transition inline-flex h-7 items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 text-[11px] font-medium text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-text)] sm:h-8 sm:px-3 sm:text-xs"
      >
        <MessageSquare className="h-3.5 w-3.5 text-[var(--color-primary)]" aria-hidden="true" />
        <span className="tabular-nums">{hydrated ? comments.length : 0}</span>
      </a>

      <button
        type="button"
        onClick={handleShare}
        aria-label="Share article link"
        className="theme-transition inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 text-[11px] font-medium text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] sm:h-8 sm:px-3 sm:text-xs"
      >
        {shareStatus === 'copied' || shareStatus === 'shared' ? (
          <>
            <Check className="h-3.5 w-3.5 text-[var(--color-primary)]" aria-hidden="true" />
            <span className="text-[var(--color-primary)]">
              {shareStatus === 'copied' ? 'Copied' : 'Shared'}
            </span>
          </>
        ) : (
          <>
            <Share2 className="h-3.5 w-3.5 text-[var(--color-primary)]" aria-hidden="true" />
            <span className="hidden sm:inline">Share</span>
          </>
        )}
      </button>
    </div>
  );
}

export function ArticleEngagementFooter() {
  const { hydrated, views, likes, liked, comments, shareStatus, toggleLike, handleShare } =
    useArticleEngagement();

  return (
    <section
      aria-label="Article engagement"
      className="mt-10 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:p-6"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-bold text-[var(--color-text)] sm:text-base">
            Enjoyed reading this article?
          </p>
          <p className="mt-0.5 text-xs text-[var(--color-text-muted)]">
            <span className="tabular-nums">{hydrated ? views : 0}</span>{' '}
            {views === 1 ? 'view' : 'views'} ·{' '}
            <span className="tabular-nums">{hydrated ? likes : 0}</span>{' '}
            {likes === 1 ? 'like' : 'likes'} ·{' '}
            <span className="tabular-nums">{hydrated ? comments.length : 0}</span>{' '}
            {comments.length === 1 ? 'comment' : 'comments'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={toggleLike}
            aria-pressed={liked}
            className={`theme-transition inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold sm:min-h-[40px] sm:text-sm ${
              liked
                ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white shadow-sm'
                : 'border-[var(--color-border-strong)] bg-[var(--color-bg)] text-[var(--color-text)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]'
            }`}
          >
            <Heart
              className={`h-4 w-4 ${liked ? 'fill-current' : 'text-[var(--color-primary)]'}`}
              aria-hidden="true"
            />
            <span>{liked ? 'Liked' : 'Like'}</span>
            <span className="tabular-nums opacity-85">({hydrated ? likes : 0})</span>
          </button>

          <a
            href="#comments"
            className="theme-transition inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-bg)] px-4 py-1.5 text-xs font-semibold text-[var(--color-text)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] sm:min-h-[40px] sm:text-sm"
          >
            <MessageSquare className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
            <span>Comment</span>
          </a>

          <button
            type="button"
            onClick={handleShare}
            className="theme-transition inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-bg)] px-4 py-1.5 text-xs font-semibold text-[var(--color-text)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] sm:min-h-[40px] sm:text-sm"
          >
            {shareStatus === 'copied' || shareStatus === 'shared' ? (
              <>
                <Check className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
                <span className="text-[var(--color-primary)]">
                  {shareStatus === 'copied' ? 'Link Copied' : 'Shared'}
                </span>
              </>
            ) : shareStatus === 'error' ? (
              <>
                <AlertCircle className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
                <span>Copy failed</span>
              </>
            ) : (
              <>
                <Share2 className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
                <span>Share</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}

export function ArticleCommentsSection() {
  const {
    articleId,
    hydrated,
    comments,
    commentsBackendActive,
    storageWarning,
    addComment,
  } = useArticleEngagement();

  const savedAuthor = useSyncExternalStore(
    subscribeAuthorProfile,
    readAuthorProfileSnapshot,
    () => EMPTY_AUTHOR_PROFILE,
  );
  const subscribeDraft = useCallback(
    (onStoreChange: () => void) => subscribeCommentDraft(articleId, onStoreChange),
    [articleId],
  );
  const savedDraft = useSyncExternalStore(
    subscribeDraft,
    () => readCommentDraftSnapshot(articleId),
    () => '',
  );

  const [nameOverride, setNameOverride] = useState<string | null>(null);
  const [emailOverride, setEmailOverride] = useState<string | null>(null);
  const [messageOverride, setMessageOverride] = useState<string | null>(null);
  const [website, setWebsite] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [postedMode, setPostedMode] = useState<'remote' | 'local' | null>(null);

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const focusedForDraftRef = useRef(false);

  const name = nameOverride ?? savedAuthor.name;
  const email = emailOverride ?? savedAuthor.email;
  const message = messageOverride ?? savedDraft;
  const hasPendingDraft = hydrated && savedDraft.trim().length > 0;

  useEffect(() => {
    if (!hasPendingDraft || focusedForDraftRef.current) return;
    focusedForDraftRef.current = true;
    const rafId = window.requestAnimationFrame(() => {
      if (!savedAuthor.name.trim()) {
        nameInputRef.current?.focus();
      } else if (!savedAuthor.email.trim()) {
        emailInputRef.current?.focus();
      }
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [hasPendingDraft, savedAuthor.name, savedAuthor.email]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: { name?: string; email?: string; message?: string } = {};

    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 4 || message.trim().length > 2000) {
      nextErrors.message = 'Please write a comment between 4 and 2,000 characters.';
    }

    setErrors(nextErrors);
    setSubmitError(null);
    if (Object.keys(nextErrors).length > 0) {
      setPostedMode(null);
      return;
    }

    setIsSubmitting(true);
    const result = await addComment(name, email, message, website);
    setIsSubmitting(false);

    if (!result.ok) {
      setPostedMode(null);
      if (result.fieldErrors) {
        setErrors(result.fieldErrors);
      }
      setSubmitError(result.error ?? 'Unable to post your comment right now.');
      return;
    }

    writeAuthorProfile(name, email);
    clearCommentDraft(articleId);
    focusedForDraftRef.current = false;
    setNameOverride(null);
    setEmailOverride(null);
    setMessageOverride(null);
    setWebsite('');
    setErrors({});
    setSubmitError(null);
    setPostedMode(result.mode);
  };

  return (
    <section
      id="comments"
      aria-labelledby="comments-heading"
      className="mt-10 scroll-mt-24 border-t border-[var(--color-border)] pt-9"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 sm:gap-2.5">
          <MessageSquare
            className="h-4 w-4 shrink-0 text-[var(--color-primary)] sm:h-5 sm:w-5"
            aria-hidden="true"
          />
          <h2
            id="comments-heading"
            className="text-lg font-bold tracking-tight text-[var(--color-text)] sm:text-xl"
          >
            Comments{' '}
            <span className="font-semibold text-[var(--color-text-muted)] tabular-nums">
              ({hydrated ? comments.length : 0})
            </span>
          </h2>
        </div>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-[var(--color-text-muted)]">
        {commentsBackendActive
          ? 'Your email address is kept private and is never displayed publicly.'
          : 'Your email address is kept private and is never displayed publicly. If backend writes are not yet configured, comments save only in this browser preview.'}
      </p>

      {(storageWarning || submitError) && (
        <div
          role="alert"
          className="mt-3 flex items-start gap-2 rounded-xl border border-[var(--color-primary)] bg-[var(--color-surface)] p-3 text-xs text-[var(--color-text)]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
          <span>{submitError ?? storageWarning}</span>
        </div>
      )}

      {hasPendingDraft && !postedMode && (
        <div
          role="status"
          aria-live="polite"
          className="mt-3 flex items-start gap-2 rounded-xl border border-[var(--color-primary)]/45 bg-[var(--color-accent-soft)] p-3 text-xs text-[var(--color-text)]"
        >
          <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
          <span>Your comment is ready below. Complete your name and email to post it.</span>
        </div>
      )}

      {postedMode && (
        <div
          role="status"
          aria-live="polite"
          className="mt-3 flex items-start gap-2 rounded-xl border border-[var(--color-primary)] bg-[var(--color-accent-soft)] p-3 text-xs text-[var(--color-text)]"
        >
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
          <span>
            {postedMode === 'remote'
              ? 'Your comment has been posted.'
              : 'Your comment has been added to this browser preview.'}
          </span>
        </div>
      )}

      {/* Comment Form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-5 space-y-3.5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:p-6"
      >
        <input
          type="text"
          name="website"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
        <div>
          <label
            htmlFor="comment-author-name"
            className="mb-1.5 block text-xs font-semibold text-[var(--color-text)]"
          >
            Name
          </label>
          <input
            ref={nameInputRef}
            id="comment-author-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(event) => setNameOverride(event.target.value)}
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'comment-name-error' : undefined}
            className="theme-transition min-h-[40px] w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2 text-xs text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none sm:min-h-[44px] sm:text-sm"
          />
          {errors.name && (
            <p id="comment-name-error" className="mt-1 text-xs font-medium text-[var(--color-primary)]">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="comment-author-email" className="mb-1.5 block text-xs font-semibold text-[var(--color-text)]">Email</label>
          <input ref={emailInputRef} id="comment-author-email" name="email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmailOverride(event.target.value)} placeholder="you@example.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'comment-email-error' : undefined} className="theme-transition min-h-[40px] w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2 text-xs text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none sm:min-h-[44px] sm:text-sm" />
          {errors.email && <p id="comment-email-error" className="mt-1 text-xs font-medium text-[var(--color-primary)]">{errors.email}</p>}
        </div>
        <div>
          <label
            htmlFor="comment-body"
            className="mb-1.5 block text-xs font-semibold text-[var(--color-text)]"
          >
            Comment
          </label>
          <textarea
            id="comment-body"
            name="message"
            rows={3}
            required
            value={message}
            onChange={(event) => setMessageOverride(event.target.value)}
            placeholder="Share your thoughts or ask a question about this topic..."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'comment-body-error' : undefined}
            className="theme-transition w-full resize-y rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5 text-xs text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none sm:text-sm"
          />
          {errors.message && (
            <p id="comment-body-error" className="mt-1 text-xs font-medium text-[var(--color-primary)]">
              {errors.message}
            </p>
          )}
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="theme-transition inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full bg-[var(--color-primary)] px-5 py-2 text-xs font-semibold text-white hover:bg-[var(--color-primary-hover)] disabled:cursor-not-allowed disabled:opacity-70 sm:min-h-[44px] sm:px-6 sm:text-sm"
            style={{ boxShadow: 'var(--shadow-button)' }}
          >
            {isSubmitting ? 'Posting…' : 'Post Comment'}
            <Send className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
          </button>
        </div>
      </form>

      {/* Comments List */}
      <div className="mt-5 space-y-3">
        {hydrated && comments.length > 0 ? (
          comments.map((item) => (
            <div
              key={item.id}
              className="theme-transition rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent-soft)] text-xs font-bold text-[var(--color-primary)] sm:h-9 sm:w-9"
                  >
                    {getInitials(item.name)}
                  </span>
                  <div className="leading-snug">
                    <p className="text-xs font-bold text-[var(--color-text)] sm:text-sm">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-[var(--color-text-muted)]">
                      {formatCommentDate(item.createdAt)}
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[var(--color-text-secondary)] sm:text-sm">
                {item.message}
              </p>
            </div>
          ))
        ) : (
          <p className="rounded-2xl border border-dashed border-[var(--color-border)] px-5 py-6 text-center text-xs text-[var(--color-text-muted)] sm:text-sm">
            No comments yet. Be the first to share your thoughts above.
          </p>
        )}
      </div>
    </section>
  );
}

export function useArticleEngagementById(articleId: string, legacySlug: string) {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      let set = listenersByArticleId.get(articleId);
      if (!set) {
        set = new Set();
        listenersByArticleId.set(articleId, set);
      }
      set.add(onStoreChange);

      const onStorage = (event: StorageEvent) => {
        if (event.key === `${STORAGE_PREFIX}${articleId}`) {
          onStoreChange();
        }
      };
      window.addEventListener('storage', onStorage);

      return () => {
        set?.delete(onStoreChange);
        window.removeEventListener('storage', onStorage);
      };
    },
    [articleId],
  );

  const state = useSyncExternalStore(
    subscribe,
    () => readSnapshot(articleId, legacySlug),
    () => EMPTY_STATE,
  );
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const toggleLike = useCallback(() => {
    const current = readSnapshot(articleId, legacySlug);
    const nextLiked = !current.liked;
    const nextLikes = nextLiked ? current.likes + 1 : Math.max(0, current.likes - 1);
    writeEngagement(articleId, {
      ...current,
      liked: nextLiked,
      likes: nextLikes,
    });
  }, [articleId, legacySlug]);

  const addComment = useCallback(
    (name: string, message: string): boolean => {
      const trimmedMessage = message.trim();
      if (trimmedMessage.length < 2) return false;
      const current = readSnapshot(articleId, legacySlug);
      const newComment: BlogComment = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        articleId,
        name: name.trim().length >= 2 ? name.trim() : 'Reader',
        message: trimmedMessage,
        createdAt: new Date().toISOString(),
      };
      return writeEngagement(articleId, {
        ...current,
        comments: [newComment, ...current.comments].slice(0, 50),
      });
    },
    [articleId, legacySlug],
  );

  return { hydrated, state, toggleLike, addComment };
}

export function CardLikeButton({
  articleId,
  slug,
  title,
}: {
  articleId: string;
  slug: string;
  title: string;
}) {
  const { hydrated, state, toggleLike } = useArticleEngagementById(articleId, slug);
  const likesCount = hydrated ? state.likes : 0;
  const isLiked = hydrated && state.liked;

  return (
    <button
      type="button"
      onClick={toggleLike}
      aria-pressed={isLiked}
      aria-label={isLiked ? `Unlike ${title} (${likesCount})` : `Like ${title} (${likesCount})`}
      className={`theme-transition relative z-20 inline-flex cursor-pointer items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-semibold shadow-xs sm:gap-1.5 sm:px-2.5 sm:py-1 sm:text-xs ${
        isLiked
          ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white'
          : 'border-[var(--color-border)] bg-[var(--color-surface-soft)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-text)]'
      }`}
    >
      <Heart
        className={`h-3 w-3 sm:h-3.5 sm:w-3.5 ${isLiked ? 'fill-current' : 'text-[var(--color-primary)]'}`}
        aria-hidden="true"
      />
      <span className="tabular-nums">{likesCount}</span>
    </button>
  );
}

export function CardViewsStat({ articleId, slug }: { articleId: string; slug: string }) {
  const { hydrated, state } = useArticleEngagementById(articleId, slug);
  const viewsCount = hydrated ? state.views : 0;

  return (
    <span
      title={`${viewsCount} views`}
      className="inline-flex items-center gap-1 rounded-md border border-[var(--color-border)] bg-[var(--color-surface-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--color-text-secondary)] shadow-xs sm:gap-1.5 sm:px-2.5 sm:py-1 sm:text-xs"
    >
      <Eye className="h-3 w-3 shrink-0 text-[var(--color-primary)] sm:h-3.5 sm:w-3.5" aria-hidden="true" />
      <span className="tabular-nums">{viewsCount}</span>
      <span className="sr-only">views</span>
    </span>
  );
}
