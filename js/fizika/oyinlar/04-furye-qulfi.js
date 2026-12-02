window.CURRENT_TOPIC = {
  headerTitle: "〰️ Furye Qulfi — To'lqin Interferensiyasi",
  content: String.raw`
<style>
  .fur-wrap { max-width: 1080px; margin: 0 auto; user-select: none; }
  .fur-grid { display: grid; grid-template-columns: 2.3fr 1fr; gap: 12px; align-items: stretch; }
  .fur-stage { border-radius: 14px; overflow: hidden; border: 1px solid rgba(16,185,129,0.35); background: #040911; box-shadow: 0 10px 28px rgba(0,0,0,0.45); }
  .fur-cnv { display: block; width: 100%; height: 100%; }
  .fur-side { display: flex; flex-direction: column; justify-content: space-between; gap: 8px; padding: 12px; border-radius: 14px; background: #0f172a; border: 1px solid rgba(148,163,184,0.25); color: #e2e8f0; font-size: 0.85em; }
  .fur-box { padding: 8px 10px; border-radius: 10px; background: rgba(30,41,59,0.75); border: 1px solid rgba(148,163,184,0.18); }
  .fur-row { display: flex; gap: 6px; align-items: center; }
  .fur-btn { flex: 1; padding: 7px 8px; border-radius: 8px; border: 1px solid rgba(16,185,129,0.4); background: rgba(16,185,129,0.14); color: #a7f3d0; cursor: pointer; font-weight: 600; font-size: 0.84em; transition: 0.15s; text-align: center; }
  .fur-btn:hover, .fur-btn.active { background: #059669; color: #fff; border-color: #34d399; }
  .fur-sl { width: 100%; accent-color: #10b981; cursor: pointer; margin-top: 3px; }
  .fur-help { display: none; padding: 8px 10px; border-radius: 8px; background: rgba(16,185,129,0.12); border-left: 3px solid #10b981; font-size: 0.82em; line-height: 1.45; color: #cbd5e1; }
  @media (max-width: 840px) { .fur-grid { grid-template-columns: 1fr; } }
</style>
<div id="fur-root" class="fur-wrap"></div>
`,
  onRender(root) {
    const host = root.querySelector('#fur-root');
    if (!host) return;

    const el = (t, a = {}, c = []) => {
      const n = document.createElement(t);
      Object.entries(a).forEach(([k, v]) => k === 'class' ? n.className = v : k === 'text' ? n.textContent = v : k === 'style' ? n.style.cssText = v : n.setAttribute(k, v));
      c.forEach(x => n.appendChild(typeof x === 'string' ? document.createTextNode(x) : x));
      return n;
    };

    let soundOn = true, actx = null;
    const beep = (f, d = 0.15, v = 0.06) => {
      if (!soundOn) return;
      try {
        if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
        if (actx.state === 'suspended') actx.resume();
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(v, actx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + d);
        o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime + d);
      } catch (e) {}
    };

    // mode: 'match' (konstruktiv sinxronlash) | 'cancel' (destruktiv so'ndirish: y1 + y2 = 0)
    const LEVELS = [
      { name: "1-bosqich: Rezonans (Amplituda va Chastota)", mode: 'match', a1: 70, f1: 2.0, p1: 0, a2: 30, f2: 1.0, p2: 0 },
      { name: "2-bosqich: Faza Siljishi (Δφ = 0)", mode: 'match', a1: 80, f1: 3.0, p1: 120, a2: 80, f2: 3.0, p2: 0 },
      { name: "3-bosqich: Shovqinni So'ndirish (Δφ = 180°)", mode: 'cancel', a1: 75, f1: 2.5, p1: 0, a2: 40, f2: 2.5, p2: 0 },
      { name: "4-bosqich: Kvant Akustik Qulf", mode: 'cancel', a1: 85, f1: 3.5, p1: 60, a2: 35, f2: 1.5, p2: 180 },
      { name: "5-bosqich: Yuqori Garmonika Filtratsiyasi", mode: 'cancel', a1: 65, f1: 4.5, p1: 210, a2: 90, f2: 2.0, p2: 45 }
    ];

    const cnv = el('canvas', { class: 'fur-cnv', width: '840', height: '500' });
    const ctx = cnv.getContext('2d');

    const sel = el('select', { class: 'fur-btn', style: 'background:#0f172a;text-align:left;flex:2.5;' });
    LEVELS.forEach((l, i) => sel.appendChild(el('option', { value: String(i), text: l.name })));
    const btnHelp = el('button', { type: 'button', class: 'fur-btn', text: '❓ Qoidalar' });

    const helpBox = el('div', { class: 'fur-help' }, [
      el('div', { text: '• Rezonans rejimi: Yashil to‘lqinni qizil signal ustiga 100% mos tushiring.' }),
      el('div', { text: '• So‘ndirish rejimi: Qarama-qarshi faza (180°) berib, sariq natijaviy to‘lqinni nolga (tekis chiziqqa) tushiring.' })
    ]);
    btnHelp.onclick = () => {
      const open = helpBox.style.display === 'block';
      helpBox.style.display = open ? 'none' : 'block';
      btnHelp.classList.toggle('active', !open);
    };

    const lblMode = el('div', { style: 'font-weight:700;color:#fbbf24;', text: 'Rejim: Konstruktiv Rezonans' });
    const lblSync = el('div', { style: 'font-family:monospace;font-size:1.05em;color:#34d399;font-weight:700;', text: 'Aniqlik: 42% (Qulflangan)' });

    const lblA = el('span', { text: '30 px' });
    const inpA = el('input', { type: 'range', class: 'fur-sl', min: '10', max: '100', step: '5', value: '30' });

    const lblF = el('span', { text: '1.0 Hz' });
    const inpF = el('input', { type: 'range', class: 'fur-sl', min: '1.0', max: '5.0', step: '0.5', value: '1.0' });

    const lblP = el('span', { text: '0°' });
    const inpP = el('input', { type: 'range', class: 'fur-sl', min: '0', max: '345', step: '15', value: '0' });

    const btnSound = el('button', { type: 'button', class: 'fur-btn active', text: '🔊 Ovoz' });
    const btnNext = el('button', { type: 'button', class: 'fur-btn', text: 'Keyingi bosqich ➔' });

    const side = el('div', { class: 'fur-side' }, [
      el('div', { class: 'fur-box' }, [el('div', { class: 'fur-row' }, [sel, btnHelp]), el('div', { style: 'margin-top:6px;' }, [lblMode]), lblSync]),
      helpBox,
      el('div', { class: 'fur-box' }, [
        el('div', { style: 'display:flex;justify-content:space-between;' }, [el('span', { text: 'Amplituda (A):' }), lblA]), inpA,
        el('div', { style: 'display:flex;justify-content:space-between;margin-top:6px;' }, [el('span', { text: 'Chastota (ν):' }), lblF]), inpF,
        el('div', { style: 'display:flex;justify-content:space-between;margin-top:6px;' }, [el('span', { text: 'Faza siljishi (φ):' }), lblP]), inpP
      ]),
      el('div', { class: 'fur-row' }, [btnSound, btnNext])
    ]);

    host.appendChild(el('div', { class: 'fur-grid' }, [el('div', { class: 'fur-stage' }, [cnv]), side]));
    const st = { idx: 0, t: 0, a2: 30, f2: 1.0, p2: 0, unlocked: false, holdTimer: 0 };

    function loadLevel(i) {
      st.idx = (i + LEVELS.length) % LEVELS.length;
      sel.value = String(st.idx);
      const lv = LEVELS[st.idx];
      st.a2 = lv.a2; st.f2 = lv.f2; st.p2 = lv.p2;
      st.unlocked = false; st.holdTimer = 0;

      inpA.value = String(st.a2); lblA.textContent = `${st.a2} px`;
      inpF.value = String(st.f2); lblF.textContent = `${st.f2.toFixed(1)} Hz`;
      inpP.value = String(st.p2); lblP.textContent = `${st.p2}°`;

      lblMode.textContent = lv.mode === 'match'
        ? 'Rejim: Konstruktiv Rezonans (Moslash)'
        : "Rejim: Destruktiv So'ndirish (y₁ + y₂ = 0)";
      btnNext.classList.remove('active');
    }

    function calcAccuracy() {
      const lv = LEVELS[st.idx];
      const rad1 = (lv.p1 * Math.PI) / 180;
      const rad2 = (st.p2 * Math.PI) / 180;
      let errSum = 0, maxErr = 0;
      const N = 120;

      for (let k = 0; k <= N; k++) {
        const u = (k / N) * Math.PI * 4;
        const y1 = lv.a1 * Math.sin(lv.f1 * u + rad1);
        const y2 = st.a2 * Math.sin(st.f2 * u + rad2);
        const diff = lv.mode === 'match' ? Math.abs(y1 - y2) : Math.abs(y1 + y2);
        errSum += diff;
        maxErr += Math.abs(y1) + 40;
      }
      const acc = Math.max(0, Math.min(100, Math.round((1 - errSum / maxErr) * 100)));
      return acc;
    }

    function draw() {
      const w = cnv.width, h = cnv.height, cy = h / 2, lv = LEVELS[st.idx];
      ctx.fillStyle = '#040911';
      ctx.fillRect(0, 0, w, h);

      // Ossillograf koordinata to'ri
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.12)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 42) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (let y = 0; y < h; y += 42) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

      // Markaziy o'q
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(w, cy); ctx.stroke();

      const rad1 = (lv.p1 * Math.PI) / 180;
      const rad2 = (st.p2 * Math.PI) / 180;
      const omega = st.t * 3.2;

      // 1-to'lqin: Kiruvchi noma'lum signal (Qizil)
      ctx.strokeStyle = '#f43f5e';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let x = 30; x <= w - 30; x += 3) {
        const u = ((x - 30) / (w - 60)) * Math.PI * 4;
        const y = cy - lv.a1 * Math.sin(lv.f1 * u - omega + rad1);
        x === 30 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();

      // 2-to'lqin: O'yinchi generatori (Yashil)
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let x = 30; x <= w - 30; x += 3) {
        const u = ((x - 30) / (w - 60)) * Math.PI * 4;
        const y = cy - st.a2 * Math.sin(st.f2 * u - omega + rad2);
        x === 30 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();

      // 3-to'lqin: Superpozitsiya / Interferensiya natijasi y₁ + y₂ (Sariq punktir)
      ctx.save();
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.2;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      for (let x = 30; x <= w - 30; x += 3) {
        const u = ((x - 30) / (w - 60)) * Math.PI * 4;
        const y1 = lv.a1 * Math.sin(lv.f1 * u - omega + rad1);
        const y2 = st.a2 * Math.sin(st.f2 * u - omega + rad2);
        const y = cy - (y1 + y2) * 0.65;
        x === 30 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();

      // Yuqori chap burchakda legenda
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#f43f5e'; ctx.fillText('— Kiruvchi signal (y₁)', 28, 28);
      ctx.fillStyle = '#10b981'; ctx.fillText('— Generator to‘lqini (y₂)', 195, 28);
      ctx.fillStyle = '#fbbf24'; ctx.fillText('--- Interferensiya (y₁ + y₂)', 375, 28);

      // Qulf indikatori (o'ng yuqorida)
      const acc = calcAccuracy();
      const lockColor = st.unlocked ? '#10b981' : (acc >= 96 ? '#fbbf24' : '#94a3b8');
      ctx.strokeStyle = lockColor;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(w - 55, 48, 22, -Math.PI / 2, -Math.PI / 2 + (acc / 100) * Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = lockColor;
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(st.unlocked ? 'OCHIQ' : `${acc}%`, w - 55, 52);

      if (st.unlocked) {
        ctx.fillStyle = 'rgba(4, 9, 17, 0.72)';
        ctx.fillRect(0, h - 75, w, 75);
        ctx.fillStyle = '#10b981';
        ctx.font = 'bold 21px sans-serif';
        ctx.fillText('🔓 KVANT QULF OCHILDI! ("Keyingi bosqich" tugmasini bosing)', w / 2, h - 32);
      }
    }

    function onSliderChange() {
      st.a2 = Number(inpA.value); lblA.textContent = `${st.a2} px`;
      st.f2 = Number(inpF.value); lblF.textContent = `${st.f2.toFixed(1)} Hz`;
      st.p2 = Number(inpP.value); lblP.textContent = `${st.p2}°`;
      beep(200 + st.f2 * 90, 0.07, 0.04);
    }

    inpA.oninput = onSliderChange;
    inpF.oninput = onSliderChange;
    inpP.oninput = onSliderChange;
    sel.onchange = () => loadLevel(Number(sel.value));
    btnNext.onclick = () => loadLevel(st.idx + 1);
    btnSound.onclick = () => {
      soundOn = !soundOn;
      btnSound.textContent = soundOn ? '🔊 Ovoz' : '🔇 Ovoz';
      btnSound.classList.toggle('active', soundOn);
    };

    let last = performance.now();
    function loop(now) {
      if (!document.body.contains(cnv)) return;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      st.t += dt;

      const acc = calcAccuracy();
      if (!st.unlocked) {
        if (acc >= 97) {
          st.holdTimer += dt;
          lblSync.textContent = `Aniqlik: ${acc}% (Qulflanmoqda...)`;
          if (st.holdTimer >= 0.7) {
            st.unlocked = true;
            btnNext.classList.add('active');
            beep(523.25, 0.25, 0.09);
            setTimeout(() => beep(659.25, 0.35, 0.09), 120);
          }
        } else {
          st.holdTimer = 0;
          lblSync.textContent = `Aniqlik: ${acc}% (Qulflangan)`;
        }
      } else {
        lblSync.textContent = `Aniqlik: ${acc}% — QULF OCHIQ!`;
      }

      draw();
      requestAnimationFrame(loop);
    }

    loadLevel(0);
    requestAnimationFrame(loop);
  }
};
