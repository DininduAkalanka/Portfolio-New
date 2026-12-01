import { useEffect, useRef } from 'react';

/*
 * Hero "neural network" background.
 *
 * Nodes drift slowly in 3 depth layers and link to nearby nodes. Neurons fire:
 * a glowing signal travels along each outgoing link, and when it arrives the
 * next neuron lights up and may fire onward (activation cascade), with a short
 * refractory period so chains die out naturally. The cursor excites nearby
 * neurons. The network fades out behind the headline (left side on desktop)
 * so text stays readable.
 *
 * Engineering notes
 * - time-based motion (px/second), identical on 60/120/144 Hz screens
 * - glows are pre-rendered sprites (no per-frame gradient allocation)
 * - node count scales with area; O(n²) link pass stays < ~6k pairs
 * - the effect pauses when off-screen / tab hidden; reduced motion = one still frame
 */

const CFG = {
  DENSITY: 1 / 11000, // nodes per px² of hero area
  MIN_NODES: 26,
  MAX_NODES: 115,
  LINK_DIST: 180, // px (desktop)
  MOBILE_LINK_DIST: 120,
  DRIFT: 9, // base drift speed, px/s (scaled by depth)
  MOUSE_RADIUS: 200,
  // Cursor interaction — cells travel with the cursor ("seek / arrive" steering):
  CAPTURE_RADIUS: 125, // a moving cursor picks up cells within this distance…
  MIN_CAPTURE_SPEED: 40, // …only while it is actually moving (px/s)
  MAX_FOLLOWERS: 10, // how many cells can travel with the cursor at once
  FOLLOW_MIN_R: 42, // followers keep a loose ring around the cursor:
  FOLLOW_MAX_R: 135, //   not on top of it, not too far behind
  FOLLOW_K: 9, // follow spring stiffness (lower = more lag, smoother trail)
  FOLLOW_DAMP: 0.9, // fraction of critical damping (slightly organic, no wobble)
  WAKE_RADIUS: 150, // cells the cursor passes are nudged along its path…
  WAKE: 0.3, // …by this fraction of the cursor's velocity, then ease back
  SPRING_K: 36, // spring stiffness pulling a free cell back to its home position
  PARALLAX_PX: 22, // max depth-parallax shift of the nearest layer, opposite the cursor
  PARALLAX_EASE: 3.5, // how quickly the parallax follows the pointer (per second)
  HOVER_FIRE_RATE: 0.8, // firings/s for neurons right next to the cursor
  PULSE_SPEED: 230, // signal speed along a link, px/s
  MAX_PULSES: 40,
  SPONTANEOUS_MS: 520, // mean gap between spontaneous firings
  REFRACTORY_MS: 1100, // a neuron can't re-fire immediately
  ENERGY_DECAY: 1.5, // activation fade, per second
  CASCADE_P: 0.62, // chance an arriving signal makes the target fire
  BRANCH_P: 0.5, // chance a firing neuron sends a signal down each link
};

const PALETTE = {
  dark: {
    node: [203, 213, 225],
    link: [148, 163, 184],
    signal: [45, 212, 191], // teal-400
    signal2: [56, 189, 248], // sky-400
    linkAlpha: 0.34,
    nodeAlpha: 0.8,
    glow: 'lighter',
  },
  light: {
    node: [51, 65, 85],
    link: [100, 116, 139],
    signal: [13, 148, 136], // teal-600
    signal2: [2, 132, 199], // sky-600
    linkAlpha: 0.16,
    nodeAlpha: 0.55,
    glow: 'source-over',
  },
};

const rgba = ([r, g, b], a) => `rgba(${r},${g},${b},${a})`;
const smoothstep = (e0, e1, x) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

/** Radial glow sprite, rendered once per colour and reused with drawImage. */
function makeGlowSprite([r, g, b]) {
  const size = 64;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g2 = c.getContext('2d');
  const grad = g2.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, `rgba(${r},${g},${b},1)`);
  grad.addColorStop(0.25, `rgba(${r},${g},${b},0.45)`);
  grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
  g2.fillStyle = grad;
  g2.fillRect(0, 0, size, size);
  return c;
}

function createNode(W, H) {
  const z = 0.35 + Math.random() * 0.65; // depth: 0.35 (far) .. 1 (near)
  const angle = Math.random() * Math.PI * 2;
  const speed = CFG.DRIFT * (0.45 + z * 0.75);
  const homeX = Math.random() * W;
  const homeY = Math.random() * H;
  return {
    homeX, // drifting rest position
    homeY,
    x: homeX, // rendered position = home + spring offset + depth parallax
    y: homeY,
    bvx: Math.cos(angle) * speed, // base drift velocity
    bvy: Math.sin(angle) * speed,
    ox: 0, // spring offset (cursor wake), returns to 0
    oy: 0,
    ovx: 0,
    ovy: 0,
    follow: false, // true while the cell travels with the cursor
    fvx: 0, // follower velocity
    fvy: 0,
    offX: 0, // follower's preferred position relative to the cursor
    offY: 0,
    vis: 1, // visibility (focus mask), computed per frame
    z,
    r: 0.9 + z * 1.6,
    energy: 0,
    lastFire: -Infinity,
    links: [],
  };
}

function HeroCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined; // e.g. jsdom in tests
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const state = {
      W: 0,
      H: 0,
      dpr: 1,
      nodes: [],
      pulses: [],
      mouse: { x: -1e4, y: -1e4, tx: -1e4, ty: -1e4, active: false },
      // normalised pointer position (-1..1 from the hero centre), eased for parallax
      parallax: { x: 0, y: 0, tx: 0, ty: 0 },
      lastT: 0,
      nextSpontaneous: 0,
      raf: null,
      theme: 'dark',
      sprites: {},
    };

    const palette = () => PALETTE[state.theme];
    const sprite = (key, color) => {
      const id = `${state.theme}:${key}`;
      if (!state.sprites[id]) state.sprites[id] = makeGlowSprite(color);
      return state.sprites[id];
    };

    // How visible the network is at (x, y): faded behind the headline on desktop
    const focus = (x, y) => {
      if (state.W < 900) return 0.6; // stacked mobile layout: uniform, subtle
      const fx = smoothstep(state.W * 0.18, state.W * 0.72, x);
      const fy = 1 - 0.35 * smoothstep(state.H * 0.75, state.H, y);
      return (0.18 + 0.82 * fx) * fy;
    };

    const syncTheme = () => {
      state.theme = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    };

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const prevW = state.W || rect.width;
      const prevH = state.H || rect.height;
      state.dpr = dpr;
      state.W = rect.width;
      state.H = rect.height;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);

      const target = Math.round(Math.min(CFG.MAX_NODES, Math.max(CFG.MIN_NODES, state.W * state.H * CFG.DENSITY)));
      // keep existing nodes (scaled to the new size) so resizing doesn't "pop"
      state.nodes.forEach((n) => {
        n.homeX *= state.W / prevW;
        n.homeY *= state.H / prevH;
        n.x *= state.W / prevW;
        n.y *= state.H / prevH;
      });
      while (state.nodes.length < target) state.nodes.push(createNode(state.W, state.H));
      if (state.nodes.length > target) state.nodes.length = target;
      state.pulses = [];
    };

    const fire = (node, now) => {
      node.energy = 1;
      node.lastFire = now;
      for (const other of node.links) {
        if (state.pulses.length >= CFG.MAX_PULSES) break;
        if (Math.random() < CFG.BRANCH_P) {
          state.pulses.push({ from: node, to: other, t: 0, hue: Math.random() < 0.25 ? 'signal2' : 'signal' });
        }
      }
    };

    const render = (now) => {
      const { W, H, nodes, mouse } = state;
      const pal = palette();
      const dt = state.lastT ? Math.min(0.05, (now - state.lastT) / 1000) : 1 / 60;
      state.lastT = now;
      const linkDist = W < 600 ? CFG.MOBILE_LINK_DIST : CFG.LINK_DIST;

      // ── update ──────────────────────────────────────────────────────────
      // eased pointer + its velocity (drives capture and the wake), eased parallax
      const prevMX = mouse.x;
      const prevMY = mouse.y;
      const ease = 1 - Math.exp(-14 * dt);
      mouse.x += (mouse.tx - mouse.x) * ease;
      mouse.y += (mouse.ty - mouse.y) * ease;
      const mvx = mouse.active ? (mouse.x - prevMX) / dt : 0;
      const mvy = mouse.active ? (mouse.y - prevMY) / dt : 0;
      const mSpeed = Math.hypot(mvx, mvy);
      const par = state.parallax;
      const parEase = 1 - Math.exp(-CFG.PARALLAX_EASE * dt);
      par.x += (par.tx - par.x) * parEase;
      par.y += (par.ty - par.y) * parEase;

      // free cells: critically damped spring back to home (no overshoot or wobble)
      const k = CFG.SPRING_K;
      const c = 2 * Math.sqrt(k);
      let followers = 0;
      for (const n of nodes) if (n.follow) followers++;

      // Hand a follower back to the free drift: it starts exactly where it is (no snap)
      // and eases outward along its own direction from the cursor, so the cluster
      // disperses into the network instead of leaving a clump behind.
      const release = (n) => {
        n.follow = false;
        const spreadX = n.offX * 1.1;
        const spreadY = n.offY * 1.1;
        n.homeX = n.x + spreadX + par.x * CFG.PARALLAX_PX * n.z;
        n.homeY = n.y + spreadY + par.y * CFG.PARALLAX_PX * n.z;
        n.ox = -spreadX; // rendered position unchanged at the moment of release…
        n.oy = -spreadY; // …the home spring then carries it outward smoothly
        n.ovx = n.fvx * 0.4;
        n.ovy = n.fvy * 0.4;
      };

      for (const n of nodes) {
        if (n.follow) {
          if (!mouse.active) {
            release(n);
          } else {
            // ARRIVE: steer towards a spot on a loose ring around the cursor
            const len = Math.hypot(n.offX, n.offY) || 1;
            const ring = Math.min(CFG.FOLLOW_MAX_R, Math.max(CFG.FOLLOW_MIN_R, len));
            n.offX = (n.offX / len) * ring;
            n.offY = (n.offY / len) * ring;
            const fk = CFG.FOLLOW_K * (0.7 + 0.6 * n.z); // nearer layers respond a bit faster
            const fc = 2 * Math.sqrt(fk) * CFG.FOLLOW_DAMP;
            n.fvx += (fk * (mouse.x + n.offX - n.x) - fc * n.fvx) * dt;
            n.fvy += (fk * (mouse.y + n.offY - n.y) - fc * n.fvy) * dt;
            n.x += n.fvx * dt;
            n.y += n.fvy * dt;
            n.energy = Math.max(n.energy, 0.35);
          }
        }

        if (!n.follow) {
          // 1) slow drift of the home position, wrapping at the edges
          n.homeX += n.bvx * dt;
          n.homeY += n.bvy * dt;
          const m = 70; // > max parallax + wake, so wrapping never pops on screen
          if (n.homeX < -m) n.homeX += W + 2 * m;
          else if (n.homeX > W + m) n.homeX -= W + 2 * m;
          if (n.homeY < -m) n.homeY += H + 2 * m;
          else if (n.homeY > H + m) n.homeY -= H + 2 * m;

          // 2) depth parallax: nearer layers shift further, opposite the pointer
          const baseX = n.homeX - par.x * CFG.PARALLAX_PX * n.z;
          const baseY = n.homeY - par.y * CFG.PARALLAX_PX * n.z;

          if (mouse.active) {
            const dx = mouse.x - baseX;
            const dy = mouse.y - baseY;
            const d = Math.hypot(dx, dy);
            // 3) WAKE: cells the cursor sweeps past are nudged along its path
            if (d < CFG.WAKE_RADIUS && mSpeed > 5) {
              const f = (1 - d / CFG.WAKE_RADIUS) ** 2 * CFG.WAKE * n.z;
              const blend = Math.min(1, 8 * dt);
              n.ovx += (mvx * f - n.ovx) * blend;
              n.ovy += (mvy * f - n.ovy) * blend;
            }
            // 4) CAPTURE: a moving cursor picks up nearby cells, which then travel with it
            if (d < CFG.CAPTURE_RADIUS && mSpeed > CFG.MIN_CAPTURE_SPEED && followers < CFG.MAX_FOLLOWERS) {
              n.follow = true;
              followers++;
              n.x = baseX + n.ox;
              n.y = baseY + n.oy;
              n.fvx = n.ovx;
              n.fvy = n.ovy;
              n.offX = n.x - mouse.x;
              n.offY = n.y - mouse.y;
            }
            // neurons right next to the cursor get excited and occasionally fire
            if (d < CFG.MOUSE_RADIUS * 0.4) {
              n.energy = Math.max(n.energy, 0.5 * (1 - d / (CFG.MOUSE_RADIUS * 0.4)));
              if (now - n.lastFire > CFG.REFRACTORY_MS * 1.6 && Math.random() < CFG.HOVER_FIRE_RATE * dt) fire(n, now);
            }
          }

          if (!n.follow) {
            n.ovx += (k * -n.ox - c * n.ovx) * dt;
            n.ovy += (k * -n.oy - c * n.ovy) * dt;
            n.ox += n.ovx * dt;
            n.oy += n.ovy * dt;
            n.x = baseX + n.ox;
            n.y = baseY + n.oy;
          }
        }

        // followers stay clearly visible even over the faded headline area
        const f = focus(n.x, n.y);
        n.vis = n.follow ? Math.max(f, 0.7) : f;
        n.energy = Math.max(0, n.energy - CFG.ENERGY_DECAY * dt);
        n.links.length = 0;
      }

      // spontaneous firing, biased towards the visible (focused) area
      if (now >= state.nextSpontaneous && nodes.length) {
        for (let tries = 0; tries < 4; tries++) {
          const n = nodes[(Math.random() * nodes.length) | 0];
          if (Math.random() < focus(n.x, n.y) && now - n.lastFire > CFG.REFRACTORY_MS) {
            fire(n, now);
            break;
          }
        }
        state.nextSpontaneous = now + CFG.SPONTANEOUS_MS * (0.5 + Math.random());
      }

      // ── draw ────────────────────────────────────────────────────────────
      ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.lineCap = 'round';

      // links (+ adjacency for signal routing)
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          if (Math.abs(dx) > linkDist || Math.abs(dy) > linkDist) continue;
          const d = Math.hypot(dx, dy);
          if (d > linkDist) continue;
          a.links.push(b);
          b.links.push(a);

          const proximity = (1 - d / linkDist) ** 1.35;
          const depth = (a.z + b.z) / 2;
          const vis = Math.min(a.vis, b.vis);
          const alpha = proximity * depth * vis * pal.linkAlpha;
          if (alpha < 0.004) continue;
          const charge = Math.max(a.energy, b.energy);
          ctx.strokeStyle = charge > 0.05
            ? rgba(pal.signal, Math.min(0.9, alpha + charge * proximity * vis * 0.45))
            : rgba(pal.link, alpha);
          ctx.lineWidth = 0.5 + depth * 0.6 + charge * 0.6;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // cursor links: the pointer reads as an input neuron
      if (mouse.active) {
        for (const n of nodes) {
          const d = Math.hypot(n.x - mouse.x, n.y - mouse.y);
          if (d > CFG.MOUSE_RADIUS) continue;
          ctx.strokeStyle = rgba(pal.signal, (1 - d / CFG.MOUSE_RADIUS) * 0.28 * n.z * Math.max(0.35, n.vis));
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(mouse.x, mouse.y);
          ctx.lineTo(n.x, n.y);
          ctx.stroke();
        }
      }

      // signals travelling along links, with a short fading trail
      ctx.globalCompositeOperation = pal.glow;
      for (let i = state.pulses.length - 1; i >= 0; i--) {
        const p = state.pulses[i];
        const len = Math.hypot(p.to.x - p.from.x, p.to.y - p.from.y);
        if (len > linkDist * 1.15 || len < 1) { state.pulses.splice(i, 1); continue; }
        p.t += (CFG.PULSE_SPEED * dt) / len;
        if (p.t >= 1) {
          // arrival: excite the target, which may fire onward (cascade)
          p.to.energy = Math.max(p.to.energy, 0.85);
          if (now - p.to.lastFire > CFG.REFRACTORY_MS && Math.random() < CFG.CASCADE_P) fire(p.to, now);
          state.pulses.splice(i, 1);
          continue;
        }
        const color = pal[p.hue];
        const vis = Math.max(p.from.vis, p.to.vis);
        const hx = p.from.x + (p.to.x - p.from.x) * p.t;
        const hy = p.from.y + (p.to.y - p.from.y) * p.t;
        const tail = Math.max(0, p.t - 0.28);
        const tx = p.from.x + (p.to.x - p.from.x) * tail;
        const ty = p.from.y + (p.to.y - p.from.y) * tail;
        const grad = ctx.createLinearGradient(tx, ty, hx, hy);
        grad.addColorStop(0, rgba(color, 0));
        grad.addColorStop(1, rgba(color, 0.85 * vis));
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(hx, hy);
        ctx.stroke();
        const s = 14;
        ctx.globalAlpha = 0.9 * vis;
        ctx.drawImage(sprite(p.hue, color), hx - s / 2, hy - s / 2, s, s);
        ctx.globalAlpha = 1;
      }

      // neurons: soft glow when active, crisp core always
      for (const n of nodes) {
        const vis = n.vis;
        if (n.energy > 0.02) {
          const s = n.r * 12 * (0.6 + n.energy * 0.8);
          ctx.globalAlpha = n.energy * vis * 0.85;
          ctx.drawImage(sprite('signal', pal.signal), n.x - s / 2, n.y - s / 2, s, s);
          ctx.globalAlpha = 1;
        }
      }
      ctx.globalCompositeOperation = 'source-over';
      for (const n of nodes) {
        const vis = n.vis;
        const base = (0.25 + 0.75 * n.z) * pal.nodeAlpha * vis;
        ctx.fillStyle = n.energy > 0.05
          ? rgba(pal.signal, Math.min(1, base + n.energy * 0.6 * vis))
          : rgba(pal.node, base);
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * (1 + n.energy * 0.6), 0, Math.PI * 2);
        ctx.fill();
      }
    };

    // ── lifecycle ───────────────────────────────────────────────────────────
    syncTheme();
    resize();
    if (reduceMotion) render(performance.now());

    const ro = new ResizeObserver(() => {
      resize();
      if (reduceMotion) render(performance.now());
    });
    ro.observe(canvas.parentElement);

    const mo = new MutationObserver(() => {
      syncTheme();
      if (reduceMotion) render(performance.now());
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    const clamp1 = (v) => Math.max(-1, Math.min(1, v));
    const setPointer = (clientX, clientY, withParallax) => {
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;
      state.mouse.tx = x;
      state.mouse.ty = y;
      if (inside && !state.mouse.active) { state.mouse.x = x; state.mouse.y = y; }
      state.mouse.active = inside;
      if (withParallax) {
        state.parallax.tx = inside ? clamp1((x / rect.width - 0.5) * 2) : 0;
        state.parallax.ty = inside ? clamp1((y / rect.height - 0.5) * 2) : 0;
      }
    };
    // Parallax follows a mouse/pen only; on touch screens the network stays put while scrolling
    const onMove = (e) => setPointer(e.clientX, e.clientY, e.pointerType !== 'touch');
    const onTouch = (e) => { if (e.touches[0]) setPointer(e.touches[0].clientX, e.touches[0].clientY, false); };
    const onLeave = () => {
      state.mouse.active = false;
      state.parallax.tx = 0; // ease back to centre
      state.parallax.ty = 0;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('touchmove', onTouch, { passive: true });
    window.addEventListener('touchend', onLeave, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    // animation loop: only while visible and motion is allowed, and only once the
    // page has loaded and the browser is idle (keeps the first render fast on phones)
    let inView = true;
    let ready = false;
    const loop = (t) => {
      render(t);
      state.raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!ready || reduceMotion || state.raf || !inView || document.hidden) return;
      state.lastT = 0; // avoid a large dt jump after a pause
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
    let idleId = null;
    let idleTimer = null;
    const begin = () => { ready = true; start(); };
    const scheduleStart = () => {
      if ('requestIdleCallback' in window) idleId = window.requestIdleCallback(begin, { timeout: 1500 });
      else idleTimer = setTimeout(begin, 300);
    };
    if (document.readyState === 'complete') scheduleStart();
    else window.addEventListener('load', scheduleStart, { once: true });

    return () => {
      stop();
      window.removeEventListener('load', scheduleStart);
      if (idleId !== null) window.cancelIdleCallback?.(idleId);
      clearTimeout(idleTimer);
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('touchmove', onTouch);
      window.removeEventListener('touchend', onLeave);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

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
