window.CURRENT_TOPIC = {
  headerTitle: "🛸 Orbital Slingshot — Gravitatsion Manyovr",
  content: String.raw`
<style>
  .orb-wrap { max-width: 1020px; margin: 0 auto; user-select: none; }
  .orb-stage { position: relative; border-radius: 14px; overflow: hidden; border: 1px solid rgba(56,189,248,0.35); background: #030712; box-shadow: 0 12px 35px rgba(0,0,0,0.45); }
  .orb-canvas { display: block; width: 100%; height: auto; cursor: crosshair; }
  .orb-hud { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; padding: 10px 14px; background: rgba(15,23,42,0.92); color: #e2e8f0; font-size: 0.88em; border-bottom: 1px solid rgba(56,189,248,0.2); }
  .orb-pill { padding: 4px 10px; border-radius: 8px; background: rgba(30,41,59,0.9); border: 1px solid rgba(148,163,184,0.25); font-family: monospace; }
  .orb-bar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; padding: 10px 14px; background: rgba(15,23,42,0.95); color: #cbd5e1; font-size: 0.85em; border-top: 1px solid rgba(56,189,248,0.2); }
  .orb-btn { padding: 6px 12px; border-radius: 7px; border: 1px solid #0284c7; background: rgba(2,132,199,0.18); color: #38bdf8; cursor: pointer; font-weight: 600; transition: 0.15s; }
  .orb-btn:hover { background: #0284c7; color: #fff; }
  .orb-btn.active { background: #0284c7; color: #fff; }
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

    // Protsedural Web Audio API ovoz dvigateli
    let soundOn = true;
    let audioCtx = null;
    function playTone(freq, type, dur, vol = 0.08, slideTo = null) {
      if (!soundOn) return;
      try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, audioCtx.currentTime + dur);
        gain.gain.setValueAtTime(vol, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
        osc.connect(gain); gain.connect(audioCtx.destination);
        osc.start(); osc.stop(audioCtx.currentTime + dur);
      } catch (e) {}
    }
    // 8 ta bosqich (har biri o'ziga xos osmon mexanikasi muammosi bilan)
    const LEVELS = [
      {
        name: "1-bosqich: Birinchi Gravitatsion Egilish",
        ship: { x: 110, y: 260 }, goal: { x: 840, y: 260, r: 28 }, boostMax: 1,
        bodies: [{ x: 475, y: 260, r: 46, mass: 9500, color: '#38bdf8', ring: false }],
        stars: [{ x: 475, y: 155 }, { x: 475, y: 365 }, { x: 670, y: 260 }]
      },
      {
        name: "2-bosqich: Sakkizsimon (∞) Trayektoriya",
        ship: { x: 95, y: 130 }, goal: { x: 860, y: 390, r: 26 }, boostMax: 1,
        bodies: [
          { x: 350, y: 210, r: 38, mass: 7800, color: '#f59e0b', ring: false },
          { x: 620, y: 310, r: 42, mass: 8600, color: '#a855f7', ring: true }
        ],
        stars: [{ x: 350, y: 310 }, { x: 485, y: 260 }, { x: 620, y: 205 }]
      },
      {
        name: "3-bosqich: Harakatlanuvchi Sayyora Katapultasi",
        ship: { x: 100, y: 410 }, goal: { x: 850, y: 110, r: 26 }, boostMax: 2,
        bodies: [
          { x: 480, y: 260, r: 44, mass: 9200, color: '#10b981', orbit: { cx: 480, cy: 260, rx: 0, ry: 110, speed: 1.4, phase: 0 } }
        ],
        stars: [{ x: 320, y: 260 }, { x: 480, y: 120 }, { x: 680, y: 170 }]
      },
      {
        name: "4-bosqich: Qo'shaloq Yulduz Tizimi",
        ship: { x: 90, y: 260 }, goal: { x: 870, y: 260, r: 25 }, boostMax: 2,
        bodies: [
          { x: 480, y: 260, r: 32, mass: 6800, color: '#fbbf24', orbit: { cx: 480, cy: 260, rx: 115, ry: 115, speed: 1.2, phase: 0 } },
          { x: 480, y: 260, r: 32, mass: 6800, color: '#f43f5e', orbit: { cx: 480, cy: 260, rx: 115, ry: 115, speed: 1.2, phase: Math.PI } }
        ],
        stars: [{ x: 270, y: 260 }, { x: 480, y: 260 }, { x: 700, y: 260 }]
      },
      {
        name: "5-bosqich: Qora Tuynuk Hodisalar Gorizonti",
        ship: { x: 100, y: 110 }, goal: { x: 860, y: 410, r: 25 }, boostMax: 2,
        bodies: [
          { x: 480, y: 260, r: 30, mass: 16500, color: '#000000', blackHole: true }
        ],
        stars: [{ x: 360, y: 160 }, { x: 600, y: 360 }, { x: 480, y: 395 }]
      },
      {
        name: "6-bosqich: Uch Jismli Gravitatsion Labirint",
        ship: { x: 90, y: 420 }, goal: { x: 870, y: 100, r: 24 }, boostMax: 2,
        bodies: [
          { x: 310, y: 320, r: 34, mass: 7200, color: '#38bdf8' },
          { x: 510, y: 190, r: 36, mass: 7800, color: '#ec4899', ring: true },
          { x: 680, y: 340, r: 32, mass: 6900, color: '#f59e0b' }
        ],
        stars: [{ x: 310, y: 210 }, { x: 510, y: 310 }, { x: 680, y: 225 }]
      }
    ];

    // HUD va Canvas elementlarini yaratish
    const hudLevel = el('div', { class: 'orb-pill', text: LEVELS[0].name });
    const hudVel = el('div', { class: 'orb-pill', text: 'v: 0.0 km/s' });
    const hudEnergy = el('div', { class: 'orb-pill', text: 'E: 0.0 | Boost: 1' });
    const hudStars = el('div', { class: 'orb-pill', text: '★ 0/3' });

    const canvas = el('canvas', { class: 'orb-canvas', width: '960', height: '520' });
    const ctx = canvas.getContext('2d');

    const btnReset = el('button', { type: 'button', class: 'orb-btn', text: '↺ Qayta (R)' });
    const btnVectors = el('button', { type: 'button', class: 'orb-btn active', text: 'Vektorlar (Fg)' });
    const btnSlow = el('button', { type: 'button', class: 'orb-btn', text: 'Slow-Mo (Shift)' });
    const btnSound = el('button', { type: 'button', class: 'orb-btn active', text: '🔊 Ovoz' });
    const levelSel = el('select', { class: 'orb-btn', style: 'background:#0f172a;' });
    LEVELS.forEach((lv, i) => levelSel.appendChild(el('option', { value: String(i), text: lv.name })));

    const stage = el('div', { class: 'orb-stage' }, [
      el('div', { class: 'orb-hud' }, [hudLevel, hudVel, hudEnergy, hudStars]),
      canvas,
      el('div', { class: 'orb-bar' }, [
        el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;' }, [levelSel, btnReset, btnVectors, btnSlow, btnSound]),
        el('div', { text: 'Boshqaruv: Kemadan tortib uchiring | [Space] Reaktiv Boost | [Shift] Vaqtni sekinlashtirish' })
      ])
    ]);
    host.appendChild(stage);
    // Orqa fon yulduzlari (Parallax)
    const bgStars = Array.from({ length: 130 }, () => ({
      x: Math.random() * 960,
      y: Math.random() * 520,
      r: Math.random() * 1.6 + 0.4,
      alpha: Math.random() * 0.7 + 0.2
    }));

    const st = {
      lvlIdx: 0,
      time: 0,
      launched: false,
      won: false,
      crashed: false,
      showVectors: true,
      slowMo: false,
      dragging: false,
      dragPos: { x: 0, y: 0 },
      ship: { x: 0, y: 0, vx: 0, vy: 0, angle: 0, boosts: 1 },
      bodies: [],
      stars: [],
      trail: [],
      particles: []
    };

    function loadLevel(idx) {
      st.lvlIdx = (idx + LEVELS.length) % LEVELS.length;
      levelSel.value = String(st.lvlIdx);
      const lv = LEVELS[st.lvlIdx];
      st.time = 0; st.launched = false; st.won = false; st.crashed = false;
      st.ship = { x: lv.ship.x, y: lv.ship.y, vx: 0, vy: 0, angle: 0, boosts: lv.boostMax };
      st.bodies = lv.bodies.map(b => ({ ...b, curX: b.x, curY: b.y }));
      st.stars = lv.stars.map(s => ({ ...s, collected: false }));
      st.trail = []; st.particles = [];
      hudLevel.textContent = lv.name;
      hudStars.textContent = '★ 0/' + st.stars.length;
    }

    function spawnParticles(x, y, color, count = 18, speed = 130) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = (Math.random() * 0.7 + 0.3) * speed;
        st.particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, color });
      }
    }

    function getGravityAcc(px, py, bodiesList) {
      let ax = 0, ay = 0;
      for (const b of bodiesList) {
        const dx = b.curX - px, dy = b.curY - py;
        const r2 = dx * dx + dy * dy;
        const r = Math.sqrt(r2);
        if (r > 5) {
          const a = b.mass / r2;
          ax += (a * dx) / r;
          ay += (a * dy) / r;
        }
      }
      return { ax, ay };
    }

    function triggerBoost() {
      if (!st.launched || st.won || st.crashed || st.ship.boosts <= 0) return;
      st.ship.boosts--;
      const sp = Math.hypot(st.ship.vx, st.ship.vy) || 1;
      const boostPower = 115;
      st.ship.vx += (st.ship.vx / sp) * boostPower;
      st.ship.vy += (st.ship.vy / sp) * boostPower;
      spawnParticles(st.ship.x, st.ship.y, '#38bdf8', 24, 160);
      playTone(190, 'sawtooth', 0.28, 0.11, 520);
    }

    // Sichqoncha bilan tortib uchirish (Slingshot)
    function getCanvasCoords(e) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * canvas.width,
        y: ((e.clientY - rect.top) / rect.height) * canvas.height
      };
    }

    canvas.addEventListener('mousedown', e => {
      if (st.won || st.crashed) { loadLevel(st.won ? st.lvlIdx + 1 : st.lvlIdx); return; }
      if (st.launched) return;
      const p = getCanvasCoords(e);
      if (Math.hypot(p.x - st.ship.x, p.y - st.ship.y) < 48) {
        st.dragging = true;
        st.dragPos = p;
      }
    });

    window.addEventListener('mousemove', e => {
      if (!st.dragging) return;
      st.dragPos = getCanvasCoords(e);
    });

    window.addEventListener('mouseup', () => {
      if (!st.dragging) return;
      st.dragging = false;
      const dx = st.ship.x - st.dragPos.x;
      const dy = st.ship.y - st.dragPos.y;
      const dist = Math.min(Math.hypot(dx, dy), 160);
      if (dist > 10) {
        const angle = Math.atan2(dy, dx);
        const speed = dist * 2.45;
        st.ship.vx = Math.cos(angle) * speed;
        st.ship.vy = Math.sin(angle) * speed;
        st.ship.angle = angle;
        st.launched = true;
        spawnParticles(st.ship.x, st.ship.y, '#f59e0b', 20, 110);
        playTone(140, 'triangle', 0.35, 0.12, 420);
      }
    });
    function update(dt) {
      const stepDt = st.slowMo ? dt * 0.32 : dt;
      st.time += stepDt;

      // Harakatlanuvchi sayyoralar orbitasi
      for (const b of st.bodies) {
        if (b.orbit) {
          const ang = st.time * b.orbit.speed + b.orbit.phase;
          b.curX = b.orbit.cx + Math.cos(ang) * b.orbit.rx;
          b.curY = b.orbit.cy + Math.sin(ang) * b.orbit.ry;
        }
      }

      // Zarrachalar animatsiyasi
      st.particles = st.particles.filter(p => {
        p.x += p.vx * stepDt; p.y += p.vy * stepDt; p.life -= stepDt * 1.8;
        return p.life > 0;
      });

      const lv = LEVELS[st.lvlIdx];
      let ek = 0, ep = 0;

      if (st.launched && !st.won && !st.crashed) {
        // 2-bosqichli yarim-implicit Eyler / Verle integratori (yuqori aniqlik)
        const sub = 4, sdt = stepDt / sub;
        for (let i = 0; i < sub; i++) {
          const { ax, ay } = getGravityAcc(st.ship.x, st.ship.y, st.bodies);
          st.ship.vx += ax * sdt;
          st.ship.vy += ay * sdt;
          st.ship.x += st.ship.vx * sdt;
          st.ship.y += st.ship.vy * sdt;
        }
        st.ship.angle = Math.atan2(st.ship.vy, st.ship.vx);
        st.trail.push({ x: st.ship.x, y: st.ship.y, v: Math.hypot(st.ship.vx, st.ship.vy) });
        if (st.trail.length > 180) st.trail.shift();

        // Sayyoralar bilan to'qnashuv
        for (const b of st.bodies) {
          if (Math.hypot(st.ship.x - b.curX, st.ship.y - b.curY) <= b.r + 7) {
            st.crashed = true;
            spawnParticles(st.ship.x, st.ship.y, '#ef4444', 45, 220);
            playTone(110, 'sawtooth', 0.55, 0.16, 35);
          }
        }

        // Yulduz kapsulalarini yig'ish
        for (const s of st.stars) {
          if (!s.collected && Math.hypot(st.ship.x - s.x, st.ship.y - s.y) < 22) {
            s.collected = true;
            spawnParticles(s.x, s.y, '#fbbf24', 20, 120);
            playTone(660, 'sine', 0.22, 0.1, 990);
            const got = st.stars.filter(x => x.collected).length;
            hudStars.textContent = `★ ${got}/${st.stars.length}`;
          }
        }

        // Portalga (nishonga) yetib borish
        if (Math.hypot(st.ship.x - lv.goal.x, st.ship.y - lv.goal.y) <= lv.goal.r + 6) {
          st.won = true;
          spawnParticles(lv.goal.x, lv.goal.y, '#10b981', 50, 210);
          playTone(440, 'triangle', 0.45, 0.14, 880);
        }

        // Koinot chegarasidan chiqib ketish
        if (st.ship.x < -80 || st.ship.x > canvas.width + 80 || st.ship.y < -80 || st.ship.y > canvas.height + 80) {
          st.crashed = true;
          playTone(140, 'sine', 0.4, 0.1, 50);
        }
      }

      // Telemetriya (v, Ek, Ep)
      const vMag = Math.hypot(st.ship.vx, st.ship.vy);
      ek = 0.5 * vMag * vMag * 0.001;
      for (const b of st.bodies) {
        const r = Math.max(Math.hypot(st.ship.x - b.curX, st.ship.y - b.curY), b.r);
        ep -= (b.mass / r) * 0.1;
      }
      hudVel.textContent = `v: ${(vMag * 0.04).toFixed(1)} km/s`;
      hudEnergy.textContent = `E: ${(ek + ep).toFixed(1)} | Boost: ${st.ship.boosts}`;
    }

    function draw() {
      const w = canvas.width, h = canvas.height, lv = LEVELS[st.lvlIdx];
      ctx.fillStyle = '#030712';
      ctx.fillRect(0, 0, w, h);

      // Yulduzli osmon
      for (const s of bgStars) {
        ctx.fillStyle = `rgba(226,232,240,${s.alpha})`;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.28); ctx.fill();
      }

      // Portal (Maqsad nuqtasi)
      const pulse = Math.sin(st.time * 5) * 4;
      ctx.save();
      ctx.strokeStyle = '#10b981'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(lv.goal.x, lv.goal.y, lv.goal.r + pulse, 0, 6.28); ctx.stroke();
      ctx.fillStyle = 'rgba(16,185,129,0.16)';
      ctx.beginPath(); ctx.arc(lv.goal.x, lv.goal.y, lv.goal.r, 0, 6.28); ctx.fill();
      ctx.restore();

      // Yulduz kapsulalari
      for (const s of st.stars) {
        if (s.collected) continue;
        ctx.save();
        ctx.fillStyle = '#fbbf24'; ctx.shadowColor = '#fbbf24'; ctx.shadowBlur = 10;
        ctx.beginPath(); ctx.arc(s.x, s.y, 7, 0, 6.28); ctx.fill();
        ctx.restore();
      }

      // Sayyoralar va Qora tuynuklar
      for (const b of st.bodies) {
        ctx.save();
        if (b.blackHole) {
          const grad = ctx.createRadialGradient(b.curX, b.curY, b.r * 0.7, b.curX, b.curY, b.r * 2.3);
          grad.addColorStop(0, '#000'); grad.addColorStop(0.45, '#f97316'); grad.addColorStop(1, 'transparent');
          ctx.fillStyle = grad;
          ctx.beginPath(); ctx.arc(b.curX, b.curY, b.r * 2.3, 0, 6.28); ctx.fill();
          ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(b.curX, b.curY, b.r, 0, 6.28); ctx.fill();
        } else {
          const grad = ctx.createRadialGradient(b.curX - b.r * 0.3, b.curY - b.r * 0.3, 4, b.curX, b.curY, b.r);
          grad.addColorStop(0, '#ffffff'); grad.addColorStop(0.35, b.color); grad.addColorStop(1, '#0f172a');
          ctx.fillStyle = grad; ctx.shadowColor = b.color; ctx.shadowBlur = 18;
          ctx.beginPath(); ctx.arc(b.curX, b.curY, b.r, 0, 6.28); ctx.fill();
          if (b.ring) {
            ctx.strokeStyle = 'rgba(226,232,240,0.45)'; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.ellipse(b.curX, b.curY, b.r * 1.65, b.r * 0.42, -0.35, 0, 6.28); ctx.stroke();
          }
        }
        ctx.restore();
      }

      // Tortishish vektorlari (Fg)
      if (st.showVectors && !st.crashed) {
        for (const b of st.bodies) {
          const dx = b.curX - st.ship.x, dy = b.curY - st.ship.y;
          const dist = Math.hypot(dx, dy);
          const len = Math.min(90, (b.mass / (dist * dist)) * 1100);
          if (len > 4) {
            ctx.strokeStyle = 'rgba(56,189,248,0.55)'; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.moveTo(st.ship.x, st.ship.y);
            ctx.lineTo(st.ship.x + (dx / dist) * len, st.ship.y + (dy / dist) * len); ctx.stroke();
          }
        }
      }

      // Trayektoriya bashorat radari (tortish paytida)
      if (st.dragging) {
        const dx = st.ship.x - st.dragPos.x, dy = st.ship.y - st.dragPos.y;
        const dist = Math.min(Math.hypot(dx, dy), 160);
        const ang = Math.atan2(dy, dx), sp = dist * 2.45;
        let px = st.ship.x, py = st.ship.y, pvx = Math.cos(ang) * sp, pvy = Math.sin(ang) * sp;

        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(st.ship.x, st.ship.y); ctx.lineTo(st.ship.x + Math.cos(ang) * dist, st.ship.y + Math.sin(ang) * dist); ctx.stroke();

        ctx.fillStyle = 'rgba(56,189,248,0.65)';
        for (let i = 0; i < 45; i++) {
          const { ax, ay } = getGravityAcc(px, py, st.bodies);
          pvx += ax * 0.025; pvy += ay * 0.025; px += pvx * 0.025; py += pvy * 0.025;
          if (i % 2 === 0) { ctx.beginPath(); ctx.arc(px, py, 2.2, 0, 6.28); ctx.fill(); }
        }
      }

      // Kema izi (tezlikka qarab ko'kdan olovrangga o'zgaradi)
      for (let i = 1; i < st.trail.length; i++) {
        const p0 = st.trail[i - 1], p1 = st.trail[i];
        ctx.strokeStyle = p1.v > 290 ? 'rgba(249,115,22,0.75)' : 'rgba(56,189,248,0.6)';
        ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
      }

      // Zarrachalar
      for (const p of st.particles) {
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.arc(p.x, p.y, 3, 0, 6.28); ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Kosmik kema
      if (!st.crashed) {
        ctx.save();
        ctx.translate(st.ship.x, st.ship.y);
        ctx.rotate(st.ship.angle);
        ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(-10, -8); ctx.lineTo(-6, 0); ctx.lineTo(-10, 8); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.restore();
      }

      // G'alaba / Mag'lubiyat banneri
      if (st.won || st.crashed) {
        ctx.fillStyle = 'rgba(3,7,18,0.72)'; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = st.won ? '#10b981' : '#ef4444';
        ctx.font = 'bold 28px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(st.won ? 'ORBITA ZABT ETILDI! (Keyingi bosqich uchun bosing)' : 'KEMA HALOKATGA UCHRADI! (Qayta urinish uchun bosing)', w / 2, h / 2);
      }
    }

    // Tugmalar va klaviatura hodisalari
    btnReset.onclick = () => loadLevel(st.lvlIdx);
    btnVectors.onclick = () => { st.showVectors = !st.showVectors; btnVectors.classList.toggle('active', st.showVectors); };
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
