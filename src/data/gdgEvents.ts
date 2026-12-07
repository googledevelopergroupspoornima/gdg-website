import type { Event } from './events';

/* ------------------------------------------------------------------
 * Live events from the official GDG on Campus site — no backend needed.
 *
 * The chapter page is served by the Bevy platform, which exposes a
 * public JSON API (the same one its own pages use):
 *
 *   https://gdg.community.dev/api/event_slim/for_chapter/2069/
 *     ?status=Live       -> published upcoming / currently-running events
 *     ?status=Completed  -> past events
 *
 * That API answers with `Access-Control-Allow-Origin: *`, so the
 * browser can fetch it directly from this static site — no server,
 * proxy, or API key required. If it is ever unreachable, callers fall
 * back to the hand-written events in ./events.ts.
 * ------------------------------------------------------------------ */

export const CHAPTER_ID = 2069;
export const CHAPTER_URL =
  'https://gdg.community.dev/gdg-on-campus-poornima-university-jaipur-india/';
const API_BASE = `https://gdg.community.dev/api/event_slim/for_chapter/${CHAPTER_ID}/`;

const FIELDS = [
  'id',
  'title',
  'start_date',
  'end_date',
  'event_type_title',
  'cropped_picture_url',
  'cropped_banner_url',
  'url',
  'cohost_registration_url',
  'description',
  'description_short',
  'chapter_id',
].join(',');

interface GdgApiEvent {
  id?: number;
  title?: string;
  start_date?: string;
  end_date?: string;
  cropped_picture_url?: string | null;
  cropped_banner_url?: string | null;
  url?: string;
  cohost_registration_url?: string | null;
  description?: string | null;
  description_short?: string | null;
}

interface GdgApiResponse {
  count?: number;
  results?: GdgApiEvent[];
  links?: { next?: string | null } | null;
}

/* ------------------------- text helpers ------------------------- */

const NAMED_ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  ndash: '–',
  mdash: '—',
  hellip: '…',
};

function decodeEntities(text: string): string {
  return text
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex: string) =>
      String.fromCodePoint(parseInt(hex, 16)),
    )
    .replace(/&#(\d+);/g, (_, dec: string) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&([a-zA-Z]+);/g, (whole, name: string) => NAMED_ENTITIES[name] ?? whole);
}

/** API descriptions arrive as HTML — turn them into readable plain text. */
export function stripHtml(html: string | null | undefined): string {
  if (!html) return '';
  return decodeEntities(
    html
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/(p|div|li|h[1-6])>/gi, '\n')
      .replace(/<[^>]*>/g, ''),
  )
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function truncate(text: string, max = 180): string {
  const flat = text.replace(/\s+/g, ' ').trim();
  if (flat.length <= max) return flat;
  const cut = flat.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(' ') > 0 ? cut.lastIndexOf(' ') : max).trim()}…`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/&amp;/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Detail-page slug comes from the official event URL, so it stays stable. */
function slugFromUrl(url: string | undefined, title: string): string {
  if (url) {
    const last = url.replace(/\/+$/, '').split('/').pop() ?? '';
    // Official slugs look like:
    // google-gdg-on-campus-poornima-university-jaipur-india-presents-<slug>
    const marker = last.indexOf('-presents-');
    const cleaned = marker >= 0 ? last.slice(marker + '-presents-'.length) : last;
    if (cleaned) return cleaned;
  }
  return slugify(title) || 'event';
}

/* ------------------------- classification ------------------------- */

/**
 * The API's event_type_title is the *registration* type ("Free
 * registration", "Paid registration"), not a topic — so the category
 * shown on this site's cards is inferred from the title instead.
 */
export function inferCategory(title: string): string {
  const t = title.toLowerCase();
  if (/hackathon|solution challenge|devfest/.test(t)) return 'Hackathon';
  if (/orientation|welcome/.test(t)) return 'Orientation';
  if (/info session|briefing|overview|insights/.test(t)) return 'Info Session';
  if (/workshop|bootcamp|study jam|build with|lets hack|hands-on|tech winter/i.test(t))
    return 'Workshop';
  return 'Community';
}

const TOPIC_KEYWORDS: Array<[RegExp, string]> = [
  [/gemini|genai|generative ai/i, 'Gemini'],
  [/\bai\b|artificial intelligence/i, 'AI'],
  [/firebase/i, 'Firebase'],
  [/google cloud|\bgcp\b/i, 'Google Cloud'],
  [/flutter/i, 'Flutter'],
  [/android/i, 'Android'],
  [/angular|html|css|javascript|web\b/i, 'Web'],
  [/hackathon/i, 'Hackathon'],
  [/devfest/i, 'DevFest'],
];

function inferTopics(text: string): string[] {
  return TOPIC_KEYWORDS.filter(([re]) => re.test(text)).map(([, label]) => label);
}

const COVER_COLORS = ['#4D65FF', '#FF8066', '#FF7DAF', '#F9AB00', '#4285F4', '#34A853'];

/* ------------------------- dates (Asia/Kolkata) ------------------------- */

const dateInIST = (iso: string): string => {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date(iso));
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  return `${get('year')}-${get('month')}-${get('day')}`;
};

const dateLabelInIST = (iso: string): string =>
  new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(iso));

/* ------------------------- mapping ------------------------- */

function mapStatus(
  raw: GdgApiEvent,
  apiStatus: 'Live' | 'Completed',
  now: number,
): Event['status'] {
  if (apiStatus === 'Completed') return 'past';
  const start = raw.start_date ? Date.parse(raw.start_date) : NaN;
  const end = raw.end_date ? Date.parse(raw.end_date) : NaN;
  if (!Number.isNaN(end) && now > end) return 'past';
  if (!Number.isNaN(start) && now >= start) return 'live';
  return 'upcoming';
}

function mapEvent(raw: GdgApiEvent, apiStatus: 'Live' | 'Completed', now: number): Event | null {
  const title = (raw.title ?? '').trim();
  if (!title || !raw.start_date) return null;

  const fullDescription = stripHtml(raw.description) || stripHtml(raw.description_short);
  const category = inferCategory(title);
  const topics = inferTopics(`${title} ${fullDescription}`);
  const slug = slugFromUrl(raw.url, title);
  const imageUrl = [raw.cropped_banner_url, raw.cropped_picture_url].find(
    (u): u is string => !!u && !u.includes('GDG_Bevy_Default'),
  );

  return {
    id: slug,
    slug,
    title,
    date: dateInIST(raw.start_date),
    dateLabel: dateLabelInIST(raw.start_date),
    category,
    tags: topics,
    shortDescription: truncate(fullDescription || stripHtml(raw.description_short)),
    fullDescription: fullDescription || stripHtml(raw.description_short),
    // Venue isn't exposed by the slim API, so location is left unset
    // rather than guessed — the official listing (sourceUrl) has it.
    status: mapStatus(raw, apiStatus, now),
    sourceUrl: raw.url,
    registrationUrl:
      apiStatus === 'Live' ? (raw.cohost_registration_url || raw.url) : undefined,
    technologies: topics,
    coverColor: COVER_COLORS[slug.length % COVER_COLORS.length],
    imageUrl,
  };
}

/* ------------------------- fetching ------------------------- */

async function fetchStatusPage(url: string, signal: AbortSignal): Promise<GdgApiResponse> {
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`GDG API responded ${res.status}`);
  return (await res.json()) as GdgApiResponse;
}

async function fetchStatus(
  status: 'Live' | 'Completed',
  signal: AbortSignal,
): Promise<GdgApiEvent[]> {
  const params = new URLSearchParams({
    page_size: '50',
    status,
    include_cohosted_events: 'true',
    visible_on_parent_chapter_only: 'true',
    order: status === 'Live' ? 'start_date' : '-start_date',
    fields: FIELDS,
    page: '1',
  });
  let url: string | null = `${API_BASE}?${params.toString()}`;
  const all: GdgApiEvent[] = [];

  // Follow links.next (public https URLs) until the last page.
  for (let page = 0; url && page < 10; page++) {
    const data: GdgApiResponse = await fetchStatusPage(url, signal);
    all.push(...(data.results ?? []));
    url = data.links?.next ?? null;
  }
  return all;
}

let cache: { at: number; promise: Promise<Event[]> } | null = null;
const CACHE_MS = 5 * 60 * 1000;

/**
 * Fetch all live + past events from the official GDG API and map them
 * to this site's Event shape. Results are cached in-memory for 5
 * minutes so Home / Events / Detail pages don't refetch separately.
 * Throws on network failure — callers fall back to local data.
 */
export function fetchGdgEvents(options?: { force?: boolean }): Promise<Event[]> {
  if (!options?.force && cache && Date.now() - cache.at < CACHE_MS) {
    return cache.promise;
  }

  const promise = (async () => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10_000);
    try {
      const now = Date.now();
      const [live, completed] = await Promise.all([
        fetchStatus('Live', controller.signal),
        fetchStatus('Completed', controller.signal),
      ]);

      const mapped = [
        ...live.map((raw) => mapEvent(raw, 'Live', now)),
        ...completed.map((raw) => mapEvent(raw, 'Completed', now)),
      ].filter((e): e is Event => e !== null);

      // Dedupe by slug, then order: upcoming/live soonest-first, past newest-first.
      const bySlug = new Map<string, Event>();
      for (const e of mapped) if (!bySlug.has(e.slug)) bySlug.set(e.slug, e);
      const unique = [...bySlug.values()];

      const upcoming = unique
        .filter((e) => e.status !== 'past')
        .sort((a, b) => a.date.localeCompare(b.date));
      const past = unique
        .filter((e) => e.status === 'past')
        .sort((a, b) => b.date.localeCompare(a.date));

      return [...upcoming, ...past];
    } finally {
      clearTimeout(timeout);
    }
  })();

  cache = { at: Date.now(), promise };
  // Don't cache failures — let the next mount retry immediately.
  promise.catch(() => {
    if (cache?.promise === promise) cache = null;
  });
  return promise;
}

/** Normalised title key used to merge API events with the local fallback list. */
export const normalizeTitle = (title: string) => slugify(title);
