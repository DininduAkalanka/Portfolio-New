import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { usePrefersReducedMotion } from '../hooks/useMediaQuery';

const TABS = [
  { id: 'profile', name: 'profile.json', color: '#f3b372' },
  { id: 'skills', name: 'skills.sh', color: '#67e8f9' },
  { id: 'projects', name: 'projects.ts', color: '#fb7185' },
];

// Typing rhythm (ms per character), with short pauses where a person would pause
const CHAR_MS = 24;
const PAUSE_MS = { '\n': 170, ',': 55, ':': 40, '{': 80, '[': 80 };

/* ── Content as coloured tokens: [{ t: text, c: className }] ─────────────── */

function profileTokens(profile) {
  const json = JSON.stringify({
    name: profile.name,
    roles: profile.roles,
    degree: profile.degree,
    location: profile.location,
    status: 'undergraduate, open_to_work',
    focus: 'AI for real-world problems',
  }, null, 2);
  const tokens = [];
  json.split('\n').forEach((line, i, all) => {
    const m = /^(\s*)("[^"]+")(:\s?)(.*)$/.exec(line);
    if (m) {
      tokens.push({ t: m[1] }, { t: m[2], c: 'console__key' }, { t: m[3] }, { t: m[4], c: 'console__value' });
    } else {
      tokens.push({ t: line, c: 'console__muted' });
    }
    if (i < all.length - 1) tokens.push({ t: '\n' });
  });
  return tokens;
}

function skillsTokens(skills) {
  const groups = skills.reduce((acc, s) => {
    (acc[s.category] ||= []).push(s.name);
    return acc;
  }, {});
  const tokens = [{ t: '$ cat skills.txt\n', c: 'console__muted' }];
  Object.entries(groups).forEach(([category, names]) => {
    tokens.push({ t: `\n${category}\n`, c: 'console__keyword' }, { t: `  ${names.join(', ')}\n`, c: 'console__value' });
  });
  return tokens;
}

function projectTokens(projects) {
  const tokens = [{ t: 'export const', c: 'console__keyword' }, { t: ' featured = [\n' }];
  projects.slice(0, 4).forEach((p) => {
    const name = p.shortName || p.title.split(/ — |: /)[0];
    tokens.push(
      { t: '  { ' }, { t: 'name', c: 'console__key' }, { t: ': ' }, { t: `"${name}"`, c: 'console__value' }, { t: ',\n' },
      { t: '    ' }, { t: 'stack', c: 'console__key' }, { t: ': ' },
      { t: `[${p.tags.slice(0, 3).map((t) => `"${t}"`).join(', ')}]`, c: 'console__value' }, { t: ' },\n' },
    );
  });
  tokens.push({ t: '];' });
  return tokens;
}

/** Cumulative reveal time (ms) for every character, with natural pauses. */
function buildSchedule(text) {
  const times = new Array(text.length);
  let t = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    t += CHAR_MS + (PAUSE_MS[ch] || 0) + ((i * 7) % 5) - 2; // small deterministic jitter
    times[i] = t;
  }
  return times;
}

/**
 * Renders tokens with the first `count` characters visible. The rest are kept
 * in place but invisible, so the card never changes size while typing.
 */
function TypedCode({ tokens, count, showCaret }) {
  const out = [];
  let remaining = count;
  let caretPlaced = false;
  tokens.forEach((tok, i) => {
    const shown = Math.max(0, Math.min(tok.t.length, remaining));
    remaining -= shown;
    if (shown > 0) out.push(<span key={`v${i}`} className={tok.c}>{tok.t.slice(0, shown)}</span>);
    if (!caretPlaced && shown < tok.t.length) {
      if (showCaret) out.push(<span key="caret" className="console__caret" aria-hidden="true" />);
      caretPlaced = true;
    }
    if (shown < tok.t.length) {
      out.push(<span key={`h${i}`} className={`console__ghost ${tok.c || ''}`} aria-hidden="true">{tok.t.slice(shown)}</span>);
    }
  });
  if (!caretPlaced && showCaret) out.push(<span key="caret" className="console__caret" aria-hidden="true" />);
  return <pre className="console__pre">{out}</pre>;
}

/**
 * Decorative "editor" in the hero. Each tab types itself out the first time it
 * is shown (click the editor to finish instantly); revisits show it at once.
 * Content is generated from the real portfolio data. Accessibility: tabs follow
 * the WAI-ARIA tabs pattern, the full text is in the DOM from the start, and
 * reduced-motion users get the finished text without animation.
 */
function InteractiveConsole() {
  const { profile, skills, projects } = usePortfolio();
  const reduceMotion = usePrefersReducedMotion();
  const [active, setActive] = useState(TABS[0].id);
  const [typed, setTyped] = useState({}); // tab id -> true once fully typed
  const [count, setCount] = useState(0);
  const [inView, setInView] = useState(false);
  const tabRefs = useRef([]);
  const cardRef = useRef(null);
  const baseId = useId();

  const tokensByTab = useMemo(() => ({
    profile: profileTokens(profile),
    skills: skillsTokens(skills),
    projects: projectTokens(projects),
  }), [profile, skills, projects]);

  const tokens = tokensByTab[active];
  const text = useMemo(() => tokens.map((tok) => tok.t).join(''), [tokens]);
  const schedule = useMemo(() => buildSchedule(text), [text]);
  const done = reduceMotion || typed[active];
  const visible = done ? text.length : count;

  // Start typing only once the editor is on screen
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Typing loop (requestAnimationFrame, frame-rate independent)
  useEffect(() => {
    if (done || !inView) return undefined;
    let raf;
    const start = performance.now() - (schedule[count - 1] ?? 0); // resume where it paused
    const tick = (now) => {
      const elapsed = now - start;
      let n = count;
      while (n < schedule.length && schedule[n] <= elapsed) n++;
      setCount(n);
      if (n >= schedule.length) {
        setTyped((prev) => ({ ...prev, [active]: true }));
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // `count` is intentionally read only when (re)starting, to resume mid-way
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done, inView, schedule, active]);

  const selectTab = (id) => {
    if (id === active) return;
    setActive(id);
    setCount(0);
  };

  const finishTyping = () => {
    if (!done) setTyped((prev) => ({ ...prev, [active]: true }));
  };

  const onTabKeyDown = (e, index) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = (index + (e.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length;
    selectTab(TABS[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="console" ref={cardRef}>
      <div className="console__titlebar">
        <div className="console__lights" aria-hidden="true">
          <span style={{ background: '#ff5f56' }} />
          <span style={{ background: '#ffbd2e' }} />
          <span style={{ background: '#27c93f' }} />
        </div>
        <div className="console__title">
          ~/{(profile.name || 'dev').split(' ')[0].toLowerCase()}/portfolio
        </div>
        <div className="console__spacer" />
      </div>

      <div className="console__tabs" role="tablist" aria-label="Portfolio snapshot">
        {TABS.map((tab, index) => {
          const selected = active === tab.id;
          return (
            <button
              key={tab.id}
              ref={(el) => { tabRefs.current[index] = el; }}
              id={`${baseId}-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              className={`console__tab${selected ? ' console__tab--active' : ''}`}
              onClick={() => selectTab(tab.id)}
              onKeyDown={(e) => onTabKeyDown(e, index)}
            >
              <span className="console__tab-dot" style={{ background: tab.color }} aria-hidden="true" />
              {tab.name}
            </button>
          );
        })}
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${active}`}
        className="console__body console-body"
        tabIndex={0}
        onClick={finishTyping}
        title={done ? undefined : 'Click to finish typing'}
      >
        {/* Screen readers get the complete text immediately */}
        <span className="sr-only">{text}</span>
        <div aria-hidden="true">
          <TypedCode tokens={tokens} count={visible} showCaret={!reduceMotion} />
        </div>
      </div>
    </div>
  );
}

export default InteractiveConsole;
