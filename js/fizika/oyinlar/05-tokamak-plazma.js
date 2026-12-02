window.CURRENT_TOPIC = {
  headerTitle: "🧲 Tokamak Plazma — Lorens Kuchi va Magnit Tuzoq",
  content: String.raw`
<style>
  .tok-wrap { max-width: 1080px; margin: 0 auto; user-select: none; }
  .tok-grid { display: grid; grid-template-columns: 2.3fr 1fr; gap: 12px; align-items: stretch; }
  .tok-stage { border-radius: 14px; overflow: hidden; border: 1px solid rgba(56,189,248,0.38); background: #040711; box-shadow: 0 10px 28px rgba(0,0,0,0.45); }
  .tok-cnv { display: block; width: 100%; height: 100%; touch-action: none; cursor: crosshair; }
  .tok-side { display: flex; flex-direction: column; justify-content: space-between; gap: 8px; padding: 12px; border-radius: 14px; background: #0f172a; border: 1px solid rgba(148,163,184,0.25); color: #e2e8f0; font-size: 0.85em; }
  .tok-box { padding: 8px 10px; border-radius: 10px; background: rgba(30,41,59,0.75); border: 1px solid rgba(148,163,184,0.18); }
  .tok-row { display: flex; gap: 6px; align-items: center; }
  .tok-btn { flex: 1; padding: 7px 8px; border-radius: 8px; border: 1px solid rgba(56,189,248,0.45); background: rgba(2,132,199,0.15); color: #bae6fd; cursor: pointer; font-weight: 600; font-size: 0.84em; transition: 0.15s; text-align: center; }
  .tok-btn:hover, .tok-btn.active { background: #0284c7; color: #fff; border-color: #38bdf8; }
  .tok-btn.pole-s.active { background: #db2777; border-color: #f472b6; color: #fff; }
  .tok-help { display: none; padding: 8px 10px; border-radius: 8px; background: rgba(2,132,199,0.12); border-left: 3px solid #38bdf8; font-size: 0.82em; line-height: 1.45; color: #cbd5e1; }
  @media (max-width: 840px) { .tok-grid { grid-template-columns: 1fr; } }
</style>
<div id="tok-root" class="tok-wrap"></div>
`,
  onRender(root) {
    const host = root.querySelector('#tok-root');
    if (!host) return;

    const el = (t, a = {}, c = []) => {
      const n = document.createElement(t);
      Object.entries(a).forEach(([k, v]) => k === 'class' ? n.className = v : k === 'text' ? n.textContent = v : k === 'style' ? n.style.cssText = v : n.setAttribute(k, v));
      c.forEach(x => n.appendChild(typeof x === 'string' ? document.createTextNode(x) : x));
      return n;
    };

    let soundOn = true, actx = null;
    const beep = (f, d = 0.1, v = 0.06) => {
      if (!soundOn) return;
      try {
        if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
        if (actx.state === 'suspended') actx.resume();
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = 'triangle'; o.frequency.value = f;
        g.gain.setValueAtTime(v, actx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + d);
        o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime + d);
      } catch (e) {}
    };

    const LEVELS = [
      {
        name: "1-bosqich: Birinchi Burilish (Lorens Kuchi)",
        maxCoils: 2, targetSec: 5.0,
        ring: { x: 610, y: 250, r: 95 },
        emitter: { x: 110, y: 250, vx: 185, vy: 0, count: 4 },
        walls: []
      },
      {
        name: "2-bosqich: To'siqni Aylanib O'tish",
        maxCoils: 3, targetSec: 5.5,
        ring: { x: 650, y: 250, r: 90 },
        emitter: { x: 100, y: 250, vx: 195, vy: 0, count: 5 },
        walls: [{ x: 360, y: 155, w: 22, h: 190 }]
      },
      {
        name: "3-bosqich: S-Trayektoriya Magnit Yo'lagi",
        maxCoils: 4, targetSec: 6.0,
        ring: { x: 680, y: 360, r: 85 },
        emitter: { x: 100, y: 130, vx: 205, vy: 0, count: 5 },
        walls: [
          { x: 300, y: 30, w: 22, h: 230 },
          { x: 490, y: 240, w: 22, h: 230 }
        ]
      },
      {
        name: "4-bosqich: Yopiq Tokamak Orbitasi",
        maxCoils: 4, targetSec: 6.5,
        ring: { x: 420, y: 250, r: 105 },
        emitter: { x: 100, y: 110, vx: 210, vy: 35, count: 6 },
        walls: [
          { x: 408, y: 238, w: 24, h: 24 }
        ]
      }
    ];

    const cnv = el('canvas', { class: 'tok-cnv', width: '840', height: '500' });
    const ctx = cnv.getContext('2d');

    const sel = el('select', { class: 'tok-btn', style: 'background:#0f172a;text-align:left;flex:2.5;' });
    LEVELS.forEach((l, i) => sel.appendChild(el('option', { value: String(i), text: l.name })));
    const btnHelp = el('button', { type: 'button', class: 'tok-btn', text: '❓ Qoidalar' });

    const helpBox = el('div', { class: 'tok-help' }, [
      el('div', { text: '• Maqsad: Plazma ionlarini (q > 0) devorga urmasdan yashil REAKSIYA HALQASI ichiga kiriting va barqaror ushlab turing.' }),
      el('div', { text: '• Boshqaruv: Ekranga bosib magnit g‘altak qo‘ying (ustiga qayta bossangiz o‘chadi). ⊕ N — chapga, ⊙ S — o‘ngga buradi.' })
    ]);
    btnHelp.onclick = () => {
      const open = helpBox.style.display === 'block';
      helpBox.style.display = open ? 'none' : 'block';
      btnHelp.classList.toggle('active', !open);
    };

    const lblCoils = el('div', { style: 'font-weight:700;color:#38bdf8;', text: 'Magnit g‘altaklar: 0 / 2' });
    const lblHold = el('div', { style: 'font-family:monospace;color:#4ade80;font-weight:700;', text: 'Sintez barqarorligi: 0.0 / 5.0 s' });
    const lblState = el('div', { style: 'font-size:0.84em;color:#fbbf24;', text: 'Holat: G‘altaklarni joylashtiring' });

    const btnPoleN = el('button', { type: 'button', class: 'tok-btn active', text: '⊕ B-ichkariga (Chapga)' });
    const btnPoleS = el('button', { type: 'button', class: 'tok-btn pole-s', text: '⊙ B-tashqariga (O‘ngga)' });

    const btnClear = el('button', { type: 'button', class: 'tok-btn', text: 'Tozalash' });
    const btnReset = el('button', { type: 'button', class: 'tok-btn', text: '↺ Qayta' });
    const btnSound = el('button', { type: 'button', class: 'tok-btn active', text: '🔊 Ovoz' });

    const side = el('div', { class: 'tok-side' }, [
      el('div', { class: 'tok-box' }, [el('div', { class: 'tok-row' }, [sel, btnHelp]), el('div', { style: 'margin-top:6px;' }, [lblCoils])]),
      helpBox,
      el('div', { class: 'tok-box' }, [
        el('div', { style: 'font-weight:600;color:#94a3b8;margin-bottom:5px;', text: 'Magnit maydon yo‘nalishi (B):' }),
        el('div', { class: 'tok-row' }, [btnPoleN, btnPoleS])
      ]),
      el('div', { class: 'tok-box' }, [lblHold, lblState]),
      el('div', { class: 'tok-row' }, [btnClear, btnReset, btnSound])
    ]);

    host.appendChild(el('div', { class: 'tok-grid' }, [el('div', { class: 'tok-stage' }, [cnv]), side]));
    const st = {
      idx: 0,
      pole: 1, // +1: B ichkariga (⊕), -1: B tashqariga (⊙)
      coils: [],
      ions: [],
      spawnTimer: 0,
      spawned: 0,
      holdSec: 0,
      won: false,
      crashed: false
    };

    const PAD = 24;

    function syncUI() {
      const lv = LEVELS[st.idx];
      lblCoils.textContent = `Magnit g‘altaklar: ${st.coils.length} / ${lv.maxCoils}`;
      lblHold.textContent = `Sintez barqarorligi: ${st.holdSec.toFixed(1)} / ${lv.targetSec.toFixed(1)} s`;
    }

    function loadLevel(i, keepCoils = false) {
      st.idx = (i + LEVELS.length) % LEVELS.length;
      sel.value = String(st.idx);
      if (!keepCoils) st.coils = [];
      st.ions = [];
      st.spawnTimer = 0;
      st.spawned = 0;
      st.holdSec = 0;
      st.won = false;
      st.crashed = false;
      lblState.textContent = 'Holat: Plazma oqimi ishga tushdi';
      syncUI();
    }

    function getLorentzAcc(x, y, vx, vy) {
      let Bz = 0;
      for (const c of st.coils) {
        const dx = x - c.x, dy = y - c.y;
        const r2 = dx * dx + dy * dy;
        const strength = (c.pole * 26000) / (r2 + 2400);
        Bz += strength;
      }
      // F_L = q * (v x B): ax = vy * Bz, ay = -vx * Bz
      return { ax: vy * Bz, ay: -vx * Bz };
    }

    function update(dt) {
      const lv = LEVELS[st.idx], w = cnv.width, h = cnv.height;
      if (st.won || st.crashed) return;

      if (st.spawned < lv.emitter.count) {
        st.spawnTimer -= dt;
        if (st.spawnTimer <= 0) {
          st.ions.push({
            x: lv.emitter.x,
            y: lv.emitter.y + (st.spawned - (lv.emitter.count - 1) / 2) * 8,
            vx: lv.emitter.vx,
            vy: lv.emitter.vy,
            trail: []
          });
          st.spawned++;
          st.spawnTimer = 0.28;
          beep(320 + st.spawned * 40, 0.06, 0.04);
        }
      }

      let insideCount = 0;

      for (const ion of st.ions) {
        const sub = 4, sdt = dt / sub;
        for (let k = 0; k < sub; k++) {
          const { ax, ay } = getLorentzAcc(ion.x, ion.y, ion.vx, ion.vy);
          ion.vx += ax * sdt;
          ion.vy += ay * sdt;
          const sp = Math.hypot(ion.vx, ion.vy) || 1;
          const targetSp = Math.hypot(lv.emitter.vx, lv.emitter.vy);
          ion.vx = (ion.vx / sp) * targetSp;
          ion.vy = (ion.vy / sp) * targetSp;

          ion.x += ion.vx * sdt;
          ion.y += ion.vy * sdt;
        }

        ion.trail.push({ x: ion.x, y: ion.y });
        if (ion.trail.length > 26) ion.trail.shift();

        if (ion.x < PAD + 6 || ion.x > w - PAD - 6 || ion.y < PAD + 6 || ion.y > h - PAD - 6) {
          st.crashed = true;
          lblState.textContent = 'Holat: Plazma devorga urildi! (Qayta bosing)';
          beep(110, 0.45, 0.14);
          return;
        }

        for (const wl of lv.walls) {
          if (ion.x > wl.x - 5 && ion.x < wl.x + wl.w + 5 && ion.y > wl.y - 5 && ion.y < wl.y + wl.h + 5) {
            st.crashed = true;
            lblState.textContent = 'Holat: To‘siqqa urildi! (Qayta bosing)';
            beep(110, 0.45, 0.14);
            return;
          }
        }

        if (Math.hypot(ion.x - lv.ring.x, ion.y - lv.ring.y) <= lv.ring.r) {
          insideCount++;
        }
      }

      if (st.ions.length === lv.emitter.count && insideCount === lv.emitter.count) {
        st.holdSec += dt;
        lblState.textContent = 'Holat: 🔥 TERMOYADRO SINTEZI YONMOQDA!';
        if (st.holdSec >= lv.targetSec) {
          st.holdSec = lv.targetSec;
          st.won = true;
          beep(523.25, 0.3, 0.1);
          setTimeout(() => beep(783.99, 0.4, 0.1), 130);
        }
      } else {
        st.holdSec = Math.max(0, st.holdSec - dt * 0.6);
        if (st.ions.length > 0) {
          lblState.textContent = `Holat: Halqa ichida ${insideCount} / ${lv.emitter.count} ion`;
        }
      }

      syncUI();
    }
    function draw() {
      const w = cnv.width, h = cnv.height, lv = LEVELS[st.idx];
      ctx.fillStyle = '#040711';
      ctx.fillRect(0, 0, w, h);

      // Koordinata to'ri
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
      ctx.lineWidth = 1;
      for (let x = PAD; x < w - PAD; x += 40) { ctx.beginPath(); ctx.moveTo(x, PAD); ctx.lineTo(x, h - PAD); ctx.stroke(); }
      for (let y = PAD; y < h - PAD; y += 40) { ctx.beginPath(); ctx.moveTo(PAD, y); ctx.lineTo(w - PAD, y); ctx.stroke(); }

      // Reaktor tashqi devori
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 5;
      ctx.strokeRect(PAD, PAD, w - PAD * 2, h - PAD * 2);

      // Reaksiya halqasi (Maqsad zonasi)
      const ratio = st.holdSec / lv.targetSec;
      ctx.save();
      ctx.fillStyle = ratio > 0 ? `rgba(16, 185, 129, ${0.12 + ratio * 0.25})` : 'rgba(16, 185, 129, 0.1)';
      ctx.beginPath(); ctx.arc(lv.ring.x, lv.ring.y, lv.ring.r, 0, 6.283); ctx.fill();

      ctx.strokeStyle = 'rgba(16, 185, 129, 0.35)';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(lv.ring.x, lv.ring.y, lv.ring.r, 0, 6.283); ctx.stroke();

      if (ratio > 0) {
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(lv.ring.x, lv.ring.y, lv.ring.r, -Math.PI / 2, -Math.PI / 2 + ratio * Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = '#6ee7b7';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('REAKSIYA HALQASI', lv.ring.x, lv.ring.y - lv.ring.r - 8);
      ctx.restore();

      // Ichki to'siqlar
      ctx.fillStyle = '#475569';
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.5;
      for (const wl of lv.walls) {
        ctx.fillRect(wl.x, wl.y, wl.w, wl.h);
        ctx.strokeRect(wl.x, wl.y, wl.w, wl.h);
      }

      // Ion to'pi (Emitter)
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(lv.emitter.x - 18, lv.emitter.y - 16, 22, 32);
      ctx.fillStyle = '#e0f2fe';
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('ION+', lv.emitter.x - 7, lv.emitter.y + 4);

      // Joylashtirilgan magnit g'altaklar
      for (const c of st.coils) {
        const isN = c.pole > 0;
        const col = isN ? '#38bdf8' : '#f472b6';
        ctx.save();
        ctx.strokeStyle = isN ? 'rgba(56,189,248,0.2)' : 'rgba(244,114,182,0.2)';
        ctx.lineWidth = 1.5;
        [45, 85, 125].forEach(rad => {
          ctx.beginPath(); ctx.arc(c.x, c.y, rad, 0, 6.283); ctx.stroke();
        });

        ctx.fillStyle = isN ? 'rgba(2,132,199,0.28)' : 'rgba(219,39,119,0.28)';
        ctx.strokeStyle = col;
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(c.x, c.y, 18, 0, 6.283); ctx.fill(); ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 16px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(isN ? '⊕' : '⊙', c.x, c.y + 5);
        ctx.restore();
      }

      // Plazma ionlari va yorqin izi
      for (const ion of st.ions) {
        for (let i = 1; i < ion.trail.length; i++) {
          ctx.strokeStyle = `rgba(251, 191, 36, ${i * 0.032})`;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(ion.trail[i - 1].x, ion.trail[i - 1].y);
          ctx.lineTo(ion.trail[i].x, ion.trail[i].y);
          ctx.stroke();
        }
        ctx.save();
        ctx.fillStyle = '#fef08a';
        ctx.shadowColor = '#f59e0b';
        ctx.shadowBlur = 12;
        ctx.beginPath(); ctx.arc(ion.x, ion.y, 5.5, 0, 6.283); ctx.fill();
        ctx.restore();
      }

      if (st.won || st.crashed) {
        ctx.fillStyle = 'rgba(4, 7, 17, 0.78)';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = st.won ? '#10b981' : '#ef4444';
        ctx.font = 'bold 23px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          st.won
            ? 'PLAZMA BARQARORLASHTIRILDI! (Keyingi bosqich uchun bosing)'
            : 'PLAZMA REAKTOR DEVORIGA TEGDI! (Qayta urinish uchun bosing)',
          w / 2,
          h / 2
        );
      }
    }

    // Ekranga bosib magnit g'altak qo'yish / olib tashlash
    function handleBoardClick(clientX, clientY) {
      if (st.won) { loadLevel(st.idx + 1, false); return; }
      if (st.crashed) { loadLevel(st.idx, true); return; }

      const rect = cnv.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * cnv.width;
      const y = ((clientY - rect.top) / rect.height) * cnv.height;
      const lv = LEVELS[st.idx];

      const hitIdx = st.coils.findIndex(c => Math.hypot(c.x - x, c.y - y) < 26);
      if (hitIdx !== -1) {
        st.coils.splice(hitIdx, 1);
        beep(240, 0.08, 0.05);
        syncUI();
        return;
      }

      if (st.coils.length < lv.maxCoils && x > PAD + 25 && x < cnv.width - PAD - 25 && y > PAD + 25 && y < cnv.height - PAD - 25) {
        st.coils.push({ x, y, pole: st.pole });
        beep(st.pole > 0 ? 520 : 420, 0.09, 0.06);
        syncUI();
      }
    }

    cnv.addEventListener('mousedown', e => handleBoardClick(e.clientX, e.clientY));
    cnv.addEventListener('touchstart', e => {
      if (e.cancelable) e.preventDefault();
      if (e.touches && e.touches[0]) handleBoardClick(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: false });

    btnPoleN.onclick = () => { st.pole = 1; btnPoleN.classList.add('active'); btnPoleS.classList.remove('active'); };
    btnPoleS.onclick = () => { st.pole = -1; btnPoleS.classList.add('active'); btnPoleN.classList.remove('active'); };
    btnClear.onclick = () => { st.coils = []; loadLevel(st.idx, false); };
    btnReset.onclick = () => loadLevel(st.idx, true);
    btnSound.onclick = () => {
      soundOn = !soundOn;
      btnSound.textContent = soundOn ? '🔊 Ovoz' : '🔇 Ovoz';
      btnSound.classList.toggle('active', soundOn);
    };
    sel.onchange = () => loadLevel(Number(sel.value), false);

    let last = performance.now();
    function loop(now) {
      if (!document.body.contains(cnv)) return;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      update(dt);
      draw();
      requestAnimationFrame(loop);
    }

    loadLevel(0, false);
    requestAnimationFrame(loop);
  }
};
