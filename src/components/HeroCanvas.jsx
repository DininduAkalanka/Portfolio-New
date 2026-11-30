import { useEffect, useRef, useCallback } from 'react';

// ─── Senior Neural Matrix 4.0 Pro Config ─────────────────────────────────────
const CFG = {
  PARTICLE_COUNT: 72,         // Richer neural density
  MOBILE_PARTICLE_COUNT: 36,
  CONNECTION_DIST: 150,       // Extended synapse connection threshold
  MOBILE_CONN_DIST: 100,
  MOUSE_TRIGGER_DIST: 160,    // Soft interactive pointer radius
  BASE_SPEED: 0.24,           // Smooth, organic ambient drift
  PULSE_SPEED: 0.014,         // Speed of signal data packets traveling along synapses
  DOT_MIN_R: 1.1,
  DOT_MAX_R: 2.6,
  ACCENT_TEAL: { r: 20, g: 184, b: 166 }, // Teal #14b8a6
  ACCENT_CYAN: { r: 56, g: 189, b: 248 }, // Cyan #38bdf8
};

function initParticle(W, H, index) {
  const angle = Math.random() * Math.PI * 2;
  const speed = CFG.BASE_SPEED * (0.45 + Math.random() * 0.75);
  const r = CFG.DOT_MIN_R + Math.random() * (CFG.DOT_MAX_R - CFG.DOT_MIN_R);
  
  // 1 in 6 teal AI core, 1 in 9 cyan compute, rest neutral slate
  const nodeType = index % 6 === 0 ? 'teal' : index % 9 === 0 ? 'cyan' : 'neutral';

  return {
    x: Math.random() * W,
    y: Math.random() * H,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    r,
    nodeType,
    opacity: 0.28 + Math.random() * 0.35,
  };
}

function HeroCanvas() {
  const canvasRef = useRef(null);
  const stateRef = useRef({
    particles: [],
    pulses: [],               // Signal packets traveling along synapses
    mouse: { x: -9999, y: -9999, targetX: -9999, targetY: -9999 },
    raf: null,
    dark: false,
    dpr: 1,
  });

  // Draws a single frame. Scheduling is owned by the effect below so the loop
  // can pause when the hero is off-screen or the tab is hidden.
  const renderFrame = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width / stateRef.current.dpr;
    const H = canvas.height / stateRef.current.dpr;
    const { particles, mouse, dark, dpr } = stateRef.current;

    // Smooth lerp mouse coordinates
    mouse.x += (mouse.targetX - mouse.x) * 0.08;
    mouse.y += (mouse.targetY - mouse.y) * 0.08;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, W, H);

    const tealRgb = CFG.ACCENT_TEAL;
    const cyanRgb = CFG.ACCENT_CYAN;
    const tealColor = `rgba(${tealRgb.r},${tealRgb.g},${tealRgb.b},`;
    const cyanColor = `rgba(${cyanRgb.r},${cyanRgb.g},${cyanRgb.b},`;

    const isMobile = W < 600;
    const maxDist = isMobile ? CFG.MOBILE_CONN_DIST : CFG.CONNECTION_DIST;

    // ── 1. Update Positions & Boundary Wrap ─────────────────────────────────
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      // Gentle mouse deflection
      if (dist < CFG.MOUSE_TRIGGER_DIST && dist > 0) {
        const force = (CFG.MOUSE_TRIGGER_DIST - dist) / CFG.MOUSE_TRIGGER_DIST;
        p.vx += (dx / dist) * force * 0.02;
        p.vy += (dy / dist) * force * 0.02;
      }

      p.vx *= 0.985;
      p.vy *= 0.985;

      const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
      const maxSpeed = CFG.BASE_SPEED * 2.5;
      if (speed > maxSpeed) {
        p.vx = (p.vx / speed) * maxSpeed;
        p.vy = (p.vy / speed) * maxSpeed;
      }

      p.x += p.vx;
      p.y += p.vy;

      const margin = 20;
      if (p.x < -margin) p.x = W + margin;
      if (p.x > W + margin) p.x = -margin;
      if (p.y < -margin) p.y = H + margin;
      if (p.y > H + margin) p.y = -margin;
    }

    // ── 2. Draw Subtle Hairline Synapse Connections & Pulse Triggering ──────
    const activeConnections = [];

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const a = particles[i];
        const b = particles[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > maxDist) continue;

        activeConnections.push({ a, b, dist });

        // Hairline subtle line alpha (0.03 to 0.10)
        const lineAlpha = (1 - dist / maxDist) * (dark ? 0.11 : 0.07);

        if (a.nodeType === 'teal' || b.nodeType === 'teal') {
          ctx.strokeStyle = `${tealColor}${(lineAlpha * 1.6).toFixed(3)})`;
          ctx.lineWidth = 0.5;
        } else if (a.nodeType === 'cyan' || b.nodeType === 'cyan') {
          ctx.strokeStyle = `${cyanColor}${(lineAlpha * 1.5).toFixed(3)})`;
          ctx.lineWidth = 0.45;
        } else {
          ctx.strokeStyle = dark
            ? `rgba(148,163,184,${lineAlpha.toFixed(3)})`
            : `rgba(100,116,139,${lineAlpha.toFixed(3)})`;
          ctx.lineWidth = 0.4;
        }

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }

    // ── 3. Spawn & Render Firing Synapse Signal Packets ─────────────────────
    if (activeConnections.length > 0 && Math.random() < 0.08 && stateRef.current.pulses.length < 14) {
      const conn = activeConnections[Math.floor(Math.random() * activeConnections.length)];
      stateRef.current.pulses.push({
        p1: conn.a,
        p2: conn.b,
        t: 0,
        speed: CFG.PULSE_SPEED * (0.8 + Math.random() * 0.6),
      });
    }

    for (let i = stateRef.current.pulses.length - 1; i >= 0; i--) {
      const pulse = stateRef.current.pulses[i];
      pulse.t += pulse.speed;

      if (pulse.t >= 1) {
        stateRef.current.pulses.splice(i, 1);
        continue;
      }

      const px = pulse.p1.x + (pulse.p2.x - pulse.p1.x) * pulse.t;
      const py = pulse.p1.y + (pulse.p2.y - pulse.p1.y) * pulse.t;
      const pulseAlpha = Math.sin(pulse.t * Math.PI) * (dark ? 0.7 : 0.5);

      ctx.fillStyle = `${tealColor}${pulseAlpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(px, py, 1.4, 0, Math.PI * 2);
      ctx.fill();
    }

    // ── 4. Soft Pointer Ambient Radial Aura ──────────────────────────────────
    if (mouse.x > 0 && mouse.y > 0) {
      const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 90);
      grad.addColorStop(0, `${tealColor}${dark ? 0.09 : 0.05})`);
      grad.addColorStop(1, `${tealColor}0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, 90, 0, Math.PI * 2);
      ctx.fill();

      // Hairline connections from cursor to nearest nodes
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < CFG.MOUSE_TRIGGER_DIST) {
          const mAlpha = (1 - dist / CFG.MOUSE_TRIGGER_DIST) * (dark ? 0.16 : 0.09);
          ctx.strokeStyle = `${tealColor}${mAlpha.toFixed(3)})`;
          ctx.lineWidth = 0.55;
          ctx.beginPath();
          ctx.moveTo(mouse.x, mouse.y);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        }
      }
    }

    // ── 5. Render Soft Neural Dots ──────────────────────────────────────────
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const mDist = Math.sqrt(dx * dx + dy * dy);
      const isMouseNear = mDist < CFG.MOUSE_TRIGGER_DIST;

      const glow = isMouseNear ? 1.25 : 1.0;

      if (p.nodeType === 'teal') {
        const glowAlpha = (p.opacity * glow * (dark ? 0.22 : 0.12)).toFixed(3);
        const glowR = p.r * glow * 2.8;
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowR);
        grad.addColorStop(0, `${tealColor}${glowAlpha})`);
        grad.addColorStop(1, `${tealColor}0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, glowR, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `${tealColor}${(p.opacity * glow * 0.9).toFixed(3)})`;
      } else if (p.nodeType === 'cyan') {
        ctx.fillStyle = `${cyanColor}${(p.opacity * glow * 0.85).toFixed(3)})`;
      } else {
        ctx.fillStyle = dark
          ? `rgba(203,213,225,${(p.opacity * glow * 0.5).toFixed(3)})`
          : `rgba(30,41,59,${(p.opacity * glow * 0.35).toFixed(3)})`;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * (isMouseNear ? 1.2 : 1.0), 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const state = stateRef.current;
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      stateRef.current.dpr = dpr;

      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;

      const W = rect.width;
      const H = rect.height;
      const responsiveCount = W < 600 ? CFG.MOBILE_PARTICLE_COUNT : CFG.PARTICLE_COUNT;

      if (stateRef.current.particles.length !== responsiveCount) {
        stateRef.current.particles = Array.from({ length: responsiveCount }, (_, i) =>
          initParticle(W, H, i)
        );
      }
    };

    resize();
    if (reduceMotion) renderFrame();

    const ro = new ResizeObserver(() => {
      resize();
      if (reduceMotion) renderFrame();
    });
    ro.observe(canvas.parentElement);

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      stateRef.current.mouse.targetX = e.clientX - rect.left;
      stateRef.current.mouse.targetY = e.clientY - rect.top;
    };

    const onLeave = () => {
      stateRef.current.mouse.targetX = -9999;
      stateRef.current.mouse.targetY = -9999;
    };

    const onTouch = (e) => {
      if (!e.touches[0]) return;
      const rect = canvas.getBoundingClientRect();
      stateRef.current.mouse.targetX = e.touches[0].clientX - rect.left;
      stateRef.current.mouse.targetY = e.touches[0].clientY - rect.top;
    };

    const syncTheme = () => {
      stateRef.current.dark = document.documentElement.getAttribute('data-theme') === 'dark';
    };
    syncTheme();
    const mo = new MutationObserver(syncTheme);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseleave', onLeave);
    window.addEventListener('touchmove', onTouch, { passive: true });

    // ── Animation loop: only runs while visible and motion is allowed ──
    let inView = true;
    const loop = () => {
      renderFrame();
      state.raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (reduceMotion || state.raf || !inView || document.hidden) return;
      state.raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      if (state.raf) cancelAnimationFrame(state.raf);
      state.raf = null;
    };
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) start(); else stop();
    });
    io.observe(canvas);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener('visibilitychange', onVisibility);
    start();

    return () => {
      stop();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('touchmove', onTouch);
    };
  }, [renderFrame]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
      aria-hidden="true"
    />
  );
}

export default HeroCanvas;
