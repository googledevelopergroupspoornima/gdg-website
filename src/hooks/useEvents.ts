import { useCallback, useEffect, useState } from 'react';
import { events as fallbackEvents, type Event } from '../data/events';
import { fetchGdgEvents, normalizeTitle } from '../data/gdgEvents';

export interface UseEventsResult {
  /** Live API events when reachable, otherwise the local fallback list. */
  events: Event[];
  loading: boolean;
  /** True when events came from the official GDG API. */
  isLive: boolean;
  error: string | null;
  lastSyncedAt: Date | null;
  refetch: () => void;
}

/**
 * Loads events from the official GDG chapter API (no backend — the API
 * allows cross-origin fetching). Starts with the hand-written fallback
 * events so the UI is never empty, then swaps in the live list.
 * Fallback events the API doesn't know about yet are kept (matched by
 * normalised title), so nothing local is ever lost.
 */
export function useEvents(): UseEventsResult {
  const [events, setEvents] = useState<Event[]>(fallbackEvents);
  const [loading, setLoading] = useState(true);
  const [isLive, setIsLive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<Date | null>(null);
  const [attempt, setAttempt] = useState(0);

  const refetch = useCallback(() => {
    setLoading(true);
    setAttempt((n) => n + 1);
  }, []);

  useEffect(() => {
    let cancelled = false;

    fetchGdgEvents({ force: attempt > 0 })
      .then((live) => {
        if (cancelled || live.length === 0) return;
        const liveTitles = new Set(live.map((e) => normalizeTitle(e.title)));
        const extras = fallbackEvents.filter(
          (e) => !liveTitles.has(normalizeTitle(e.title)),
        );
        setEvents([...live, ...extras]);
        setIsLive(true);
        setError(null);
        setLastSyncedAt(new Date());
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : 'Could not reach the official GDG site.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [attempt]);

  return { events, loading, isLive, error, lastSyncedAt, refetch };
}
