import { useEffect, useRef } from 'react';

/** Anything the site treats as clickable — the follower snaps up over these. */
const HOT_SELECTOR =
  'a, button, input, textarea, select, summary, [role="button"], [role="link"], [tabindex]:not([tabindex="-1"])';

/** Places where the native cursor has to do the talking instead. */
const NATIVE_SELECTOR =
  'textarea, input[type="range"], input[type="file"], [disabled], [aria-disabled="true"], [contenteditable]:not([contenteditable="false"]), ' +
  "input:not([type='checkbox']):not([type='radio']):not([type='button']):not([type='submit']):not([type='reset']):not([type='range']):not([type='file'])";

const walkable = (node: EventTarget | null): node is Element =>
  !!node && typeof (node as Element).closest === 'function';

/** Render the pointer and animated accent together so the circle can overlap it. */
export function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia('(any-pointer: fine)').matches) return;
    const el = ref.current;
    if (!el) return;
    let lastX = -1;
    let lastY = -1;
    let active = false;
    let lastTarget: EventTarget | null = null;

    // Decide hover vs. native (text/disabled) state for the element under
    // the pointer.
    const restyle = (target: EventTarget | null) => {
      const native = walkable(target) && !!target.closest(NATIVE_SELECTOR);
      el.classList.toggle('is-native', native);
      el.classList.toggle('is-hover', !native && walkable(target) && !!target.closest(HOT_SELECTOR));
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      lastX = e.clientX;
      lastY = e.clientY;
      el.style.transform = `translate3d(${lastX}px, ${lastY}px, 0)`;
      if (!active) {
        active = true;
        document.documentElement.classList.add('has-layered-cursor');
        el.classList.add('is-visible');
      }
      if (e.target !== lastTarget) {
        lastTarget = e.target;
        restyle(e.target);
      }
    };

    // Scrolling moves content under a still pointer, so re-check there too.
    const onScroll = () => {
      if (lastX < 0) return;
      lastTarget = document.elementFromPoint(lastX, lastY);
      restyle(lastTarget);
    };

    const onDown = (event: PointerEvent) => { if (event.pointerType === 'mouse') el.classList.add('is-press'); };
    const onUp = () => el.classList.remove('is-press');
    const hide = () => {
      el.classList.remove('is-visible', 'is-press');
      document.documentElement.classList.remove('has-layered-cursor');
      active = false;
      lastTarget = null;
    };
    const onOut = (e: PointerEvent) => {
      if (e.relatedTarget) return;
      // A removed element can have no relatedTarget even when the pointer
      // remains in the window; avoid flashing a second native cursor then.
      if (e.clientX > 0 && e.clientY > 0 && e.clientX < window.innerWidth && e.clientY < window.innerHeight) return;
      hide();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('pointercancel', onUp);
    window.addEventListener('pointerout', onOut);
    window.addEventListener('blur', hide);
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      window.removeEventListener('pointerout', onOut);
      window.removeEventListener('blur', hide);
      window.removeEventListener('scroll', onScroll, { capture: true });
      el.classList.remove('is-visible', 'is-hover', 'is-native', 'is-press');
      document.documentElement.classList.remove('has-layered-cursor');
      el.style.transform = '';
    };
  }, []);

  return (
    <div className="cursor-follower" ref={ref} aria-hidden="true">
      <div className="cursor-arrow" />
      <div className="cursor-follower-box"><span /></div>
    </div>
  );
}
