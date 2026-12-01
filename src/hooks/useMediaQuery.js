import { useSyncExternalStore } from 'react';

/**
 * Subscribes to a CSS media query, e.g. useMediaQuery('(max-width: 767px)').
 * Uses useSyncExternalStore, so there is no setState-in-effect and no extra
 * render pass. Returns false where matchMedia is unavailable.
 */
export function useMediaQuery(query) {
  return useSyncExternalStore(
    (onChange) => {
      if (typeof window === 'undefined' || !window.matchMedia) return () => {};
      const media = window.matchMedia(query);
      media.addEventListener('change', onChange);
      return () => media.removeEventListener('change', onChange);
    },
    () => (typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(query).matches : false),
    () => false
  );
}

/** True when the visitor asked the OS to reduce motion. */
export function usePrefersReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}
