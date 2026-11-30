import { useId, useMemo, useRef, useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';

const TABS = [
  { id: 'profile', name: 'profile.json', color: '#f3b372' },
  { id: 'skills', name: 'skills.sh', color: '#67e8f9' },
  { id: 'projects', name: 'projects.ts', color: '#fb7185' },
];

/** Renders a JSON object with simple key/value syntax colouring. */
function JsonView({ value }) {
  const lines = JSON.stringify(value, null, 2).split('\n');
  return (
    <pre className="console__pre">
      {lines.map((line, idx) => {
        const match = /^(\s*)("[^"]+")(:\s?)(.*)$/.exec(line);
        if (!match) return <div key={idx} className="console__muted">{line}</div>;
        return (
          <div key={idx}>
            {match[1]}
            <span className="console__key">{match[2]}</span>
            {match[3]}
            <span className="console__value">{match[4]}</span>
          </div>
        );
      })}
    </pre>
  );
}

/**
 * Decorative "editor" in the hero. Every tab is generated from the real
 * portfolio data (no simulated output), and the tab strip follows the WAI-ARIA
 * tabs pattern (arrow keys move between tabs).
 */
function InteractiveConsole() {
  const { profile, skills, projects } = usePortfolio();
  const [active, setActive] = useState(TABS[0].id);
  const tabRefs = useRef([]);
  const baseId = useId();

  const skillsByCategory = useMemo(() => skills.reduce((acc, s) => {
    (acc[s.category] ||= []).push(s.name);
    return acc;
  }, {}), [skills]);

  const featured = projects.slice(0, 4);

  const onTabKeyDown = (e, index) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = (index + (e.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length;
    setActive(TABS[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="console">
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
              onClick={() => setActive(tab.id)}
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
      >
        {active === 'profile' && (
          <JsonView
            value={{
              name: profile.name,
              roles: profile.roles,
              location: profile.location,
              status: 'open_to_work',
              focus: 'Full-Stack Dev & Applied AI',
            }}
          />
        )}

        {active === 'skills' && (
          <div>
            <div className="console__muted console__prompt">$ cat skills.txt</div>
            {Object.entries(skillsByCategory).map(([category, names]) => (
              <div key={category} className="console__group">
                <span className="console__group-label">{category}:</span>
                <div className="console__chips">
                  {names.map((name) => <span key={name} className="console__chip">{name}</span>)}
                </div>
              </div>
            ))}
          </div>
        )}

        {active === 'projects' && (
          <pre className="console__pre">
            <span className="console__keyword">export const</span> featured = [{'\n'}
            {featured.map((p) => (
              <span key={p.id}>
                {'  { '}
                <span className="console__key">name</span>: <span className="console__value">&quot;{p.title.split(' — ')[0]}&quot;</span>,{'\n'}
                {'    '}
                <span className="console__key">stack</span>: <span className="console__value">[{p.tags.slice(0, 3).map((t) => `"${t}"`).join(', ')}]</span>{' },\n'}
              </span>
            ))}
            ];
          </pre>
        )}
      </div>
    </div>
  );
}

export default InteractiveConsole;
