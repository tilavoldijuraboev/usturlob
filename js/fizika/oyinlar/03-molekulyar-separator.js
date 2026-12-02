window.CURRENT_TOPIC = {
  headerTitle: "⚛️ Molekulyar Separator — 3D Termodinamika",
  content: String.raw`
<style>
  .sep-wrap { max-width: 1080px; margin: 0 auto; user-select: none; }
  .sep-grid { display: grid; grid-template-columns: 2.3fr 1fr; gap: 12px; align-items: stretch; }
  .sep-stage { border-radius: 14px; overflow: hidden; border: 1px solid rgba(56,189,248,0.35); background: #050811; box-shadow: 0 10px 28px rgba(0,0,0,0.45); }
  .sep-cnv { display: block; width: 100%; height: 100%; touch-action: none; cursor: pointer; }
  .sep-side { display: flex; flex-direction: column; justify-content: space-between; gap: 8px; padding: 12px; border-radius: 14px; background: #0f172a; border: 1px solid rgba(148,163,184,0.25); color: #e2e8f0; font-size: 0.85em; }
  .sep-box { padding: 9px 10px; border-radius: 10px; background: rgba(30,41,59,0.75); border: 1px solid rgba(148,163,184,0.18); }
  .sep-row { display: flex; gap: 6px; align-items: center; }
  .sep-btn { flex: 1; padding: 7px 8px; border-radius: 8px; border: 1px solid rgba(56,189,248,0.4); background: rgba(2,132,199,0.15); color: #bae6fd; cursor: pointer; font-weight: 600; font-size: 0.85em; transition: 0.15s; text-align: center; }
  .sep-btn:hover, .sep-btn.active { background: #0284c7; color: #fff; border-color: #38bdf8; }
  .sep-gate { width: 100%; padding: 13px; border-radius: 10px; border: none; background: linear-gradient(135deg, #0284c7, #ea580c); color: #fff; font-weight: 800; font-size: 0.96em; cursor: pointer; box-shadow: 0 4px 14px rgba(234,88,12,0.4); touch-action: none; }
  .sep-gate.open { background: linear-gradient(135deg, #10b981, #059669); box-shadow: 0 4px 16px rgba(16,185,129,0.5); }
  .sep-help { display: none; padding: 8px 10px; border-radius: 8px; background: rgba(2,132,199,0.12); border-left: 3px solid #38bdf8; font-size: 0.83em; line-height: 1.5; color: #cbd5e1; }
  @media (max-width: 840px) { .sep-grid { grid-template-columns: 1fr; } }
</style>
<div id="sep-root" class="sep-wrap"></div>
`,
  onRender(root) {
    const host = root.querySelector('#sep-root');
    if (!host) return;

    const el = (t, a = {}, c = []) => {
      const n = document.createElement(t);
      Object.entries(a).forEach(([k, v]) => k === 'class' ? n.className = v : k === 'text' ? n.textContent = v : k === 'style' ? n.style.cssText = v : n.setAttribute(k, v));
      c.forEach(x => n.appendChild(typeof x === 'string' ? document.createTextNode(x) : x));
      return n;
    };

    let soundOn = true, actx = null;
    const beep = (f, d = 0.08, v = 0.06) => {
      if (!soundOn) return;
      try {
        if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
        if (actx.state === 'suspended') actx.resume();
        const o = actx.createOscillator(), g = actx.createGain();
        o.frequency.value = f; g.gain.setValueAtTime(v, actx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + d);
        o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime + d);
      } catch (e) {}
    };

    const LEVELS = [
      { name: "1-bosqich: 6 ta molekula", hot: 3, cold: 3, gateH: 130, col: false, sec: 60 },
      { name: "2-bosqich: 10 ta molekula", hot: 5, cold: 5, gateH: 110, col: false, sec: 75 },
      { name: "3-bosqich: 3D To'qnashuvlar (8 ta)", hot: 4, cold: 4, gateH: 110, col: true, sec: 85 },
      { name: "4-bosqich: Tor Klapan (12 ta)", hot: 6, cold: 6, gateH: 90, col: true, sec: 95 }
    ];

    const cnv = el('canvas', { class: 'sep-cnv', width: '840', height: '500' });
    const ctx = cnv.getContext('2d');

    const sel = el('select', { class: 'sep-btn', style: 'background:#0f172a;text-align:left;flex:2.5;' });
    LEVELS.forEach((l, i) => sel.appendChild(el('option', { value: String(i), text: l.name })));
    const btnHelp = el('button', { type: 'button', class: 'sep-btn', text: '❓ Qoidalar' });

    const helpBox = el('div', { class: 'sep-help' }, [
      el('div', { text: '• Maqsad: Ko‘k (sovuq) molekulalarni chapga, qizil (issiq) molekulalarni o‘ngga ajrating.' }),
      el('div', { text: '• Boshqaruv: Klapan tugmasini (yoki Space / ekran) bosib tursangiz tirqish ochiladi.' })
    ]);
    btnHelp.onclick = () => {
      const open = helpBox.style.display === 'block';
      helpBox.style.display = open ? 'none' : 'block';
      btnHelp.classList.toggle('active', !open);
    };

    const lblStat = el('div', { style: 'font-weight:700;color:#fbbf24;', text: 'Ajratilgan: 0/6 | Vaqt: 60s' });
    const lblT = el('div', { style: 'font-family:monospace;line-height:1.5;', text: 'T₁ (Chap): 300 K | T₂ (O‘ng): 300 K' });
    const lblS = el('div', { style: 'font-family:monospace;color:#4ade80;', text: 'Entropiya (ΔS): 0.00 J/K' });

    const btnGate = el('button', { type: 'button', class: 'sep-gate', text: '🚪 KLAPANNI OCHISH (Bosib turing)' });
    const btnReset = el('button', { type: 'button', class: 'sep-btn', text: '↺ Qayta' });
    const btnSound = el('button', { type: 'button', class: 'sep-btn active', text: '🔊 Ovoz' });

    const side = el('div', { class: 'sep-side' }, [
      el('div', { class: 'sep-box' }, [el('div', { class: 'sep-row' }, [sel, btnHelp]), el('div', { style: 'margin-top:6px;' }, [lblStat])]),
      helpBox,
      el('div', { class: 'sep-box' }, [lblT, lblS]),
      btnGate,
      el('div', { class: 'sep-row' }, [btnReset, btnSound])
    ]);

    host.appendChild(el('div', { class: 'sep-grid' }, [el('div', { class: 'sep-stage' }, [cnv]), side]));
    const st = { idx: 0, open: false, time: 60, won: false, lost: false, balls: [] };
    const PAD = 36, DEPTH = 28, V_MID = 180;

    function loadLevel(i) {
      st.idx = (i + LEVELS.length) % LEVELS.length;
      sel.value = String(st.idx);
      const lv = LEVELS[st.idx];
      st.open = false; st.time = lv.sec; st.won = false; st.lost = false; st.balls = [];
      btnGate.classList.remove('open');
      btnGate.textContent = '🚪 KLAPANNI OCHISH (Bosib turing)';

      const midX = cnv.width / 2;
      const total = lv.hot + lv.cold;
      for (let k = 0; k < total; k++) {
        const isHot = k < lv.hot;
        const left = k % 2 === 0;
        const x = left ? PAD + 30 + Math.random() * (midX - PAD - 70) : midX + 35 + Math.random() * (midX - PAD - 70);
        const y = PAD + 30 + Math.random() * (cnv.height - PAD * 2 - 60);
        const a = Math.random() * 6.283;
        const spd = isHot ? (245 + Math.random() * 40) : (105 + Math.random() * 25);
        st.balls.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, r: isHot ? 12 : 11 });
      }
    }

    function update(dt) {
      const lv = LEVELS[st.idx], w = cnv.width, h = cnv.height, midX = w / 2;
      const gTop = h / 2 - lv.gateH / 2, gBot = h / 2 + lv.gateH / 2;
      if (st.won || st.lost) return;

      st.time -= dt;
      if (st.time <= 0) { st.time = 0; st.lost = true; beep(120, 0.4, 0.12); return; }

      for (const b of st.balls) {
        const px = b.x;
        b.x += b.vx * dt; b.y += b.vy * dt;
        if (b.x - b.r < PAD) { b.x = PAD + b.r; b.vx = Math.abs(b.vx); }
        if (b.x + b.r > w - PAD) { b.x = w - PAD - b.r; b.vx = -Math.abs(b.vx); }
        if (b.y - b.r < PAD) { b.y = PAD + b.r; b.vy = Math.abs(b.vy); }
        if (b.y + b.r > h - PAD) { b.y = h - PAD - b.r; b.vy = -Math.abs(b.vy); }

        const pass = st.open && b.y - b.r >= gTop && b.y + b.r <= gBot;
        if (!pass) {
          if (px < midX && b.x + b.r >= midX - 5) { b.x = midX - 5 - b.r; b.vx = -Math.abs(b.vx); }
          else if (px > midX && b.x - b.r <= midX + 5) { b.x = midX + 5 + b.r; b.vx = Math.abs(b.vx); }
        } else if ((px < midX && b.x >= midX) || (px > midX && b.x <= midX)) {
          beep(Math.hypot(b.vx, b.vy) >= V_MID ? 660 : 340, 0.08, 0.05);
        }
      }

      if (lv.col) {
        for (let i = 0; i < st.balls.length; i++) {
          for (let j = i + 1; j < st.balls.length; j++) {
            const a = st.balls[i], b = st.balls[j];
            const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), minD = a.r + b.r;
            if (d > 0 && d < minD) {
              const nx = dx / d, ny = dy / d, ov = (minD - d) * 0.5;
              a.x -= nx * ov; a.y -= ny * ov; b.x += nx * ov; b.y += ny * ov;
              const dot = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
              if (dot > 0) { a.vx -= dot * nx; a.vy -= dot * ny; b.vx += dot * nx; b.vy += dot * ny; }
            }
          }
        }
      }

      let e1 = 0, n1 = 0, e2 = 0, n2 = 0, ok = 0;
      for (const b of st.balls) {
        const v = Math.hypot(b.vx, b.vy), hot = v >= V_MID;
        if (b.x < midX) { e1 += v * v; n1++; if (!hot) ok++; }
        else { e2 += v * v; n2++; if (hot) ok++; }
      }
      const T1 = n1 ? Math.round((e1 / n1) * 0.011) : 0;
      const T2 = n2 ? Math.round((e2 / n2) * 0.011) : 0;
      const dS = -((ok / st.balls.length) * 8.31).toFixed(2);
      lblStat.textContent = `Ajratilgan: ${ok}/${st.balls.length} | Vaqt: ${Math.ceil(st.time)}s`;
      lblT.textContent = `T₁ (Chap): ${T1} K | T₂ (O‘ng): ${T2} K`;
      lblS.textContent = `Entropiya (ΔS): ${dS} J/K`;

      if (ok === st.balls.length && !st.open) { st.won = true; beep(520, 0.35, 0.1); }
    }

    function draw() {
      const w = cnv.width, h = cnv.height, midX = w / 2, lv = LEVELS[st.idx];
      const gTop = h / 2 - lv.gateH / 2, gBot = h / 2 + lv.gateH / 2;

      ctx.fillStyle = '#050811';
      ctx.fillRect(0, 0, w, h);

      // 3D Orqa devorlar (Sovuq ko'k va Issiq olovrang hajmli kub)
      const bx = PAD + DEPTH, by = PAD + DEPTH, bw = w - (PAD + DEPTH) * 2, bh = h - (PAD + DEPTH) * 2;
      ctx.fillStyle = 'rgba(14, 165, 233, 0.08)';
      ctx.fillRect(bx, by, bw / 2, bh);
      ctx.fillStyle = 'rgba(249, 115, 22, 0.08)';
      ctx.fillRect(bx + bw / 2, by, bw / 2, bh);

      // 3D Perspektiva qirralari
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)'; ctx.lineWidth = 1.5;
      ctx.strokeRect(bx, by, bw, bh);
      [[PAD, PAD, bx, by], [w - PAD, PAD, bx + bw, by], [PAD, h - PAD, bx, by + bh], [w - PAD, h - PAD, bx + bw, by + bh]].forEach(([x1, y1, x2, y2]) => {
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      });

      // Kamera yozuvlari
      ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(56,189,248,0.65)'; ctx.fillText('❄️ SOVUQ ZONA', midX * 0.5, by + 20);
      ctx.fillStyle = 'rgba(251,146,60,0.65)'; ctx.fillText('🔥 ISSIQ ZONA', midX * 1.5, by + 20);

      // 3D O'rta shisha to'siq va Klapan
      ctx.fillStyle = 'rgba(100, 116, 139, 0.35)';
      ctx.beginPath(); ctx.moveTo(midX, PAD); ctx.lineTo(midX + DEPTH * 0.5, by); ctx.lineTo(midX + DEPTH * 0.5, gTop); ctx.lineTo(midX, gTop); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(midX, gBot); ctx.lineTo(midX + DEPTH * 0.5, gBot); ctx.lineTo(midX + DEPTH * 0.5, by + bh); ctx.lineTo(midX, h - PAD); ctx.closePath(); ctx.fill();

      ctx.fillStyle = '#475569';
      ctx.fillRect(midX - 4, PAD, 8, gTop - PAD);
      ctx.fillRect(midX - 4, gBot, 8, h - PAD - gBot);

      // Klapan nuri
      ctx.save();
      ctx.strokeStyle = st.open ? 'rgba(16,185,129,0.4)' : '#f59e0b';
      ctx.lineWidth = st.open ? 2 : 4;
      if (!st.open) { ctx.shadowColor = '#f59e0b'; ctx.shadowBlur = 12; }
      else ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.moveTo(midX, gTop); ctx.lineTo(midX, gBot); ctx.stroke();
      ctx.restore();

      // 3D Sferik molekulalar (soya va yorug'lik bliki bilan)
      for (const b of st.balls) {
        const hot = Math.hypot(b.vx, b.vy) >= V_MID;
        ctx.save();
        // Polga tushgan 3D soya
        ctx.fillStyle = 'rgba(0,0,0,0.35)';
        ctx.beginPath(); ctx.ellipse(b.x + 6, b.y + 8, b.r * 0.9, b.r * 0.55, 0, 0, 6.283); ctx.fill();

        // 3D Shar gradiyenti
        const g = ctx.createRadialGradient(b.x - b.r * 0.35, b.y - b.r * 0.35, 2, b.x, b.y, b.r);
        g.addColorStop(0, '#ffffff');
        g.addColorStop(0.35, hot ? '#fb923c' : '#38bdf8');
        g.addColorStop(1, hot ? '#7c2d12' : '#0c4a6e');
        ctx.fillStyle = g;
        ctx.shadowColor = hot ? '#f97316' : '#0284c7';
        ctx.shadowBlur = 10;
        ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, 6.283); ctx.fill();
        ctx.restore();
      }

      // Oldingi 3D shisha rom
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
      ctx.strokeRect(PAD, PAD, w - PAD * 2, h - PAD * 2);

      if (st.won || st.lost) {
        ctx.fillStyle = 'rgba(5,8,17,0.82)'; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = st.won ? '#10b981' : '#ef4444';
        ctx.font = 'bold 23px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(st.won ? 'AJRATISH YAKUNLANDI! (Keyingi bosqich uchun bosing)' : 'VAQT TUGADI! (Qayta urinish uchun bosing)', w / 2, h / 2);
      }
    }

    const setGate = o => {
      if (st.won || st.lost || st.open === o) return;
      st.open = o;
      btnGate.classList.toggle('open', o);
      btnGate.textContent = o ? '🟢 KLAPAN OCHIQ' : '🚪 KLAPANNI OCHISH (Bosib turing)';
      beep(o ? 480 : 260, 0.06, 0.05);
    };

    cnv.onmousedown = () => st.won || st.lost ? loadLevel(st.won ? st.idx + 1 : st.idx) : setGate(true);
    cnv.ontouchstart = e => { if (e.cancelable) e.preventDefault(); st.won || st.lost ? loadLevel(st.won ? st.idx + 1 : st.idx) : setGate(true); };
    btnGate.onmousedown = () => setGate(true);
    btnGate.ontouchstart = e => { if (e.cancelable) e.preventDefault(); setGate(true); };
    window.addEventListener('mouseup', () => setGate(false));
    window.addEventListener('touchend', () => setGate(false));

    btnReset.onclick = () => loadLevel(st.idx);
    btnSound.onclick = () => { soundOn = !soundOn; btnSound.textContent = soundOn ? '🔊 Ovoz' : '🔇 Ovoz'; btnSound.classList.toggle('active', soundOn); };
    sel.onchange = () => loadLevel(Number(sel.value));

    const onKD = e => {
      if (!document.body.contains(cnv)) { window.removeEventListener('keydown', onKD); return; }
      if (e.code === 'Space') { e.preventDefault(); setGate(true); }
      if (e.code === 'KeyR') loadLevel(st.idx);
    };
    const onKU = e => { if (e.code === 'Space') setGate(false); };
    window.addEventListener('keydown', onKD);
    window.addEventListener('keyup', onKU);

    let last = performance.now();
    function loop(now) {
      if (!document.body.contains(cnv)) return;
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      update(dt); draw(); requestAnimationFrame(loop);
    }

    loadLevel(0);
    requestAnimationFrame(loop);
  }
};
