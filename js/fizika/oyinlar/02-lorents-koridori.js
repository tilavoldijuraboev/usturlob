window.CURRENT_TOPIC = {
  headerTitle: "⚡ Lorents Koridori — Relativistik Parvoz",
  content: String.raw`
<style>
  .lor-wrap { max-width: 1120px; margin: 0 auto; user-select: none; }
  .lor-grid { display: grid; grid-template-columns: 2.3fr 1fr; gap: 14px; align-items: stretch; }
  .lor-stage { position: relative; border-radius: 14px; overflow: hidden; border: 1px solid rgba(168,85,247,0.4); background: #030712; box-shadow: 0 10px 30px rgba(0,0,0,0.45); }
  .lor-canvas { display: block; width: 100%; height: 100%; touch-action: none; cursor: ns-resize; }
  .lor-side { display: flex; flex-direction: column; justify-content: space-between; gap: 9px; padding: 13px; border-radius: 14px; background: #0f172a; border: 1px solid rgba(168,85,247,0.3); color: #e2e8f0; font-size: 0.87em; }
  .lor-box { padding: 9px 10px; border-radius: 10px; background: rgba(30,41,59,0.78); border: 1px solid rgba(148,163,184,0.2); }
  .lor-row { display: flex; gap: 6px; align-items: center; }
  .lor-btn { flex: 1; padding: 7px 9px; border-radius: 8px; border: 1px solid rgba(168,85,247,0.45); background: rgba(147,51,234,0.16); color: #e9d5ff; cursor: pointer; font-weight: 600; font-size: 0.86em; transition: 0.15s; text-align: center; }
  .lor-btn:hover, .lor-btn.active { background: #7e22ce; color: #fff; border-color: #c084fc; }
  .lor-accel { width: 100%; padding: 12px; border-radius: 10px; border: none; background: linear-gradient(135deg, #3b82f6, #7e22ce); color: #fff; font-weight: 800; font-size: 0.98em; cursor: pointer; box-shadow: 0 4px 16px rgba(126,34,206,0.45); touch-action: none; }
  .lor-accel:active { transform: scale(0.98); background: linear-gradient(135deg, #2563eb, #6b21a8); }
  .lor-modal { position: absolute; inset: 0; background: rgba(3,7,18,0.9); backdrop-filter: blur(4px); display: none; flex-direction: column; justify-content: center; align-items: center; padding: 22px; color: #f1f5f9; z-index: 10; }
  .lor-modal-card { max-width: 480px; background: #0f172a; border: 1px solid #a855f7; border-radius: 14px; padding: 20px; line-height: 1.6; }
  @media (max-width: 860px) { .lor-grid { grid-template-columns: 1fr; } }
</style>
<div id="lor-game-root" class="lor-wrap"></div>
`,
  onRender(root) {
    const host = root.querySelector('#lor-game-root');
    if (!host) return;

    function el(tag, attrs = {}, children = []) {
      const n = document.createElement(tag);
      for (const [k, v] of Object.entries(attrs)) {
        if (k === 'class') n.className = v;
        else if (k === 'text') n.textContent = v;
        else if (k === 'style') n.style.cssText = v;
        else n.setAttribute(k, v);
      }
      children.forEach(c => n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c));
      return n;
    }

    let soundOn = true, audioCtx = null;
    function playTone(freq, type, dur, vol = 0.08, slideTo = null) {
      if (!soundOn) return;
      try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, audioCtx.currentTime + dur);
        gain.gain.setValueAtTime(vol, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
        osc.connect(gain); gain.connect(audioCtx.destination);
        osc.start(); osc.stop(audioCtx.currentTime + dur);
      } catch (e) {}
    }
    // 5 ta relativistik koridor bosqichi
    const LEVELS = [
      {
        name: "1-bosqich: Lorents Qisqarishi (L = L₀/γ)",
        length: 2600, baseBeta: 0.25,
        gates: [
          { x: 750, gapY: 260, gapH: 130, period: 3.4, phase: 0, openRatio: 0.42 },
          { x: 1450, gapY: 180, gapH: 120, period: 3.0, phase: 1.2, openRatio: 0.38 },
          { x: 2150, gapY: 340, gapH: 115, period: 2.8, phase: 2.1, openRatio: 0.35 }
        ],
        crystals: [{ x: 520, y: 260 }, { x: 1100, y: 200 }, { x: 1800, y: 310 }]
      },
      {
        name: "2-bosqich: Tezkor Impuls Darvozalari",
        length: 3100, baseBeta: 0.30,
        gates: [
          { x: 700, gapY: 160, gapH: 115, period: 2.5, phase: 0.3, openRatio: 0.34 },
          { x: 1350, gapY: 360, gapH: 115, period: 2.4, phase: 1.5, openRatio: 0.32 },
          { x: 2000, gapY: 260, gapH: 110, period: 2.2, phase: 0.8, openRatio: 0.30 },
          { x: 2650, gapY: 190, gapH: 110, period: 2.1, phase: 2.0, openRatio: 0.28 }
        ],
        crystals: [{ x: 1020, y: 260 }, { x: 1680, y: 310 }, { x: 2350, y: 210 }]
      },
      {
        name: "3-bosqich: Kvant Tunnel (γ > 2.5 talab etiladi)",
        length: 3400, baseBeta: 0.35,
        gates: [
          { x: 780, gapY: 270, gapH: 110, period: 2.0, phase: 0, openRatio: 0.27 },
          { x: 1500, gapY: 150, gapH: 105, period: 1.9, phase: 1.0, openRatio: 0.25 },
          { x: 2220, gapY: 380, gapH: 105, period: 1.8, phase: 2.2, openRatio: 0.24 },
          { x: 2950, gapY: 260, gapH: 100, period: 1.7, phase: 0.5, openRatio: 0.22 }
        ],
        crystals: [{ x: 1140, y: 200 }, { x: 1860, y: 290 }, { x: 2600, y: 320 }]
      },
      {
        name: "4-bosqich: Egizaklar Paradoksi Trassasi",
        length: 3800, baseBeta: 0.30,
        gates: [
          { x: 720, gapY: 370, gapH: 105, period: 1.8, phase: 0.4, openRatio: 0.25 },
          { x: 1400, gapY: 150, gapH: 105, period: 1.8, phase: 1.8, openRatio: 0.24 },
          { x: 2100, gapY: 270, gapH: 100, period: 1.7, phase: 0.9, openRatio: 0.23 },
          { x: 2800, gapY: 160, gapH: 100, period: 1.6, phase: 2.4, openRatio: 0.22 },
          { x: 3420, gapY: 360, gapH: 100, period: 1.6, phase: 1.1, openRatio: 0.21 }
        ],
        crystals: [{ x: 1060, y: 260 }, { x: 2450, y: 200 }, { x: 3120, y: 280 }]
      }
    ];

    // Chap ustun: Kosmos koridori va Qoidalar oynasi
    const canvas = el('canvas', { class: 'lor-canvas', width: '860', height: '540' });
    const ctx = canvas.getContext('2d');

    const btnCloseHelp = el('button', { type: 'button', class: 'lor-btn active', style: 'margin-top:14px;width:100%;', text: 'Tushunarli, parvozni boshlash' });
    const modalHelp = el('div', { class: 'lor-modal' }, [
      el('div', { class: 'lor-modal-card' }, [
        el('h3', { style: 'margin:0 0 10px;color:#c084fc;', text: '⚡ Lorents Koridori — Relativistik Qoidalar' }),
        el('p', { style: 'margin:6px 0;', text: '1. Muammo: Lazer darvozalar juda qisqa muddatga ochiladi. Oddiy tezlikda kemangiz uzunligi (L₀) darvozadan to‘liq o‘tishga ulgurmaydi.' }),
        el('p', { style: 'margin:6px 0;', text: '2. Lorents qisqarishi: "⚡ TEZLANISH (v → c)" tugmasini bosib turing (yoki Space / →). Tezlik yorug‘lik tezligiga yaqinlashganda kemangiz bo‘ylama o‘lchami qisqaradi (L = L₀/γ) va darvozadan o‘ta oladi!' }),
        el('p', { style: 'margin:6px 0;', text: '3. Boshqaruv: Kemani yuqoriga/pastga siljitish uchun ekran ustida barmoq/sichqonchani suring (yoki ↑ / ↓ klavishlari).' }),
        el('p', { style: 'margin:6px 0;', text: '4. Vaqt sekinlashishi: Yuqori tezlikda "Kema soati" "Yer soati"dan sekinroq yurishini kuzating.' }),
        btnCloseHelp
      ])
    ]);
    const stage = el('div', { class: 'lor-stage' }, [canvas, modalHelp]);

    // O'ng ustun: Boshqaruv va Relativistik Telemetriya paneli
    const levelSel = el('select', { class: 'lor-btn', style: 'background:#0f172a;text-align:left;flex:3;' });
    LEVELS.forEach((lv, i) => levelSel.appendChild(el('option', { value: String(i), text: lv.name })));
    const btnHelp = el('button', { type: 'button', class: 'lor-btn', style: 'flex:1;', text: '❓ Qoidalar' });

    const lblBeta = el('div', { style: 'font-family:monospace;font-weight:700;color:#38bdf8;', text: 'Tezlik (v): 0.25 c' });
    const lblGamma = el('div', { style: 'font-family:monospace;', text: 'Lorents omili (γ): 1.03' });
    const lblLen = el('div', { style: 'font-family:monospace;', text: 'Kema uzunligi (L): 116 m (97%)' });
    const lblClocks = el('div', { style: 'font-family:monospace;color:#fbbf24;margin-top:4px;', text: 'Yer: 0.0s | Kema: 0.0s' });
    const lblCrystals = el('div', { style: 'font-weight:700;color:#c084fc;', text: '💎 Kristallar: 0 / 3' });

    const btnAccel = el('button', { type: 'button', class: 'lor-accel', text: '⚡ TEZLANISH (v → 0.96c)' });
    const btnUp = el('button', { type: 'button', class: 'lor-btn', text: '▲ Yuqoriga' });
    const btnDown = el('button', { type: 'button', class: 'lor-btn', text: '▼ Pastga' });
    const btnReset = el('button', { type: 'button', class: 'lor-btn', text: '↺ Qayta' });
    const btnSound = el('button', { type: 'button', class: 'lor-btn active', text: '🔊 Ovoz' });

    const sidePanel = el('div', { class: 'lor-side' }, [
      el('div', { class: 'lor-box' }, [
        el('div', { class: 'lor-row' }, [levelSel, btnHelp]),
        el('div', { style: 'margin-top:8px;' }, [lblCrystals])
      ]),
      el('div', { class: 'lor-box' }, [
        el('div', { style: 'font-weight:600;color:#94a3b8;margin-bottom:4px;', text: 'Relativistik Parametrlar:' }),
        lblBeta, lblGamma, lblLen, lblClocks
      ]),
      btnAccel,
      el('div', { class: 'lor-row' }, [btnUp, btnDown]),
      el('div', { class: 'lor-row' }, [btnReset, btnSound])
    ]);

    host.appendChild(el('div', { class: 'lor-grid' }, [stage, sidePanel]));
    // 3D chuqurlik yulduzlari (Doppler Blue-Shift / Red-Shift effekti uchun)
    const stars3D = Array.from({ length: 120 }, () => ({
      x: Math.random() * 860,
      y: Math.random() * 540,
      z: Math.random() * 2.5 + 0.5
    }));

    const st = {
      lvlIdx: 0,
      earthTime: 0,
      shipTime: 0,
      dist: 0,
      shipY: 270,
      targetY: 270,
      beta: 0.25,
      accelerating: false,
      won: false,
      crashed: false,
      gates: [],
      crystals: [],
      particles: []
    };

    const BASE_SHIP_LEN = 120; // Tinchi holatdagi uzunlik L₀ (piksel)

    function loadLevel(idx) {
      st.lvlIdx = (idx + LEVELS.length) % LEVELS.length;
      levelSel.value = String(st.lvlIdx);
      const lv = LEVELS[st.lvlIdx];
      st.earthTime = 0; st.shipTime = 0; st.dist = 0;
      st.shipY = 270; st.targetY = 270; st.beta = lv.baseBeta;
      st.accelerating = false; st.won = false; st.crashed = false;
      st.gates = lv.gates.map(g => ({ ...g }));
      st.crystals = lv.crystals.map(c => ({ ...c, collected: false }));
      st.particles = [];
      lblCrystals.textContent = `💎 Kristallar: 0 / ${st.crystals.length}`;
    }

    function spawnBurst(x, y, color, count = 24) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * 6.283, sp = 50 + Math.random() * 170;
        st.particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, color });
      }
    }

    // Relativistik kema chizish (L = L₀ / γ bo'yicha real qisqaradi)
    function drawRelativisticShip(cx, cy, curLen, gamma, beta) {
      ctx.save();
      ctx.translate(cx, cy);
      const scaleX = curLen / BASE_SHIP_LEN;
      ctx.scale(scaleX, 1);

      // Cherenkov / Relativistik plazma nurlanishi
      const flame = 22 + beta * 55 + Math.random() * 12;
      const fg = ctx.createLinearGradient(-55, 0, -55 - flame, 0);
      fg.addColorStop(0, '#ffffff');
      fg.addColorStop(0.35, beta > 0.7 ? '#818cf8' : '#38bdf8');
      fg.addColorStop(1, 'transparent');
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.moveTo(-54, -9); ctx.lineTo(-55 - flame, 0); ctx.lineTo(-54, 9);
      ctx.closePath(); ctx.fill();

      // Qanotlar
      ctx.fillStyle = '#7e22ce';
      ctx.beginPath(); ctx.moveTo(-15, -10); ctx.lineTo(-56, -24); ctx.lineTo(-48, -8); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-15, 10); ctx.lineTo(-56, 24); ctx.lineTo(-48, 8); ctx.closePath(); ctx.fill();

      // Asosiy korpus (uzunligi BASE_SHIP_LEN = 120 px)
      const bg = ctx.createLinearGradient(0, -13, 0, 13);
      bg.addColorStop(0, '#f8fafc'); bg.addColorStop(0.5, '#cbd5e1'); bg.addColorStop(1, '#475569');
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.moveTo(60, 0);
      ctx.quadraticCurveTo(25, -15, -54, -11);
      ctx.lineTo(-54, 11);
      ctx.quadraticCurveTo(25, 15, 60, 0);
      ctx.closePath();
      ctx.fill();

      // Oldingi zarba to'lqini (Blue-shift qalqoni)
      if (beta > 0.65) {
        ctx.strokeStyle = `rgba(129, 140, 248, ${(beta - 0.6) * 2})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(46, 0, 22, -1.1, 1.1);
        ctx.stroke();
      }

      // Kabina oynasi
      ctx.fillStyle = '#0284c7'; ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(16, 0, 14, 5, 0, 0, 6.283); ctx.fill(); ctx.stroke();

      ctx.restore();

      // Kema ustida jonli L o'lchov chizig'i
      const x1 = cx - curLen / 2, x2 = cx + curLen / 2, ly = cy - 28;
      ctx.strokeStyle = '#c084fc'; ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x1, ly - 4); ctx.lineTo(x1, ly + 4);
      ctx.moveTo(x1, ly); ctx.lineTo(x2, ly);
      ctx.moveTo(x2, ly - 4); ctx.lineTo(x2, ly + 4);
      ctx.stroke();
      ctx.fillStyle = '#e9d5ff'; ctx.font = 'bold 11px monospace'; ctx.textAlign = 'center';
      ctx.fillText(`L = ${(curLen).toFixed(0)} m`, cx, ly - 6);
    }
    const SHIP_SCREEN_X = 180;

    function update(dt) {
      const lv = LEVELS[st.lvlIdx];
      st.particles = st.particles.filter(p => {
        p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt * 1.8;
        return p.life > 0;
      });

      if (st.won || st.crashed) return;

      // Tezlik (beta = v/c) o'zgarishi
      const targetBeta = st.accelerating ? 0.965 : lv.baseBeta;
      st.beta += (targetBeta - st.beta) * Math.min(1, dt * 4.5);

      const gamma = 1 / Math.sqrt(1 - st.beta * st.beta);
      const curLen = BASE_SHIP_LEN / gamma;

      // Yer soati va Kema soati (t' = t / gamma)
      st.earthTime += dt;
      st.shipTime += dt / gamma;

      // Koridor bo'ylab siljish
      const speedPx = st.beta * 560;
      st.dist += speedPx * dt;

      // Kema vertikal harakati (silliq)
      st.shipY += (st.targetY - st.shipY) * Math.min(1, dt * 10);

      // Kvant kristallarni yig'ish
      for (const c of st.crystals) {
        if (c.collected) continue;
        const sx = SHIP_SCREEN_X + (c.x - st.dist);
        if (Math.abs(sx - SHIP_SCREEN_X) < curLen * 0.55 + 14 && Math.abs(c.y - st.shipY) < 26) {
          c.collected = true;
          spawnBurst(sx, c.y, '#c084fc', 22);
          playTone(620, 'sine', 0.22, 0.1, 1040);
          const got = st.crystals.filter(x => x.collected).length;
          lblCrystals.textContent = `💎 Kristallar: ${got} / ${st.crystals.length}`;
        }
      }

           // Lazer darvozalarni tekshirish
      const shipLeft = SHIP_SCREEN_X - curLen * 0.46;
      const shipRight = SHIP_SCREEN_X + curLen * 0.46;

      for (const g of st.gates) {
        const gx = SHIP_SCREEN_X + (g.x - st.dist);
        const cycle = ((st.earthTime + g.phase) % g.period) / g.period;
        const isOpen = cycle < g.openRatio;

        if (gx >= shipLeft && gx <= shipRight) {
          const inGap = Math.abs(st.shipY - g.gapY) < (g.gapH / 2 - 11);
          // Metall devorga urilsa YOKI lazer yoniq (!isOpen) paytda o'rtadan o'tsa -> halokat
          if (!inGap || !isOpen) {
            st.crashed = true;
            spawnBurst(SHIP_SCREEN_X, st.shipY, '#ef4444', 45);
            playTone(105, 'sawtooth', 0.5, 0.15, 35);
          }
        }
      }


        // Darvoza yopiq paytda kemaning biror qismi lazer chizig'ida bo'lsa
        if (!isOpen && gx >= shipLeft && gx <= shipRight) {
          const inGap = Math.abs(st.shipY - g.gapY) < (g.gapH / 2 - 11);
          if (!inGap) {
            st.crashed = true;
            spawnBurst(SHIP_SCREEN_X, st.shipY, '#ef4444', 45);
            playTone(105, 'sawtooth', 0.5, 0.15, 35);
          }
        }
      }

      // Finish chizig'i
      if (st.dist >= lv.length) {
        st.won = true;
        spawnBurst(SHIP_SCREEN_X, st.shipY, '#10b981', 50);
        playTone(440, 'triangle', 0.45, 0.14, 880);
      }

      // Telemetriya yangilash
      lblBeta.textContent = `Tezlik (v): ${st.beta.toFixed(2)} c`;
      lblGamma.textContent = `Lorents omili (γ): ${gamma.toFixed(2)}`;
      lblLen.textContent = `Kema uzunligi (L): ${curLen.toFixed(0)} m (${Math.round(100 / gamma)}%)`;
      lblClocks.textContent = `Yer: ${st.earthTime.toFixed(1)}s | Kema: ${st.shipTime.toFixed(1)}s`;
    }

    function draw() {
      const w = canvas.width, h = canvas.height, lv = LEVELS[st.lvlIdx];
      const gamma = 1 / Math.sqrt(1 - st.beta * st.beta);
      const curLen = BASE_SHIP_LEN / gamma;

      ctx.fillStyle = '#030712';
      ctx.fillRect(0, 0, w, h);

      // Doppler effekti bilan yulduzlar (yuqori tezlikda ko'k-binafsha chiziqlar)
      const streak = st.beta * 38;
      for (const s of stars3D) {
        s.x -= (45 + st.beta * 480) * s.z * 0.016;
        if (s.x < -50) { s.x = w + 20; s.y = Math.random() * h; }
        ctx.strokeStyle = st.beta > 0.65 ? 'rgba(129, 140, 248, 0.7)' : 'rgba(226, 232, 240, 0.55)';
        ctx.lineWidth = s.z * 0.8;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x + streak * s.z, s.y);
        ctx.stroke();
      }

      // Finish portal chizig'i
      const finX = SHIP_SCREEN_X + (lv.length - st.dist);
      if (finX < w + 60) {
        ctx.strokeStyle = '#10b981'; ctx.lineWidth = 4;
        ctx.setLineDash([10, 8]);
        ctx.beginPath(); ctx.moveTo(finX, 20); ctx.lineTo(finX, h - 20); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#6ee7b7'; ctx.font = 'bold 13px sans-serif';
        ctx.fillText('FINISH PORTALI', finX - 50, 38);
      }

      // Kvant kristallar
      for (const c of st.crystals) {
        if (c.collected) continue;
        const cx = SHIP_SCREEN_X + (c.x - st.dist);
        if (cx < -30 || cx > w + 30) continue;
        ctx.save();
        ctx.translate(cx, c.y);
        ctx.rotate(st.earthTime * 3);
        ctx.fillStyle = '#c084fc'; ctx.shadowColor = '#c084fc'; ctx.shadowBlur = 12;
        ctx.fillRect(-8, -8, 16, 16);
        ctx.restore();
      }

      // Lazer darvozalar va taymer indikatori
      for (const g of st.gates) {
        const gx = SHIP_SCREEN_X + (g.x - st.dist);
        if (gx < -40 || gx > w + 40) continue;
        const cycle = ((st.earthTime + g.phase) % g.period) / g.period;
        const isOpen = cycle < g.openRatio;
        const topEdge = g.gapY - g.gapH / 2;
        const botEdge = g.gapY + g.gapH / 2;

        // Doimiy metall ustunlar (tepa va pastki to'siq)
        ctx.fillStyle = '#334155';
        ctx.fillRect(gx - 7, 0, 14, topEdge);
        ctx.fillRect(gx - 7, botEdge, 14, h - botEdge);

        // O'rtadagi impuls lazer nuri
        if (!isOpen) {
          ctx.save();
          ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 5;
          ctx.shadowColor = '#ef4444'; ctx.shadowBlur = 14;
          ctx.beginPath(); ctx.moveTo(gx, topEdge); ctx.lineTo(gx, botEdge); ctx.stroke();
          ctx.restore();
        } else {
          ctx.strokeStyle = 'rgba(16, 185, 129, 0.35)'; ctx.lineWidth = 2;
          ctx.setLineDash([4, 4]);
          ctx.beginPath(); ctx.moveTo(gx, topEdge); ctx.lineTo(gx, botEdge); ctx.stroke();
          ctx.setLineDash([]);
        }

        // Darvoza ustida ochilish/yopilish sikl halqasi
        ctx.strokeStyle = isOpen ? '#10b981' : '#f59e0b';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(gx, topEdge - 16, 9, -Math.PI / 2, -Math.PI / 2 + (1 - cycle) * Math.PI * 2);
        ctx.stroke();
      }

      // Zarrachalar
      for (const p of st.particles) {
        ctx.globalAlpha = Math.max(0, p.life); ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.arc(p.x, p.y, 3, 0, 6.283); ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!st.crashed) drawRelativisticShip(SHIP_SCREEN_X, st.shipY, curLen, gamma, st.beta);

      if (st.won || st.crashed) {
        ctx.fillStyle = 'rgba(3,7,18,0.78)'; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = st.won ? '#10b981' : '#ef4444';
        ctx.font = 'bold 25px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(st.won ? 'KORIDOR ZABT ETILDI! (Keyingi bosqich uchun bosing)' : 'LAZERGA TEGDINGIZ! (Qayta urinish uchun bosing)', w / 2, h / 2);
      }
    }

    // Boshqaruv hodisalari (Sichqoncha, Sensorli ekran, Tugmalar, Klaviatura)
    function moveShipToClientY(clientY) {
      const rect = canvas.getBoundingClientRect();
      const y = ((clientY - rect.top) / rect.height) * canvas.height;
      st.targetY = Math.max(35, Math.min(canvas.height - 35, y));
    }

    canvas.addEventListener('mousedown', e => {
      if (st.won || st.crashed) { loadLevel(st.won ? st.lvlIdx + 1 : st.lvlIdx); return; }
      moveShipToClientY(e.clientY);
    });
    canvas.addEventListener('mousemove', e => { if (e.buttons === 1) moveShipToClientY(e.clientY); });
    canvas.addEventListener('touchstart', e => {
      if (st.won || st.crashed) { loadLevel(st.won ? st.lvlIdx + 1 : st.lvlIdx); return; }
      if (e.cancelable) e.preventDefault();
      if (e.touches[0]) moveShipToClientY(e.touches[0].clientY);
    }, { passive: false });
    canvas.addEventListener('touchmove', e => {
      if (e.cancelable) e.preventDefault();
      if (e.touches[0]) moveShipToClientY(e.touches[0].clientY);
    }, { passive: false });

    const setAccel = on => {
      st.accelerating = on;
      if (on && !st.won && !st.crashed) playTone(160, 'sawtooth', 0.25, 0.08, 480);
    };
    btnAccel.addEventListener('mousedown', () => setAccel(true));
    window.addEventListener('mouseup', () => setAccel(false));
    btnAccel.addEventListener('touchstart', e => { if (e.cancelable) e.preventDefault(); setAccel(true); }, { passive: false });
    window.addEventListener('touchend', () => setAccel(false));

    btnUp.onclick = () => { st.targetY = Math.max(35, st.targetY - 55); };
    btnDown.onclick = () => { st.targetY = Math.min(canvas.height - 35, st.targetY + 55); };
    btnHelp.onclick = () => { modalHelp.style.display = 'flex'; };
    btnCloseHelp.onclick = () => { modalHelp.style.display = 'none'; };
    btnReset.onclick = () => loadLevel(st.lvlIdx);
    btnSound.onclick = () => { soundOn = !soundOn; btnSound.textContent = soundOn ? '🔊 Ovoz' : '🔇 Ovoz'; btnSound.classList.toggle('active', soundOn); };
    levelSel.onchange = () => loadLevel(Number(levelSel.value));

    const onKeyDown = e => {
      if (!document.body.contains(canvas)) { window.removeEventListener('keydown', onKeyDown); return; }
      if (e.code === 'Space' || e.code === 'ArrowRight' || e.code === 'KeyD') { e.preventDefault(); setAccel(true); }
      if (e.code === 'ArrowUp' || e.code === 'KeyW') { e.preventDefault(); st.targetY = Math.max(35, st.targetY - 45); }
      if (e.code === 'ArrowDown' || e.code === 'KeyS') { e.preventDefault(); st.targetY = Math.min(canvas.height - 35, st.targetY + 45); }
      if (e.code === 'KeyR') loadLevel(st.lvlIdx);
    };
    const onKeyUp = e => {
      if (e.code === 'Space' || e.code === 'ArrowRight' || e.code === 'KeyD') setAccel(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    let lastT = performance.now();
    function loop(now) {
      if (!document.body.contains(canvas)) return;
      const dt = Math.min((now - lastT) / 1000, 0.05);
      lastT = now;
      update(dt);
      draw();
      requestAnimationFrame(loop);
    }

    loadLevel(0);
    requestAnimationFrame(loop);
  }
};
