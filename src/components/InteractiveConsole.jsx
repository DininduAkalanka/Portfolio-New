import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';

function InteractiveConsole() {
  const { profile, skills } = usePortfolio();
  const [activeTab, setActiveTab] = useState('profile.json');
  const [logs, setLogs] = useState([]);

  // Generate simulated activity logs
  useEffect(() => {
    if (activeTab !== 'activity.log') return;
    
    const messages = [
      'Initializing environment... OK',
      'Loading portfolio modules... Success',
      'Checking API configurations... Active',
      'Running security checks... 100% Secure',
      'Compiling responsive layouts... Complete',
      'Coffee reserve status... 89% Available',
      'AI systems integration... Operational',
      'Optimizing page load metrics... LCP: 0.8s',
      'Syncing local storage state... Complete',
      'Git HEAD points to main branch',
      'Listening on port 3000... Ready'
    ];

    const bootTimer = setTimeout(() => {
      setLogs([
        `[${new Date().toLocaleTimeString()}] System boot initialised.`,
        `[${new Date().toLocaleTimeString()}] Fetching profile data for Dinindu...`
      ]);
    }, 0);

    let i = 0;
    const interval = setInterval(() => {
      if (i >= messages.length) {
        clearInterval(interval);
        return;
      }
      setLogs((prev) => [
        ...prev,
        `[${new Date().toLocaleTimeString()}] ${messages[i]}`
      ]);
      i++;
    }, 1500);

    return () => {
      clearInterval(interval);
      clearTimeout(bootTimer);
    };
  }, [activeTab]);

  const profileJson = JSON.stringify({
    name: profile.name || 'Dinindu Akalanka',
    roles: profile.roles || ['Full Stack Developer'],
    location: profile.location || 'Sri Lanka',
    status: 'open_to_work',
    focus: 'Full-Stack Dev & Applied AI'
  }, null, 2);

  // Group skills by category for skills.sh
  const skillsByCategory = skills.reduce((acc, curr) => {
    if (!acc[curr.category]) acc[curr.category] = [];
    acc[curr.category].push(curr.name);
    return acc;
  }, {});

  return (
    <div style={{
      width: '100%',
      background: 'var(--bg-glass)',
      border: '1px solid var(--card-border)',
      borderRadius: 'var(--radius-xl)',
      boxShadow: 'var(--shadow-lg)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      overflow: 'hidden',
      fontFamily: 'var(--font-mono)',
      fontSize: '12px',
      height: '410px',
      display: 'flex',
      flexDirection: 'column',
      position: 'relative'
    }}>
      {/* Title Bar */}
      <div style={{
        background: 'var(--bg-glass-strong)',
        padding: '10px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid var(--card-border)'
      }}>
        {/* Window controls */}
        <div style={{ display: 'flex', gap: '6px' }}>
          <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ff5f56' }} />
          <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ffbd2e' }} />
          <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#27c93f' }} />
        </div>
        <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', fontWeight: 500 }}>
          bash - {(profile.name || 'dinindu').split(' ')[0].toLowerCase()}@dev-machine
        </div>
        <div style={{ width: '42px' }} /> {/* Spacer */}
      </div>

      {/* Code Editor Tabs */}
      <div style={{
        display: 'flex',
        background: 'var(--bg-glass-strong)',
        borderBottom: '1px solid var(--card-border)',
        overflowX: 'auto'
      }}>
        {[
          { id: 'profile.json', name: 'profile.json', color: '#f3b372' },
          { id: 'skills.sh', name: 'skills.sh', color: '#67e8f9' },
          { id: 'activity.log', name: 'activity.log', color: '#fb7185' }
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                background: isActive ? 'var(--bg-glass)' : 'transparent',
                color: isActive ? 'var(--text-primary)' : 'var(--text-tertiary)',
                border: 'none',
                borderRight: '1px solid var(--card-border)',
                padding: '10px 16px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '11px',
                fontWeight: isActive ? 600 : 400,
                outline: 'none',
                whiteSpace: 'nowrap',
                transition: 'all 0.2s ease'
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: tab.color }} />
              {tab.name}
            </button>
          );
        })}
      </div>

      {/* Editor/Console Body */}
      <div
        className="console-body"
        style={{
          flex: 1,
          padding: '18px 20px 36px 20px',
          overflowY: 'auto',
          color: 'var(--text-secondary)',
          lineHeight: '1.7',
          textAlign: 'left'
        }}
      >
        {activeTab === 'profile.json' && (
          <pre style={{ margin: 0, whiteSpace: 'pre-wrap', fontFamily: 'inherit' }}>
            {profileJson.split('\n').map((line, idx) => {
              if (line.includes(':')) {
                const parts = line.split(':');
                const key = parts[0];
                const val = parts.slice(1).join(':');
                return (
                  <div key={idx}>
                    <span style={{ color: 'var(--accent-purple-light)' }}>{key}</span>:
                    <span style={{ color: 'var(--accent-cyan)' }}>{val}</span>
                  </div>
                );
              }
              return <div key={idx} style={{ color: 'var(--text-tertiary)' }}>{line}</div>;
            })}
          </pre>
        )}

        {activeTab === 'skills.sh' && (
          <div>
            <div style={{ color: 'var(--text-tertiary)', marginBottom: '14px' }}>
              $ cat skills.txt
            </div>
            {Object.keys(skillsByCategory).map((cat, idx) => (
              <div key={idx} style={{ marginBottom: '18px' }}>
                <span style={{ color: 'var(--accent-pink-light)', fontWeight: 600, fontSize: '11px' }}>{cat}:</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '6px' }}>
                  {skillsByCategory[cat].map((sk, sIdx) => (
                    <span
                      key={sIdx}
                      style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid var(--card-border)',
                        padding: '3px 8px',
                        borderRadius: '4px',
                        fontSize: '11px',
                        color: 'var(--text-primary)'
                      }}
                    >
                      {sk}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'activity.log' && (
          <div>
            {logs.map((log, idx) => (
              <div key={idx} style={{ marginBottom: '6px', color: log.includes('OK') || log.includes('Success') || log.includes('Operational') ? 'var(--accent-green)' : 'var(--text-secondary)' }}>
                {log}
              </div>
            ))}
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ repeat: Infinity, duration: 1 }}
              style={{ display: 'inline-block', width: '8px', height: '13px', background: 'var(--text-primary)', verticalAlign: 'middle', marginLeft: '4px' }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default InteractiveConsole;
