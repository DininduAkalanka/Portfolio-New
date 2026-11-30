import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const TYPE_MS = 70;
const DELETE_MS = 35;
const PAUSE_MS = 2200;

function nextState({ index, length, deleting }, words) {
  const word = words[index % words.length];
  if (!deleting) {
    return length < word.length
      ? { index, length: length + 1, deleting: false }
      : { index, length, deleting: true };
  }
  return length > 0
    ? { index, length: length - 1, deleting: true }
    : { index: (index + 1) % words.length, length: 0, deleting: false };
}

/**
 * Types and deletes each role in turn. Isolated in its own component so only
 * this line re-renders on every keystroke (not the whole hero).
 * Screen readers get the full, static list; reduced-motion users see the
 * first role without animation.
 */
function TypewriterRole({ roles }) {
  const reduceMotion = useReducedMotion();
  const [state, setState] = useState({ index: 0, length: 0, deleting: false });

  useEffect(() => {
    if (reduceMotion || roles.length === 0) return undefined;
    const word = roles[state.index % roles.length];
    const delay = state.deleting ? DELETE_MS : state.length === word.length ? PAUSE_MS : TYPE_MS;
    const timer = setTimeout(() => setState((s) => nextState(s, roles)), delay);
    return () => clearTimeout(timer);
  }, [state, roles, reduceMotion]);

  if (roles.length === 0) return null;

  const visibleText = reduceMotion
    ? roles[0]
    : roles[state.index % roles.length].slice(0, state.length);

  return (
    <>
      <span className="sr-only">{roles.join(', ')}</span>
      <span className="typewriter" aria-hidden="true">
        {visibleText}
        {!reduceMotion && <span className="typewriter__cursor" />}
      </span>
    </>
  );
}

export default TypewriterRole;
