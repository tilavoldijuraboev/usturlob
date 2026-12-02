window.CURRENT_TOPIC = {
  headerTitle: "〰️ Furye Qulfi — Kladni Plitasi va Akustik Rezonans",
  content: String.raw`
<style>
  .chl-wrap { max-width: 1120px; margin: 0 auto; user-select: none; }
  .chl-grid { display: grid; grid-template-columns: 2.35fr 1fr; gap: 12px; align-items: stretch; }
  .chl-stage { border-radius: 14px; overflow: hidden; border: 1px solid rgba(16,185,129,0.38); background: #04070f; box-shadow: 0 12px 32px rgba(0,0,0,0.5); }
  .chl-cnv { display: block; width: 100%; height: 100%; cursor: pointer; }
  .chl-side { display: flex; flex-direction: column; justify-content: space-between; gap: 8px; padding: 12px; border-radius: 14px; background: #0f172a; border: 1px solid rgba(148,163,184,0.25); color: #e2e8f0; font-size: 0.85em; }
  .chl-box { padding: 8px 10px; border-radius: 10px; background: rgba(30,41,59,0.78); border: 1px solid rgba(148,163,184,0.18); }
  .chl-row { display: flex; gap: 6px; align-items: center; }
  .chl-btn { flex: 1; padding: 7px 8px; border-radius: 8px; border: 1px solid rgba(16,185,129,0.45); background: rgba(16,185,129,0.15); color: #a7f3d0; cursor: pointer; font-weight: 600; font-size: 0.84em; transition: 0.15s; text-align: center; }
  .chl-btn:hover, .chl-btn.active { background: #059669; color: #fff; border-color: #34d399; }
  .chl-step { width: 28px; height: 26px; border-radius: 6px; border: 1px solid rgba(148,163,184,0.35); background: #1e293b; color: #f8fafc; font-weight: 800; cursor: pointer; }
  .chl-step:hover { background: #059669; border-color: #34d399; }
  .chl-sl { flex: 1; accent-color: #10b981; cursor: pointer; }
  .chl-help { display: none; padding: 8px 10px; border-radius: 8px; background: rgba(16,185,129,0.12); border-left: 3px solid #10b981; font-size: 0.82em; line-height: 1.45; color: #cbd5e1; }
  @media (max-width: 860px) { .chl-grid { grid-template-columns: 1fr; } }
</style>
<div id="chl-root" class="chl-wrap"></div>
`,
  onRender(root) {
    const host = root.querySelector('#chl-root');
    if (!host) return;

    const el = (t, a = {}, c = []) => {
      const n = document.createElement(t);
      Object.entries(a).forEach(([k, v]) => k === 'class' ? n.className = v : k === 'text' ? n.textContent = v : k === 'style' ? n.style.cssText = v : n.setAttribute(k, v));
      c.forEach(x => n.appendChild(typeof x === 'string' ? document.createTextNode(x) : x));
      return n;
    };

    let soundOn = true, actx = null;
    const beep = (f, d = 0.14, v = 0.06, type = 'sine') => {
      if (!soundOn) return;
      try {
        if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
        if (actx.state === 'suspended') actx.resume();
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = type; o.frequency.value = f;
        g.gain.setValueAtTime(v, actx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + d);
        o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime + d);
      } catch (e) {}
    };

    // n, m - Kladni membrana modlari; p - faza (gradus); sec - bosqich vaqti
    const LEVELS = [
      { name: "1-bosqich: Asosiy Kladni Xoch Modasi", tn: 2, tm: 1, tp: 0, sn: 1, sm: 3, sp: 0, sec: 45 },
      { name: "2-bosqich: Simmetrik Yulduz Rezonansi", tn: 3, tm: 1, tp: 90, sn: 1, sm: 2, sp: 0, sec: 45 },
      { name: "3-bosqich: Kvant Kristall Panjarasi", tn: 4, tm: 2, tp: 180, sn: 2, sm: 1, sp: 45, sec: 40 },
      { name: "4-bosqich: Yuqori Garmonik Labirint", tn: 5, tm: 2, tp: 135, sn: 2, sm: 4, sp: 0, sec: 40 },
      { name: "5-bosqich: Oltin Kesim Akustik Qulfi", tn: 5, tm: 3, tp: 270, sn: 1, sm: 5, sp: 90, sec: 35 }
    ];

    const cnv = el('canvas', { class: 'chl-cnv', width: '860', height: '520' });
    const ctx = cnv.getContext('2d');

    const sel = el('select', { class: 'chl-btn', style: 'background:#0f172a;text-align:left;flex:2.5;' });
    LEVELS.forEach((l, i) => sel.appendChild(el('option', { value: String(i), text: l.name })));
    const btnHelp = el('button', { type: 'button', class: 'chl-btn', text: '❓ Qoidalar' });

    const helpBox = el('div', { class: 'chl-help' }, [
      el('div', { text: '• Maqsad: O‘ngdagi Kladni plitasida qum zarralarini shunday tebratingki, yashil naqsh qizil ETALON chiziqlar ustiga 96%+ tushsin.' }),
      el('div', { text: '• Boshqaruv: n-moda, m-moda va Fazani (+/- tugmalar yoki slayder bilan) vaqt tugashidan oldin moslang.' })
    ]);
    btnHelp.onclick = () => {
      const open = helpBox.style.display === 'block';
      helpBox.style.display = open ? 'none' : 'block';
      btnHelp.classList.toggle('active', !open);
    };

    const lblTime = el('div', { style: 'font-weight:700;color:#fbbf24;', text: '⏱ Vaqt: 45s | Ball: 0' });
    const lblMatch = el('div', { style: 'font-family:monospace;font-size:1.05em;color:#34d399;font-weight:700;', text: 'Rezonans mosligi: 0%' });

    function makeStepper(title, min, max, step, val) {
      const lbl = el('span', { style: 'font-family:monospace;color:#38bdf8;font-weight:700;', text: String(val) });
      const inp = el('input', { type: 'range', class: 'chl-sl', min: String(min), max: String(max), step: String(step), value: String(val) });
      const bMinus = el('button', { type: 'button', class: 'chl-step', text: '−' });
      const bPlus = el('button', { type: 'button', class: 'chl-step', text: '+' });
      const box = el('div', { style: 'margin-top:6px;' }, [
        el('div', { style: 'display:flex;justify-content:space-between;margin-bottom:2px;' }, [el('span', { text: title }), lbl]),
        el('div', { class: 'chl-row' }, [bMinus, inp, bPlus])
      ]);
      return { box, inp, lbl, bMinus, bPlus };
    }

    const ctrlN = makeStepper('1-Garmonika (n-moda):', 1, 6, 1, 1);
    const ctrlM = makeStepper('2-Garmonika (m-moda):', 1, 6, 1, 3);
    const ctrlP = makeStepper('Faza siljishi (φ°):', 0, 315, 45, 0);

    const btnReset = el('button', { type: 'button', class: 'chl-btn', text: '↺ Qayta' });
    const btnSound = el('button', { type: 'button', class: 'chl-btn active', text: '🔊 Ovoz' });

    const side = el('div', { class: 'chl-side' }, [
      el('div', { class: 'chl-box' }, [el('div', { class: 'chl-row' }, [sel, btnHelp]), el('div', { style: 'margin-top:6px;' }, [lblTime]), lblMatch]),
      helpBox,
      el('div', { class: 'chl-box' }, [ctrlN.box, ctrlM.box, ctrlP.box]),
      el('div', { class: 'chl-row' }, [btnReset, btnSound])
    ]);

    host.appendChild(el('div', { class: 'chl-grid' }, [el('div', { class: 'chl-stage' }, [cnv]), side]));
    // Kladni plitasi ustidagi 850 ta akustik qum zarrasi (u, v ∈ [-1, 1])
    const SAND_COUNT = 850;
    const sand = Array.from({ length: SAND_COUNT }, () => ({
      u: Math.random() * 2 - 1,
      v: Math.random() * 2 - 1
    }));

    const st = {
      idx: 0,
      n: 1,
      m: 3,
      p: 0,
      timeLeft: 45,
      score: 0,
      won: false,
      lost: false,
      holdSec: 0,
      phaseAnim: 0
    };

    // Haqiqiy Kladni membrana to'lqin tenglamasi: Z(u, v) = 0 tugun chiziqlari
    function chladniZ(u, v, n, m, deg) {
      const phi = (deg * Math.PI) / 180;
      const a = Math.cos(n * Math.PI * u) * Math.cos(m * Math.PI * v);
      const b = Math.cos(m * Math.PI * u) * Math.cos(n * Math.PI * v);
      return a * Math.cos(phi * 0.5) - b * Math.sin(phi * 0.5 + Math.PI / 4);
    }

    function calcMatchPercent() {
      const lv = LEVELS[st.idx];
      // Modalar simmetrik (n, m) yoki (m, n) bo'lishi ham mumkinligini hisobga olish
      const directMatch = (st.n === lv.tn && st.m === lv.tm);
      const swapMatch = (st.n === lv.tm && st.m === lv.tn);
      if (directMatch && st.p === lv.tp) return 100;

      let err = 0;
      for (let i = -8; i <= 8; i += 2) {
        for (let j = -8; j <= 8; j += 2) {
          const u = i / 8, v = j / 8;
          const z1 = Math.abs(chladniZ(u, v, lv.tn, lv.tm, lv.tp));
          const z2 = Math.abs(chladniZ(u, v, st.n, st.m, st.p));
          err += Math.abs(z1 - z2);
        }
      }
      const raw = Math.max(0, Math.min(95, Math.round(100 - err * 1.45)));
      return (directMatch || swapMatch) ? Math.max(raw, 72) : raw;
    }

    function updateSand(dt) {
      const step = 0.015;
      for (const s of sand) {
        const z = chladniZ(s.u, s.v, st.n, st.m, st.p);
        const amp = Math.abs(z);
        if (amp > 0.04) {
          // Zarracha tebranish tuguni (Z = 0) tomon gradient bo'ylab siljiydi
          const gx = (Math.abs(chladniZ(s.u + step, s.v, st.n, st.m, st.p)) - amp) / step;
          const gy = (Math.abs(chladniZ(s.u, s.v + step, st.n, st.m, st.p)) - amp) / step;
          const mag = Math.hypot(gx, gy) || 1;
          s.u -= (gx / mag) * amp * 1.65 * dt + (Math.random() - 0.5) * 0.08 * amp;
          s.v -= (gy / mag) * amp * 1.65 * dt + (Math.random() - 0.5) * 0.08 * amp;
        } else {
          // Tugun chizig'ida mikro-tebranish
          s.u += (Math.random() - 0.5) * 0.006;
          s.v += (Math.random() - 0.5) * 0.006;
        }
        if (s.u < -0.98 || s.u > 0.98 || s.v < -0.98 || s.v > 0.98) {
          s.u = Math.random() * 1.9 - 0.95;
          s.v = Math.random() * 1.9 - 0.95;
        }
      }
    }

    function draw() {
      const w = cnv.width, h = cnv.height, lv = LEVELS[st.idx];
      ctx.fillStyle = '#04070f';
      ctx.fillRect(0, 0, w, h);

      // 1. CHAP YUQORI: Jonli Turgun To'lqin Interferensiyasi
      const wx = 24, wy = 24, ww = 330, wh = 215;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
      ctx.lineWidth = 1.5;
      ctx.fillRect(wx, wy, ww, wh); ctx.strokeRect(wx, wy, ww, wh);

      ctx.fillStyle = '#94a3b8'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('TURGUN TO‘LQIN INTERFERENSIYASI', wx + 12, wy + 20);

      const midWaveY = wy + wh * 0.56;
      ctx.strokeStyle = 'rgba(148,163,184,0.25)';
      ctx.beginPath(); ctx.moveTo(wx + 12, midWaveY); ctx.lineTo(wx + ww - 12, midWaveY); ctx.stroke();

      // Etalon to'lqin (Qizil)
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.75)'; ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const u = i / 100;
        const px = wx + 14 + u * (ww - 28);
        const yVal = Math.sin(lv.tn * Math.PI * u) * Math.cos(lv.tm * Math.PI * u + (lv.tp * Math.PI) / 180) * Math.cos(st.phaseAnim * 4);
        const py = midWaveY - yVal * 68;
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.stroke();

      // O'yinchi to'lqini (Yashil-ko'k)
      ctx.strokeStyle = '#10b981'; ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const u = i / 100;
        const px = wx + 14 + u * (ww - 28);
        const yVal = Math.sin(st.n * Math.PI * u) * Math.cos(st.m * Math.PI * u + (st.p * Math.PI) / 180) * Math.cos(st.phaseAnim * 4);
        const py = midWaveY - yVal * 68;
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.stroke();

      // 2. CHAP PASTKI: Furye Garmonikalar Spektri (FFT Ustunlari)
      const fx = 24, fy = 256, fw = 330, fh = 240;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.25)';
      ctx.fillRect(fx, fy, fw, fh); ctx.strokeRect(fx, fy, fw, fh);

      ctx.fillStyle = '#94a3b8';
      ctx.fillText('FURYE SPEKTR ANALIZATORI (HARMONIKALAR)', fx + 12, fy + 20);

      for (let k = 1; k <= 6; k++) {
        const bx = fx + 24 + (k - 1) * 48;
        const baseLine = fy + fh - 28;
        const targetAmp = (k === lv.tn || k === lv.tm) ? (k === lv.tn && k === lv.tm ? 145 : 115) : 18;
        const userAmp = (k === st.n || k === st.m) ? (k === st.n && k === st.m ? 145 : 115) : 18 + Math.sin(st.phaseAnim * 6 + k) * 5;

        // Etalon ustuni (Qizil kontur)
        ctx.strokeStyle = '#f43f5e'; ctx.lineWidth = 2;
        ctx.strokeRect(bx, baseLine - targetAmp, 28, targetAmp);

        // O'yinchi ustuni (Yashil to'ldirilgan)
        ctx.fillStyle = (k === lv.tn || k === lv.tm) && (k === st.n || k === st.m) ? 'rgba(16,185,129,0.75)' : 'rgba(56,189,248,0.6)';
        ctx.fillRect(bx + 3, baseLine - userAmp, 22, userAmp);

        ctx.fillStyle = '#cbd5e1'; ctx.textAlign = 'center';
        ctx.fillText(`${k}f₀`, bx + 14, baseLine + 15);
      }

      // 3. O'NG KATTA MAYDON: 2D AKUSTIK KLADNI PLITASI (CYMATICS)
      const px0 = 376, py0 = 24, pSize = 460;
      ctx.fillStyle = '#070c18';
      ctx.strokeStyle = st.won ? '#10b981' : '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.fillRect(px0, py0, pSize, pSize);
      ctx.strokeRect(px0, py0, pSize, pSize);

      // Etalon Kladni tugun chiziqlari (Qizil nurlanish)
      ctx.fillStyle = 'rgba(244, 63, 94, 0.36)';
      const stepG = 0.032;
      for (let u = -0.96; u <= 0.96; u += stepG) {
        for (let v = -0.96; v <= 0.96; v += stepG) {
          if (Math.abs(chladniZ(u, v, lv.tn, lv.tm, lv.tp)) < 0.055) {
            const sx = px0 + (u + 1) * 0.5 * pSize;
            const sy = py0 + (v + 1) * 0.5 * pSize;
            ctx.fillRect(sx - 2, sy - 2, 4, 4);
          }
        }
      }

      // Jonli qum zarralari (Oltin-yashil)
      ctx.fillStyle = st.won ? '#4ade80' : '#fde047';
      for (const s of sand) {
        const sx = px0 + (s.u + 1) * 0.5 * pSize;
        const sy = py0 + (s.v + 1) * 0.5 * pSize;
        ctx.fillRect(sx - 1.5, sy - 1.5, 3, 3);
      }

      ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('AKUSTIK KLADNI MEMBRANASI (Qizil: Etalon | Oltin: Qum zarralari)', px0 + 12, py0 + 20);

      // G'alaba yoki Vaqt tugashi banneri
      if (st.won || st.lost) {
        ctx.fillStyle = 'rgba(4, 7, 15, 0.84)';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = st.won ? '#10b981' : '#ef4444';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          st.won
            ? `🔓 AKUSTIK QULF OCHILDI! (+${Math.ceil(st.timeLeft * 10)} ball) — Keyingi bosqich uchun bosing`
            : '⏱ VAQT TUGADI! REZONANS UZILDI — Qayta urinish uchun bosing',
          w / 2,
          h / 2
        );
      }
    }
    function syncControls() {
      ctrlN.inp.value = String(st.n);
      ctrlN.lbl.textContent = `${st.n}f₀`;
      ctrlM.inp.value = String(st.m);
      ctrlM.lbl.textContent = `${st.m}f₀`;
      ctrlP.inp.value = String(st.p);
      ctrlP.lbl.textContent = `${st.p}°`;
    }

    function scatterSand() {
      for (const s of sand) {
        s.u += (Math.random() - 0.5) * 0.45;
        s.v += (Math.random() - 0.5) * 0.45;
        s.u = Math.max(-0.95, Math.min(0.95, s.u));
        s.v = Math.max(-0.95, Math.min(0.95, s.v));
      }
    }

    function loadLevel(i) {
      st.idx = (i + LEVELS.length) % LEVELS.length;
      sel.value = String(st.idx);
      const lv = LEVELS[st.idx];
      st.n = lv.sn;
      st.m = lv.sm;
      st.p = lv.sp;
      st.timeLeft = lv.sec;
      st.won = false;
      st.lost = false;
      st.holdSec = 0;
      for (const s of sand) {
        s.u = Math.random() * 1.9 - 0.95;
        s.v = Math.random() * 1.9 - 0.95;
      }
      syncControls();
    }

    function bindStepper(ctrl, key, min, max, step) {
      const apply = val => {
        if (st.won || st.lost) return;
        const clamped = Math.max(min, Math.min(max, val));
        if (st[key] !== clamped) {
          st[key] = clamped;
          syncControls();
          scatterSand();
          beep(180 + st.n * 55 + st.m * 45, 0.11, 0.05, 'triangle');
        }
      };
      ctrl.inp.oninput = () => apply(Number(ctrl.inp.value));
      ctrl.bMinus.onclick = () => apply(st[key] - step);
      ctrl.bPlus.onclick = () => apply(st[key] + step);
    }

    bindStepper(ctrlN, 'n', 1, 6, 1);
    bindStepper(ctrlM, 'm', 1, 6, 1);
    bindStepper(ctrlP, 'p', 0, 315, 45);

    cnv.onclick = () => {
      if (st.won) loadLevel(st.idx + 1);
      else if (st.lost) loadLevel(st.idx);
    };
    sel.onchange = () => loadLevel(Number(sel.value));
    btnReset.onclick = () => loadLevel(st.idx);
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
      st.phaseAnim += dt;

      updateSand(dt);

      if (!st.won && !st.lost) {
        st.timeLeft -= dt;
        if (st.timeLeft <= 0) {
          st.timeLeft = 0;
          st.lost = true;
          beep(110, 0.45, 0.13, 'sawtooth');
        }

        const match = calcMatchPercent();
        lblTime.textContent = `⏱ Vaqt: ${Math.ceil(st.timeLeft)}s | Ball: ${st.score}`;

        if (match >= 96) {
          st.holdSec += dt;
          lblMatch.textContent = `Rezonans mosligi: ${match}% (Qulflanmoqda...)`;
          if (st.holdSec >= 0.65) {
            st.won = true;
            st.score += Math.ceil(st.timeLeft * 10);
            lblTime.textContent = `⏱ Vaqt: ${Math.ceil(st.timeLeft)}s | Ball: ${st.score}`;
            lblMatch.textContent = `Rezonans mosligi: 100% — OCHILDI!`;
            beep(523.25, 0.25, 0.09);
            setTimeout(() => beep(659.25, 0.25, 0.09), 110);
            setTimeout(() => beep(783.99, 0.38, 0.09), 220);
          }
        } else {
          st.holdSec = 0;
          lblMatch.textContent = `Rezonans mosligi: ${match}%`;
        }
      }

      draw();
      requestAnimationFrame(loop);
    }

    loadLevel(0);
    requestAnimationFrame(loop);
  }
};
