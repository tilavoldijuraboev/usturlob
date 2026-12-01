window.CURRENT_TOPIC = {
  headerTitle: "🛸 Orbital Slingshot — Gravitatsion Manyovr",
  content: String.raw`
<style>
  .orb-wrap { max-width: 1120px; margin: 0 auto; user-select: none; }
  .orb-grid { display: grid; grid-template-columns: 2.3fr 1fr; gap: 14px; align-items: stretch; }
  .orb-stage { position: relative; border-radius: 14px; overflow: hidden; border: 1px solid rgba(56,189,248,0.35); background: #030712; box-shadow: 0 10px 30px rgba(0,0,0,0.4); }
  .orb-canvas { display: block; width: 100%; height: 100%; touch-action: none; cursor: crosshair; }
  .orb-side { display: flex; flex-direction: column; justify-content: space-between; gap: 10px; padding: 14px; border-radius: 14px; background: #0f172a; border: 1px solid rgba(56,189,248,0.28); color: #e2e8f0; font-size: 0.88em; }
  .orb-box { padding: 10px; border-radius: 10px; background: rgba(30,41,59,0.75); border: 1px solid rgba(148,163,184,0.2); }
  .orb-row { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }
  .orb-btn { flex: 1; padding: 7px 9px; border-radius: 8px; border: 1px solid rgba(56,189,248,0.45); background: rgba(2,132,199,0.14); color: #bae6fd; cursor: pointer; font-weight: 600; font-size: 0.88em; transition: 0.15s; text-align: center; }
  .orb-btn:hover { background: #0284c7; color: #fff; }
  .orb-btn.active { background: #0284c7; color: #fff; border-color: #38bdf8; }
  .orb-boost { width: 100%; padding: 11px; border-radius: 10px; border: none; background: linear-gradient(135deg, #f97316, #dc2626); color: #fff; font-weight: 800; font-size: 1em; cursor: pointer; box-shadow: 0 4px 15px rgba(249,115,22,0.4); transition: 0.15s; }
  .orb-boost:disabled { opacity: 0.45; cursor: not-allowed; box-shadow: none; }
  .orb-modal { position: absolute; inset: 0; background: rgba(3,7,18,0.88); backdrop-filter: blur(4px); display: none; flex-direction: column; justify-content: center; align-items: center; padding: 24px; color: #f1f5f9; text-align: left; z-index: 10; }
  .orb-modal-card { max-width: 480px; background: #0f172a; border: 1px solid #38bdf8; border-radius: 14px; padding: 20px; line-height: 1.6; }
  @media (max-width: 860px) { .orb-grid { grid-template-columns: 1fr; } }
</style>
<div id="orb-game-root" class="orb-wrap"></div>
`,
  onRender(root) {
    const host = root.querySelector('#orb-game-root');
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
    function playTone(freq, type, dur, vol = 0.09, slideTo = null) {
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
    // Osmon jismlari turlari (o'yinchi tanlay oladi)
    const BODY_TYPES = {
      earth: { label: '🌍 Yer', r: 40, mass: 7800, color: '#2563eb', glow: '#38bdf8' },
      jupiter: { label: '🪐 Yupiter', r: 50, mass: 11200, color: '#d97706', glow: '#fbbf24', ring: true },
      sun: { label: '☀️ Quyosh', r: 54, mass: 14500, color: '#f59e0b', glow: '#fef08a', isSun: true },
      blackhole: { label: '⚫ Qora tuynuk', r: 30, mass: 17500, color: '#000000', glow: '#f97316', blackHole: true }
    };

    const LEVELS = [
      {
        name: "1-bosqich: Birinchi Gravitatsion Egilish",
        ship: { x: 100, y: 270 }, goal: { x: 760, y: 270, r: 28 }, boostMax: 1,
        bodies: [{ x: 430, y: 270, type: 'earth' }],
        stars: [{ x: 430, y: 165 }, { x: 430, y: 375 }, { x: 610, y: 270 }]
      },
      {
        name: "2-bosqich: Sakkizsimon (∞) Trayektoriya",
        ship: { x: 90, y: 130 }, goal: { x: 770, y: 410, r: 26 }, boostMax: 1,
        bodies: [
          { x: 310, y: 215, type: 'earth' },
          { x: 560, y: 325, type: 'jupiter' }
        ],
        stars: [{ x: 310, y: 315 }, { x: 435, y: 270 }, { x: 560, y: 210 }]
      },
      {
        name: "3-bosqich: Harakatlanuvchi Sayyora Katapultasi",
        ship: { x: 95, y: 420 }, goal: { x: 765, y: 115, r: 26 }, boostMax: 2,
        bodies: [
          { x: 435, y: 270, type: 'jupiter', orbit: { cx: 435, cy: 270, rx: 0, ry: 115, speed: 1.35, phase: 0 } }
        ],
        stars: [{ x: 285, y: 270 }, { x: 435, y: 120 }, { x: 615, y: 175 }]
      },
      {
        name: "4-bosqich: Qo'shaloq Yulduz Tizimi",
        ship: { x: 85, y: 270 }, goal: { x: 780, y: 270, r: 25 }, boostMax: 2,
        bodies: [
          { x: 435, y: 270, type: 'sun', orbit: { cx: 435, cy: 270, rx: 115, ry: 115, speed: 1.15, phase: 0 } },
          { x: 435, y: 270, type: 'earth', orbit: { cx: 435, cy: 270, rx: 115, ry: 115, speed: 1.15, phase: Math.PI } }
        ],
        stars: [{ x: 245, y: 270 }, { x: 435, y: 270 }, { x: 635, y: 270 }]
      },
      {
        name: "5-bosqich: Qora Tuynuk Hodisalar Gorizonti",
        ship: { x: 95, y: 115 }, goal: { x: 770, y: 420, r: 25 }, boostMax: 2,
        bodies: [{ x: 435, y: 270, type: 'blackhole' }],
        stars: [{ x: 325, y: 165 }, { x: 545, y: 375 }, { x: 435, y: 405 }]
      },
      {
        name: "6-bosqich: Uch Jismli Gravitatsion Labirint",
        ship: { x: 85, y: 430 }, goal: { x: 780, y: 105, r: 24 }, boostMax: 2,
        bodies: [
          { x: 280, y: 330, type: 'earth' },
          { x: 460, y: 195, type: 'jupiter' },
          { x: 620, y: 350, type: 'sun' }
        ],
        stars: [{ x: 280, y: 220 }, { x: 460, y: 315 }, { x: 620, y: 230 }]
      }
    ];

    // Chap ustun: Kosmos ekrani va Qoidalar oynasi
    const canvas = el('canvas', { class: 'orb-canvas', width: '860', height: '540' });
    const ctx = canvas.getContext('2d');

    const btnCloseHelp = el('button', { type: 'button', class: 'orb-btn active', style: 'margin-top:14px;width:100%;', text: 'Tushunarli, o‘yinni boshlash' });
    const modalHelp = el('div', { class: 'orb-modal' }, [
      el('div', { class: 'orb-modal-card' }, [
        el('h3', { style: 'margin:0 0 10px;color:#38bdf8;', text: '🛸 Orbital Slingshot — O‘yin qoidalari' }),
        el('p', { style: 'margin:6px 0;', text: '1. Maqsad: Kosmik kemani sayyoralarga urmasdan yashil PORTAL ichiga kiriting.' }),
        el('p', { style: 'margin:6px 0;', text: '2. Uchirish: Kema ustidan bosib orqaga torting (kamon kabi) va qo‘yib yuboring. Yashil trayektoriya to‘g‘ri yo‘lni, qizil esa to‘qnashuvni bildiradi.' }),
        el('p', { style: 'margin:6px 0;', text: '3. Gravitatsion manyovr: Sayyora yaqinidan o‘tganda tortishish kuchi kemani buradi va tezlashtiradi.' }),
        el('p', { style: 'margin:6px 0;', text: '4. 🔥 BOOST: Parvoz vaqtida o‘ng paneldagi katta tugmani (yoki Space) bosib qo‘shimcha reaktiv impuls bering.' }),
        btnCloseHelp
      ])
    ]);
    const stage = el('div', { class: 'orb-stage' }, [canvas, modalHelp]);

    // O'ng ustun: Boshqaruv va Telemetriya paneli
    const levelSel = el('select', { class: 'orb-btn', style: 'background:#0f172a;text-align:left;flex:3;' });
    LEVELS.forEach((lv, i) => levelSel.appendChild(el('option', { value: String(i), text: lv.name })));
    const btnHelp = el('button', { type: 'button', class: 'orb-btn', style: 'flex:1;', text: '❓ Qoidalar' });

    const lblStars = el('div', { style: 'font-weight:700;color:#fbbf24;', text: '★ Yulduzlar: 0 / 3' });
    const lblVel = el('div', { style: 'font-family:monospace;', text: 'Tezlik (v): 0.0 km/s' });
    const lblEnergy = el('div', { style: 'font-family:monospace;', text: 'Energiya (E): 0.0 J' });

    const bodyBtns = {};
    const bodyRow = el('div', { class: 'orb-row', style: 'margin-top:6px;' });
    Object.entries(BODY_TYPES).forEach(([key, info]) => {
      const b = el('button', { type: 'button', class: 'orb-btn', text: info.label });
      bodyBtns[key] = b;
      bodyRow.appendChild(b);
    });

    const btnBoost = el('button', { type: 'button', class: 'orb-boost', text: '🔥 BOOST (1)' });
    const btnSlow = el('button', { type: 'button', class: 'orb-btn', text: '🐢 Slow-Mo' });
    const btnVec = el('button', { type: 'button', class: 'orb-btn active', text: '📐 Fg Vektor' });
    const btnReset = el('button', { type: 'button', class: 'orb-btn', text: '↺ Qayta' });
    const btnSound = el('button', { type: 'button', class: 'orb-btn active', text: '🔊 Ovoz' });

    const sidePanel = el('div', { class: 'orb-side' }, [
      el('div', { class: 'orb-box' }, [
        el('div', { class: 'orb-row' }, [levelSel, btnHelp]),
        el('div', { style: 'margin-top:8px;display:flex;justify-content:space-between;' }, [lblStars])
      ]),
      el('div', { class: 'orb-box' }, [
        el('div', { style: 'font-weight:600;color:#94a3b8;', text: 'Asosiy osmon jismini tanlang:' }),
        bodyRow
      ]),
      el('div', { class: 'orb-box' }, [
        el('div', { style: 'font-weight:600;color:#94a3b8;margin-bottom:4px;', text: 'Jonli Telemetriya:' }),
        lblVel,
        lblEnergy
      ]),
      btnBoost,
      el('div', { class: 'orb-row' }, [btnSlow, btnVec]),
      el('div', { class: 'orb-row' }, [btnReset, btnSound])
    ]);

    host.appendChild(el('div', { class: 'orb-grid' }, [stage, sidePanel]));
    const bgStars = Array.from({ length: 140 }, () => ({
      x: Math.random() * 860, y: Math.random() * 540,
      r: Math.random() * 1.6 + 0.4, a: Math.random() * 0.7 + 0.2
    }));

    const st = {
      lvlIdx: 0, selectedType: 'earth', time: 0,
      launched: false, won: false, crashed: false,
      showVec: true, slowMo: false, dragging: false, dragPos: { x: 0, y: 0 },
      ship: { x: 0, y: 0, vx: 0, vy: 0, angle: 0, boosts: 1 },
      bodies: [], stars: [], trail: [], particles: []
    };

    function syncBodyButtons() {
      Object.entries(bodyBtns).forEach(([k, btn]) => btn.classList.toggle('active', k === st.selectedType));
    }

       function applyBodyType(typeKey) {
      st.selectedType = typeKey;
      syncBodyButtons();
      if (st.bodies.length > 0) {
        const spec = BODY_TYPES[typeKey];
        const target = st.bodies[0];
        target.type = typeKey;
        target.label = spec.label;
        target.r = spec.r;
        target.mass = spec.mass;
        target.color = spec.color;
        target.glow = spec.glow;
        target.ring = Boolean(spec.ring);
        target.isSun = Boolean(spec.isSun);
        target.blackHole = Boolean(spec.blackHole);
      }
    }


    function loadLevel(idx) {
      st.lvlIdx = (idx + LEVELS.length) % LEVELS.length;
      levelSel.value = String(st.lvlIdx);
      const lv = LEVELS[st.lvlIdx];
      st.time = 0; st.launched = false; st.won = false; st.crashed = false;
      st.ship = { x: lv.ship.x, y: lv.ship.y, vx: 0, vy: 0, angle: 0, boosts: lv.boostMax };
      st.bodies = lv.bodies.map(b => {
        const spec = BODY_TYPES[b.type];
        return { ...b, ...spec, curX: b.x, curY: b.y };
      });
      st.selectedType = lv.bodies[0].type;
      syncBodyButtons();
      st.stars = lv.stars.map(s => ({ ...s, collected: false }));
      st.trail = []; st.particles = [];
      btnBoost.textContent = `🔥 BOOST (${st.ship.boosts})`;
      btnBoost.disabled = true;
      lblStars.textContent = `★ Yulduzlar: 0 / ${st.stars.length}`;
    }

    function spawnParticles(x, y, color, count = 20, speed = 140) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * 6.283, sp = (Math.random() * 0.7 + 0.3) * speed;
        st.particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, color });
      }
    }

    function getGravityAcc(px, py) {
      let ax = 0, ay = 0;
      for (const b of st.bodies) {
        const dx = b.curX - px, dy = b.curY - py;
        const r2 = dx * dx + dy * dy, r = Math.sqrt(r2);
        if (r > 6) { const a = b.mass / r2; ax += (a * dx) / r; ay += (a * dy) / r; }
      }
      return { ax, ay };
    }

    function triggerBoost() {
      if (!st.launched || st.won || st.crashed || st.ship.boosts <= 0) return;
      st.ship.boosts--;
      btnBoost.textContent = `🔥 BOOST (${st.ship.boosts})`;
      btnBoost.disabled = st.ship.boosts <= 0;
      const sp = Math.hypot(st.ship.vx, st.ship.vy) || 1;
      st.ship.vx += (st.ship.vx / sp) * 125;
      st.ship.vy += (st.ship.vy / sp) * 125;
      spawnParticles(st.ship.x, st.ship.y, '#38bdf8', 26, 170);
      playTone(185, 'sawtooth', 0.28, 0.12, 540);
    }

    // Haqiqiy kosmik kema chizish (Shuttl / Raketa)
    function drawSpaceship(x, y, angle, thrusting) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);

      // Reaktiv dvigatel plazma olovi
      if (thrusting) {
        const flameLen = 18 + Math.random() * 10;
        const fg = ctx.createLinearGradient(-12, 0, -12 - flameLen, 0);
        fg.addColorStop(0, '#ffffff'); fg.addColorStop(0.4, '#38bdf8'); fg.addColorStop(1, 'transparent');
        ctx.fillStyle = fg;
        ctx.beginPath(); ctx.moveTo(-11, -5); ctx.lineTo(-12 - flameLen, 0); ctx.lineTo(-11, 5); ctx.closePath(); ctx.fill();
      }

      // Orqa qanotlar (stabilizatorlar)
      ctx.fillStyle = '#dc2626';
      ctx.beginPath(); ctx.moveTo(-4, -5); ctx.lineTo(-14, -14); ctx.lineTo(-11, -4); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-4, 5); ctx.lineTo(-14, 14); ctx.lineTo(-11, 4); ctx.closePath(); ctx.fill();

      // Dvigatel soplosi
      ctx.fillStyle = '#475569';
      ctx.fillRect(-14, -5, 4, 10);

      // Asosiy metall korpus
      const bodyGrad = ctx.createLinearGradient(0, -8, 0, 8);
      bodyGrad.addColorStop(0, '#f8fafc'); bodyGrad.addColorStop(0.5, '#cbd5e1'); bodyGrad.addColorStop(1, '#64748b');
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.moveTo(19, 0);
      ctx.quadraticCurveTo(8, -9, -11, -7);
      ctx.lineTo(-11, 7);
      ctx.quadraticCurveTo(8, 9, 19, 0);
      ctx.closePath();
      ctx.fill();

      // Burun konusi
      ctx.fillStyle = '#ef4444';
      ctx.beginPath(); ctx.moveTo(19, 0); ctx.lineTo(12, -3.5); ctx.lineTo(12, 3.5); ctx.closePath(); ctx.fill();

      // Oynali kabina (Illuminator)
      ctx.fillStyle = '#0284c7'; ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.ellipse(3, 0, 5, 3, 0, 0, 6.283); ctx.fill(); ctx.stroke();

      ctx.restore();
    }

    // Sayyora / Yulduz / Qora tuynuk chizish
    function drawCelestialBody(b) {
      ctx.save();
      // Tortishish maydoni halqalari
      ctx.strokeStyle = 'rgba(148,163,184,0.12)'; ctx.lineWidth = 1;
      [1.7, 2.4].forEach(m => { ctx.beginPath(); ctx.arc(b.curX, b.curY, b.r * m, 0, 6.283); ctx.stroke(); });

      if (b.blackHole) {
        const g = ctx.createRadialGradient(b.curX, b.curY, b.r * 0.7, b.curX, b.curY, b.r * 2.5);
        g.addColorStop(0, '#000'); g.addColorStop(0.4, '#f97316'); g.addColorStop(0.7, '#7c2d12'); g.addColorStop(1, 'transparent');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(b.curX, b.curY, b.r * 2.5, 0, 6.283); ctx.fill();
        ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(b.curX, b.curY, b.r, 0, 6.283); ctx.fill();
      } else {
        const g = ctx.createRadialGradient(b.curX - b.r * 0.3, b.curY - b.r * 0.3, 4, b.curX, b.curY, b.r);
        g.addColorStop(0, '#ffffff'); g.addColorStop(0.3, b.color); g.addColorStop(1, b.isSun ? '#ea580c' : '#0f172a');
        ctx.fillStyle = g; ctx.shadowColor = b.glow; ctx.shadowBlur = b.isSun ? 32 : 18;
        ctx.beginPath(); ctx.arc(b.curX, b.curY, b.r, 0, 6.283); ctx.fill();

        if (b.ring) {
          ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(253,224,71,0.55)'; ctx.lineWidth = 5;
          ctx.beginPath(); ctx.ellipse(b.curX, b.curY, b.r * 1.75, b.r * 0.42, -0.32, 0, 6.283); ctx.stroke();
        }
      }
      ctx.restore();
    }
    function getPointerPos(e) {
      const rect = canvas.getBoundingClientRect();
      const t = e.touches ? e.touches : e;
      return {
        x: ((t.clientX - rect.left) / rect.width) * canvas.width,
        y: ((t.clientY - rect.top) / rect.height) * canvas.height
      };
    }

    function onStartDrag(e) {
      if (st.won || st.crashed) { loadLevel(st.won ? st.lvlIdx + 1 : st.lvlIdx); return; }
      if (st.launched) return;
      const p = getPointerPos(e);
      if (Math.hypot(p.x - st.ship.x, p.y - st.ship.y) < 55) {
        st.dragging = true;
        st.dragPos = p;
      }
    }

    function onMoveDrag(e) {
      if (!st.dragging) return;
      if (e.cancelable) e.preventDefault();
      st.dragPos = getPointerPos(e);
    }

    function onEndDrag() {
      if (!st.dragging) return;
      st.dragging = false;
      const dx = st.ship.x - st.dragPos.x, dy = st.ship.y - st.dragPos.y;
      const dist = Math.min(Math.hypot(dx, dy), 170);
      if (dist > 12) {
        const ang = Math.atan2(dy, dx), sp = dist * 2.45;
        st.ship.vx = Math.cos(ang) * sp;
        st.ship.vy = Math.sin(ang) * sp;
        st.ship.angle = ang;
        st.launched = true;
        btnBoost.disabled = st.ship.boosts <= 0;
        spawnParticles(st.ship.x, st.ship.y, '#38bdf8', 22, 120);
        playTone(145, 'triangle', 0.35, 0.12, 430);
      }
    }

    canvas.addEventListener('mousedown', onStartDrag);
    window.addEventListener('mousemove', onMoveDrag);
    window.addEventListener('mouseup', onEndDrag);
    canvas.addEventListener('touchstart', onStartDrag, { passive: false });
    window.addEventListener('touchmove', onMoveDrag, { passive: false });
    window.addEventListener('touchend', onEndDrag);

    function update(dt) {
      const sdtTotal = st.slowMo ? dt * 0.32 : dt;
      st.time += sdtTotal;

      for (const b of st.bodies) {
        if (b.orbit) {
          const ang = st.time * b.orbit.speed + b.orbit.phase;
          b.curX = b.orbit.cx + Math.cos(ang) * b.orbit.rx;
          b.curY = b.orbit.cy + Math.sin(ang) * b.orbit.ry;
        }
      }

      st.particles = st.particles.filter(p => {
        p.x += p.vx * sdtTotal; p.y += p.vy * sdtTotal; p.life -= sdtTotal * 1.8;
        return p.life > 0;
      });

      const lv = LEVELS[st.lvlIdx];
      let ep = 0;

      if (st.launched && !st.won && !st.crashed) {
        const sub = 4, sdt = sdtTotal / sub;
        for (let i = 0; i < sub; i++) {
          const { ax, ay } = getGravityAcc(st.ship.x, st.ship.y);
          st.ship.vx += ax * sdt; st.ship.vy += ay * sdt;
          st.ship.x += st.ship.vx * sdt; st.ship.y += st.ship.vy * sdt;
        }
        st.ship.angle = Math.atan2(st.ship.vy, st.ship.vx);
        st.trail.push({ x: st.ship.x, y: st.ship.y, v: Math.hypot(st.ship.vx, st.ship.vy) });
        if (st.trail.length > 190) st.trail.shift();

        for (const b of st.bodies) {
          if (Math.hypot(st.ship.x - b.curX, st.ship.y - b.curY) <= b.r + 8) {
            st.crashed = true; btnBoost.disabled = true;
            spawnParticles(st.ship.x, st.ship.y, '#ef4444', 45, 220);
            playTone(110, 'sawtooth', 0.55, 0.16, 35);
          }
        }

        for (const s of st.stars) {
          if (!s.collected && Math.hypot(st.ship.x - s.x, st.ship.y - s.y) < 23) {
            s.collected = true;
            spawnParticles(s.x, s.y, '#fbbf24', 20, 120);
            playTone(660, 'sine', 0.22, 0.1, 990);
            const got = st.stars.filter(x => x.collected).length;
            lblStars.textContent = `★ Yulduzlar: ${got} / ${st.stars.length}`;
          }
        }

        if (Math.hypot(st.ship.x - lv.goal.x, st.ship.y - lv.goal.y) <= lv.goal.r + 7) {
          st.won = true; btnBoost.disabled = true;
          spawnParticles(lv.goal.x, lv.goal.y, '#10b981', 50, 210);
          playTone(440, 'triangle', 0.45, 0.14, 880);
        }

        if (st.ship.x < -90 || st.ship.x > canvas.width + 90 || st.ship.y < -90 || st.ship.y > canvas.height + 90) {
          st.crashed = true; btnBoost.disabled = true;
          playTone(140, 'sine', 0.4, 0.1, 50);
        }
      }

      const vMag = Math.hypot(st.ship.vx, st.ship.vy);
      const ek = 0.5 * vMag * vMag * 0.001;
      for (const b of st.bodies) {
        const r = Math.max(Math.hypot(st.ship.x - b.curX, st.ship.y - b.curY), b.r);
        ep -= (b.mass / r) * 0.1;
      }
      lblVel.textContent = `Tezlik (v): ${(vMag * 0.04).toFixed(1)} km/s`;
      lblEnergy.textContent = `Energiya (E): ${(ek + ep).toFixed(1)} J`;
    }
    function draw() {
      const w = canvas.width, h = canvas.height, lv = LEVELS[st.lvlIdx];
      ctx.fillStyle = '#030712';
      ctx.fillRect(0, 0, w, h);

      for (const s of bgStars) {
        ctx.fillStyle = `rgba(226,232,240,${s.a})`;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill();
      }

      // Portal (Maqsad)
      const pulse = Math.sin(st.time * 5) * 4;
      ctx.save();
      ctx.strokeStyle = '#10b981'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(lv.goal.x, lv.goal.y, lv.goal.r + pulse, 0, 6.283); ctx.stroke();
      ctx.fillStyle = 'rgba(16,185,129,0.18)';
      ctx.beginPath(); ctx.arc(lv.goal.x, lv.goal.y, lv.goal.r, 0, 6.283); ctx.fill();
      ctx.fillStyle = '#6ee7b7'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('PORTAL', lv.goal.x, lv.goal.y - lv.goal.r - 10);
      ctx.restore();

      for (const s of st.stars) {
        if (s.collected) continue;
        ctx.save();
        ctx.fillStyle = '#fbbf24'; ctx.shadowColor = '#fbbf24'; ctx.shadowBlur = 10;
        ctx.beginPath(); ctx.arc(s.x, s.y, 7, 0, 6.283); ctx.fill();
        ctx.restore();
      }

      for (const b of st.bodies) drawCelestialBody(b);

      if (st.showVec && !st.crashed) {
        for (const b of st.bodies) {
          const dx = b.curX - st.ship.x, dy = b.curY - st.ship.y, dist = Math.hypot(dx, dy);
          const len = Math.min(95, (b.mass / (dist * dist)) * 1150);
          if (len > 4) {
            ctx.strokeStyle = 'rgba(56,189,248,0.6)'; ctx.lineWidth = 1.6;
            ctx.beginPath(); ctx.moveTo(st.ship.x, st.ship.y);
            ctx.lineTo(st.ship.x + (dx / dist) * len, st.ship.y + (dy / dist) * len); ctx.stroke();
          }
        }
      }

      // Aqlli trayektoriya bashorati (yashil = portal, qizil = to'qnashuv)
      if (st.dragging) {
        const dx = st.ship.x - st.dragPos.x, dy = st.ship.y - st.dragPos.y;
        const dist = Math.min(Math.hypot(dx, dy), 170);
        const ang = Math.atan2(dy, dx), sp = dist * 2.45;
        let px = st.ship.x, py = st.ship.y, pvx = Math.cos(ang) * sp, pvy = Math.sin(ang) * sp;
        const pts = [];
        let outcome = 'neutral';

        for (let i = 0; i < 85; i++) {
          const { ax, ay } = getGravityAcc(px, py);
          pvx += ax * 0.022; pvy += ay * 0.022; px += pvx * 0.022; py += pvy * 0.022;
          pts.push({ x: px, y: py });
          if (st.bodies.some(b => Math.hypot(px - b.curX, py - b.curY) <= b.r + 6)) { outcome = 'hit'; break; }
          if (Math.hypot(px - lv.goal.x, py - lv.goal.y) <= lv.goal.r + 5) { outcome = 'goal'; break; }
        }

        const predColor = outcome === 'goal' ? '#10b981' : (outcome === 'hit' ? '#ef4444' : '#38bdf8');
        ctx.strokeStyle = predColor; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(st.ship.x, st.ship.y);
        ctx.lineTo(st.ship.x + Math.cos(ang) * dist, st.ship.y + Math.sin(ang) * dist); ctx.stroke();

        ctx.fillStyle = predColor;
        pts.forEach((p, idx) => {
          if (idx % 2 === 0) { ctx.beginPath(); ctx.arc(p.x, p.y, 2.3, 0, 6.283); ctx.fill(); }
        });
      }

      for (let i = 1; i < st.trail.length; i++) {
        const p0 = st.trail[i - 1], p1 = st.trail;
        ctx.strokeStyle = p1.v > 290 ? 'rgba(249,115,22,0.8)' : 'rgba(56,189,248,0.65)';
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
      }

      for (const p of st.particles) {
        ctx.globalAlpha = Math.max(0, p.life); ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.arc(p.x, p.y, 3, 0, 6.283); ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!st.crashed) {
        if (!st.launched && !st.dragging) {
          ctx.strokeStyle = 'rgba(56,189,248,0.55)'; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.arc(st.ship.x, st.ship.y, 26 + Math.sin(st.time * 5) * 4, 0, 6.283); ctx.stroke();
          ctx.fillStyle = '#bae6fd'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'left';
          ctx.fillText('← Kemani orqaga torting', st.ship.x - 32, st.ship.y - 36);
        }
        drawSpaceship(st.ship.x, st.ship.y, st.ship.angle, st.launched && !st.won);
      }

      if (st.won || st.crashed) {
        ctx.fillStyle = 'rgba(3,7,18,0.74)'; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = st.won ? '#10b981' : '#ef4444';
        ctx.font = 'bold 26px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(st.won ? 'ORBITA ZABT ETILDI! (Keyingi bosqich uchun bosing)' : 'KEMA HALOKATGA UCHRADI! (Qayta urinish uchun bosing)', w / 2, h / 2);
      }
    }

    // Tugmalar va hodisalar
    Object.entries(bodyBtns).forEach(([k, btn]) => { btn.onclick = () => applyBodyType(k); });
    btnHelp.onclick = () => { modalHelp.style.display = 'flex'; };
    btnCloseHelp.onclick = () => { modalHelp.style.display = 'none'; };
    btnBoost.onclick = triggerBoost;
    btnReset.onclick = () => loadLevel(st.lvlIdx);
    btnVec.onclick = () => { st.showVec = !st.showVec; btnVec.classList.toggle('active', st.showVec); };
    btnSlow.onclick = () => { st.slowMo = !st.slowMo; btnSlow.classList.toggle('active', st.slowMo); };
    btnSound.onclick = () => { soundOn = !soundOn; btnSound.textContent = soundOn ? '🔊 Ovoz' : '🔇 Ovoz'; btnSound.classList.toggle('active', soundOn); };
    levelSel.onchange = () => loadLevel(Number(levelSel.value));

    const onKey = e => {
      if (!document.body.contains(canvas)) { window.removeEventListener('keydown', onKey); return; }
      if (e.code === 'Space') { e.preventDefault(); triggerBoost(); }
      if (e.code === 'KeyR') loadLevel(st.lvlIdx);
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') { st.slowMo = !st.slowMo; btnSlow.classList.toggle('active', st.slowMo); }
    };
    window.addEventListener('keydown', onKey);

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
