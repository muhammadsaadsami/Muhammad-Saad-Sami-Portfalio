import React, { useEffect, useRef } from 'react';

const CARDS = '.skill-card,.project-card,.service-card,.info-panel,.timeline-card,.contact-item,.contact-form';
const COLORS = ['56,182,255', '146,116,255', '255,120,200'];

export default function Effects() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current, ctx = canvas.getContext('2d');
    const mouse = { x: -999, y: -999 };
    let w, h, dots = [], sparks = [], rings = [], frame;

    function resize() {
      w = window.innerWidth; h = window.innerHeight;
      const r = window.devicePixelRatio || 1;
      canvas.width = w * r; canvas.height = h * r;
      ctx.setTransform(r, 0, 0, r, 0, 0);
      dots = Array.from({ length: Math.min(130, Math.floor(w * h / 11000)) }, (_, i) => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - .5) * .5, vy: (Math.random() - .5) * .5,
        r: Math.random() * 1.8 + .8, ox: (Math.random() - .5) * 110, oy: (Math.random() - .5) * 110, k: .025 + Math.random() * .05, c: COLORS[i % 3]
      }));
    }
    function move(e) {
      mouse.x = e.clientX; mouse.y = e.clientY;
      const card = e.target.closest?.(CARDS);
      if (card) {
        const b = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - b.left}px`);
        card.style.setProperty('--my', `${e.clientY - b.top}px`);
      }
    }
    function click(e) {
      rings.push({ x: e.clientX, y: e.clientY, t: 1 });
      for (let i = 0; i < 18; i++) {
        const a = i / 18 * Math.PI * 2, s = 2 + Math.random() * 3;
        sparks.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * s, vy: Math.sin(a) * s, t: 1, c: COLORS[i % 3] });
      }
    }
    function leave() { mouse.x = mouse.y = -999; }
    function circle(x, y, r, color) {
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = color; ctx.fill();
    }
    function glow(x, y, r, c, a) {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(${c},${a})`); g.addColorStop(1, `rgba(${c},0)`);
      circle(x, y, r, g);
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      const day = !!document.querySelector('.app.light');
      canvas.style.filter = day ? 'brightness(.6) saturate(1.6)' : 'none';
      glow(mouse.x, mouse.y, 190, COLORS[0], .16);
      glow(mouse.x, mouse.y, 40, COLORS[1], .3);
      for (const d of dots) {
        {
          if (mouse.x > -999) { d.x += (mouse.x + d.ox - d.x) * d.k; d.y += (mouse.y + d.oy - d.y) * d.k; }
          else { d.x = (d.x + d.vx + w) % w; d.y = (d.y + d.vy + h) % h; }
        }
        glow(d.x, d.y, d.r * 5, d.c, .22);
        circle(d.x, d.y, d.r, `rgba(${d.c},.8)`);
        const dist = Math.hypot(d.x - mouse.x, d.y - mouse.y);
        if (dist < 150) {
          ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${d.c},${(1 - dist / 150) * .6})`; ctx.stroke();
        }
      }
      for (const k of rings) {
        glow(k.x, k.y, 130, COLORS[0], k.t * .45);
        ctx.beginPath(); ctx.arc(k.x, k.y, (1 - k.t) * 110, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${COLORS[0]},${k.t})`; ctx.lineWidth = 2; ctx.stroke(); ctx.lineWidth = 1;
        k.t -= .03;
      }
      for (const s of sparks) {
        s.x += s.vx; s.y += s.vy; s.t -= .025;
        if (s.t > 0) circle(s.x, s.y, 3 * s.t, `rgba(${s.c},${s.t})`);
      }
      rings = rings.filter(k => k.t > 0); sparks = sparks.filter(s => s.t > 0);
      frame = requestAnimationFrame(draw);
    }

    resize(); draw();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerdown', click);
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', click);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 40 }} />;
}
