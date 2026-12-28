import type { BriefFormat, FilterGenre, YouTubeVideoItem } from '../data/studioData';

export const DEFAULT_FPS = 24;

export function clampTime(seconds: number, duration: number): number {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return 0;
  }
  if (duration <= 0) {
    return 0;
  }
  return Math.min(duration, seconds);
}

/**
 * Formats seconds as MM:SS:FF where the final pair is a 24 fps frame counter.
 */
export function formatTimecode(seconds: number, fps = DEFAULT_FPS): string {
  const safe = Number.isFinite(seconds) && seconds > 0 ? seconds : 0;
  const whole = Math.floor(safe);
  const minutes = Math.floor(whole / 60);
  const secs = whole % 60;
  const frame = Math.floor((safe - whole) * fps + 0.00001) % fps;
  return [minutes, secs, frame].map((n) => String(n).padStart(2, '0')).join(':');
}

export function calculateProgress(seconds: number, duration: number): number {
  if (!Number.isFinite(seconds) || !Number.isFinite(duration) || duration <= 0) {
    return 0;
  }
  return Math.max(0, Math.min(100, (seconds / duration) * 100));
}

export function filterVideos(videos: YouTubeVideoItem[], genre: FilterGenre): YouTubeVideoItem[] {
  if (genre === 'all') {
    return videos;
  }
  return videos.filter((video) => video.category === genre);
}

export function extractYouTubeId(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  try {
    const url = new URL(trimmed);
    const host = url.hostname.replace(/^www\./, '');
    if (host === 'youtu.be') {
      const id = url.pathname.split('/').filter(Boolean)[0];
      return id && id.length >= 6 ? id : null;
    }
    if (host.endsWith('youtube.com')) {
      const watchId = url.searchParams.get('v');
      if (watchId) return watchId;
      const parts = url.pathname.split('/').filter(Boolean);
      if ((parts[0] === 'shorts' || parts[0] === 'embed' || parts[0] === 'live') && parts[1]) {
        return parts[1];
      }
    }
  } catch {
    return null;
  }
  return null;
}

export function buildYouTubeEmbedUrl(youtubeId: string, autoplay = true): string {
  const params = new URLSearchParams({
    autoplay: autoplay ? '1' : '0',
    rel: '0',
    modestbranding: '1',
    playsinline: '1',
  });
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}?${params.toString()}`;
}

export function dedupeVideosById(videos: YouTubeVideoItem[]): YouTubeVideoItem[] {
  const seen = new Set<string>();
  return videos.filter((video) => {
    if (seen.has(video.youtubeId)) return false;
    seen.add(video.youtubeId);
    return true;
  });
}

export function isTrialFormat(format: BriefFormat): boolean {
  return format.startsWith('Trial');
}

export function getBriefDialogTitle(format: BriefFormat): string {
  return isTrialFormat(format) ? 'Try a reel' : 'Start a project';
}

const FORMAT_SCOPE_PHRASES: Record<Exclude<BriefFormat, 'Trial reel · $20'>, string> = {
  'Project enquiry': 'a video editing project',
  'Reels & Shorts': 'social videos',
  'YouTube video': 'a YouTube edit',
  'Brand or product ad': 'a brand or product ad',
  'Monthly editing': 'recurring monthly editing',
};

export interface EmailDraft {
  title: string;
  body: string;
  clipboardText: string;
}

export function buildEmailDraft(
  format: BriefFormat,
  rawNotes: string,
  senderName = '',
  senderEmail = '',
  footageLink = ''
): EmailDraft {
  const title = `YAVA | ${format}`;
  const message = isTrialFormat(format)
    ? 'I’d like to try one $20 reel. Please send me the next steps.'
    : `I’d like a quote for ${FORMAT_SCOPE_PHRASES[format as Exclude<BriefFormat, 'Trial reel · $20'>]}.`;

  const details: string[] = [];
  if (senderName.trim()) details.push(`Name: ${senderName.trim()}`);
  if (senderEmail.trim()) details.push(`Reply-to: ${senderEmail.trim()}`);
  if (footageLink.trim()) details.push(`Footage / Reference: ${footageLink.trim()}`);

  const notes = rawNotes.trim();
  const body = [
    'Hi YAVA,',
    message,
    details.length ? details.join('\n') : '',
    notes,
    'Thank you!',
  ]
    .filter(Boolean)
    .join('\n\n');

  return {
    title,
    body,
    clipboardText: `${title}\n\n${body}`,
  };
}

export function buildMailtoUrl(email: string, draft: Pick<EmailDraft, 'title' | 'body'>): string {
  return `mailto:${email}?subject=${encodeURIComponent(draft.title)}&body=${encodeURIComponent(draft.body)}`;
}

export interface ContactFormInput {
  name: string;
  email: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function validateContactForm(input: ContactFormInput): ContactFormErrors {
  const errors: ContactFormErrors = {};
  if (!input.name.trim()) {
    errors.name = 'Please enter your name.';
  }
  const email = input.email.trim();
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!input.message.trim()) {
    errors.message = 'Tell us briefly what you’d like edited.';
  }
  return errors;
}

export function wrapCarouselIndex(index: number, total: number): number {
  if (total <= 0) return 0;
  return ((index % total) + total) % total;
}

/**
 * Computes shortest signed distance from activeIndex around a circular deck
 * so cards seamlessly flank the spotlight on both left (negative) and right (positive).
 */
export function getCircularOffset(index: number, activeIndex: number, total: number): number {
  if (total <= 0) return 0;
  const active = wrapCarouselIndex(activeIndex, total);
  const current = wrapCarouselIndex(index, total);
  let diff = current - active;
  const half = total / 2;
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

