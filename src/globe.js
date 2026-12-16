// 2D-canvas dotted globe: zero WebGL, ~2KB. Orthographic projection of lat/lon dots.
export function createGlobe(canvas, pins, onPick) {
  const ctx = canvas.getContext('2d');
  const R = canvas.width / 2 - 24, C = canvas.width / 2, rad = Math.PI / 180;
  // pseudo-continents via smooth noise
  const n = (x, y, z) => Math.sin(x * 2.1 + Math.sin(y * 1.7)) + Math.sin(y * 2.9 + z * 1.3) + Math.sin(z * 2.3 + x * 1.1) * .8;
  const dots = [];
  for (let lat = -80; lat <= 80; lat += 4.2) {
    const step = 4.2 / Math.max(.2, Math.cos(lat * rad));
    for (let lon = -180; lon < 180; lon += step) {
      const x = Math.cos(lat * rad) * Math.cos(lon * rad), y = Math.sin(lat * rad), z = Math.cos(lat * rad) * Math.sin(lon * rad);
      if (n(x * 1.6, y * 1.6, z * 1.6) > .55) dots.push([x, y, z]);
    }
  }
  const pt = (lat, lon) => [Math.cos(lat * rad) * Math.cos(lon * rad), Math.sin(lat * rad), Math.cos(lat * rad) * Math.sin(lon * rad)];
  const P = pins.map((p) => ({ ...p, v: pt(p.lat, p.lon) }));
  let rot = 0.3, tilt = 0.35, vel = 0.0035, drag = false, lx = 0, ly = 0, run = false, raf = 0, sel = null, moved = 0;
  const proj = ([x, y, z]) => {
    const cx = x * Math.cos(rot) - z * Math.sin(rot), cz = x * Math.sin(rot) + z * Math.cos(rot);
    const cy = y * Math.cos(tilt) - cz * Math.sin(tilt), cz2 = y * Math.sin(tilt) + cz * Math.cos(tilt);
    return [C + cx * R, C - cy * R, cz2];
  };
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.width);
    const g = ctx.createRadialGradient(C - R * .3, C - R * .3, R * .1, C, C, R);
    g.addColorStop(0, '#1d4a50'); g.addColorStop(1, '#0a2226');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(C, C, R, 0, 7); ctx.fill();
    ctx.fillStyle = '#d7c49a';
    for (const d of dots) { const [x, y, z] = proj(d); if (z < 0) continue; ctx.globalAlpha = .25 + z * .6; ctx.fillRect(x - 1.4, y - 1.4, 2.8, 2.8); }
    ctx.globalAlpha = 1;
    for (const p of P) {
      const [x, y, z] = proj(p.v); p.sx = x; p.sy = y; p.vis = z > 0.05; if (!p.vis) continue;
      const on = sel === p.id;
      ctx.fillStyle = on ? '#fff' : '#e8946a'; ctx.beginPath(); ctx.arc(x, y, on ? 7 : 5, 0, 7); ctx.fill();
      ctx.strokeStyle = on ? '#ffffffaa' : '#e8946a88'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, (on ? 13 : 10) + (Math.sin(performance.now() / 400) + 1) * 2, 0, 7); ctx.stroke();
    }
  }
  function frame() { if (!run) return; if (!drag) { rot += vel; } draw(); raf = requestAnimationFrame(frame); }
  const pos = (e) => { const r = canvas.getBoundingClientRect(), s = canvas.width / r.width; return [(e.clientX - r.left) * s, (e.clientY - r.top) * s]; };
  canvas.style.touchAction = 'pan-y'; canvas.style.cursor = 'grab';
  canvas.addEventListener('pointerdown', (e) => { drag = true; moved = 0; [lx, ly] = [e.clientX, e.clientY]; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', (e) => { if (!drag) return; const dx = e.clientX - lx; moved += Math.abs(dx); rot += dx * .006; lx = e.clientX; });
  canvas.addEventListener('pointerup', (e) => {
    drag = false; if (moved > 5) return;
    const [x, y] = pos(e); const hit = P.find((p) => p.vis && Math.hypot(p.sx - x, p.sy - y) < 22); if (hit) onPick(hit.id);
  });
  return { start() { if (!run) { run = true; frame(); } }, stop() { run = false; cancelAnimationFrame(raf); },
    select(id) { sel = id; const p = P.find((q) => q.id === id); if (p) { rot = Math.PI / 2 - Math.atan2(p.v[2], p.v[0]); tilt = p.lat * rad * .6; } draw(); } };
}
