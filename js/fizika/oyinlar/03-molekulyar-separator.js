window.CURRENT_TOPIC = {
  headerTitle: "⚛️ Molekulyar Separator — Termodinamika va Entropiya",
  content: String.raw`
<style>
  .max-wrap { max-width: 1120px; margin: 0 auto; user-select: none; }
  .max-grid { display: grid; grid-template-columns: 2.3fr 1fr; gap: 14px; align-items: stretch; }
  .max-stage { position: relative; border-radius: 14px; overflow: hidden; border: 1px solid rgba(249,115,22,0.4); background: #060913; box-shadow: 0 10px 30px rgba(0,0,0,0.45); }
  .max-canvas { display: block; width: 100%; height: 100%; touch-action: none; cursor: pointer; }
  .max-side { display: flex; flex-direction: column; justify-content: space-between; gap: 9px; padding: 13px; border-radius: 14px; background: #0f172a; border: 1px solid rgba(249,115,22,0.3); color: #e2e8f0; font-size: 0.87em; }
  .max-box { padding: 9px 10px; border-radius: 10px; background: rgba(30,41,59,0.78); border: 1px solid rgba(148,163,184,0.2); }
  .max-row { display: flex; gap: 6px; align-items: center; }
  .max-btn { flex: 1; padding: 7px 9px; border-radius: 8px; border: 1px solid rgba(249,115,22,0.45); background: rgba(234,88,12,0.16); color: #fed7aa; cursor: pointer; font-weight: 600; font-size: 0.86em; transition: 0.15s; text-align: center; }
  .max-btn:hover, .max-btn.active { background: #ea580c; color: #fff; border-color: #fb923c; }
  .max-gate-btn { width: 100%; padding: 13px; border-radius: 10px; border: none; background: linear-gradient(135deg, #0ea5e9, #f97316); color: #fff; font-weight: 800; font-size: 1em; cursor: pointer; box-shadow: 0 4px 16px rgba(249,115,22,0.4); touch-action: none; }
  .max-gate-btn.open { background: linear-gradient(135deg, #10b981, #059669); box-shadow: 0 4px 18px rgba(16,185,129,0.5); }
  .max-modal { position: absolute; inset: 0; background: rgba(3,7,18,0.9); backdrop-filter: blur(4px); display: none; flex-direction: column; justify-content: center; align-items: center; padding: 22px; color: #f1f5f9; z-index: 10; }
  .max-modal-card { max-width: 480px; background: #0f172a; border: 1px solid #f97316; border-radius: 14px; padding: 20px; line-height: 1.6; }
  @media (max-width: 860px) { .max-grid { grid-template-columns: 1fr; } }
</style>
<div id="max-game-root" class="max-wrap"></div>
`,
  onRender(root) {
    const host = root.querySelector('#max-game-root');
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

    const LEVELS = [
      { name: "1-bosqich: Kirish (6 ta molekula)", hot: 3, cold: 3, gateH: 135, collisions: false, timeLimit: 60 },
      { name: "2-bosqich: Issiqlik Ajratish (10 ta molekula)", hot: 5, cold: 5, gateH: 115, collisions: false, timeLimit: 75 },
      { name: "3-bosqich: Elastik To'qnashuvlar (8 ta)", hot: 4, cold: 4, gateH: 115, collisions: true, timeLimit: 80 },
      { name: "4-bosqich: Tor Tirqish Rejimi (12 ta)", hot: 6, cold: 6, gateH: 95, collisions: true, timeLimit: 90 },
      { name: "5-bosqich: Termodinamik Muvozanat Jangi (16 ta)", hot: 8, cold: 8, gateH: 90, collisions: true, timeLimit: 110 }
    ];
    // Chap ustun: Termodinamik kameralar va Qoidalar oynasi
    const canvas = el('canvas', { class: 'max-canvas', width: '860', height: '540' });
    const ctx = canvas.getContext('2d');

    const btnCloseHelp = el('button', { type: 'button', class: 'max-btn active', style: 'margin-top:14px;width:100%;', text: 'Tushunarli, tajribani boshlash' });
    const modalHelp = el('div', { class: 'max-modal' }, [
      el('div', { class: 'max-modal-card' }, [
        el('h3', { style: 'margin:0 0 10px;color:#fb923c;', text: '⚛️ Molekulyar Separator — Tajriba qoidalari' }),
        el('p', { style: 'margin:6px 0;', text: '1. Maqsad: Barcha SOVUQ (ko‘k) molekulalarni chap kameraga, barcha ISSIQ (qizil) molekulalarni esa o‘ng kameraga ajrating.' }),
        el('p', { style: 'margin:6px 0;', text: '2. Boshqaruv: Markazdagi klapanni ochib-yopish uchun o‘ng paneldagi katta tugmani (yoki Space / ekranni) bosib turing.' }),
        el('p', { style: 'margin:6px 0;', text: '3. Elastik to‘qnashuvlar: 3-bosqichdan boshlab molekulalar o‘zaro urilib energiya almashadi (issiq molekula sovuqqa urilsa, tezligi tenglashib qolishi mumkin!).' }),
        el('p', { style: 'margin:6px 0;', text: '4. Termodinamika: Haroratlar farqi ΔT = T₂ − T₁ oshgani sari tizim entropiyasi (ΔS) kamayadi.' }),
        btnCloseHelp
      ])
    ]);
    const stage = el('div', { class: 'max-stage' }, [canvas, modalHelp]);

    // O'ng ustun: Boshqaruv va Termodinamik Telemetriya paneli
    const levelSel = el('select', { class: 'max-btn', style: 'background:#0f172a;text-align:left;flex:3;' });
    LEVELS.forEach((lv, i) => levelSel.appendChild(el('option', { value: String(i), text: lv.name })));
    const btnHelp = el('button', { type: 'button', class: 'max-btn', style: 'flex:1;', text: '❓ Qoidalar' });

    const lblT1 = el('div', { style: 'font-family:monospace;color:#38bdf8;font-weight:700;', text: 'Chap kamera (T₁): 300 K' });
    const lblT2 = el('div', { style: 'font-family:monospace;color:#f97316;font-weight:700;', text: 'O‘ng kamera (T₂): 300 K' });
    const lblEntropy = el('div', { style: 'font-family:monospace;color:#a3e635;margin-top:4px;', text: 'Entropiya (ΔS): 0.00 J/K' });
    const lblStatus = el('div', { style: 'font-weight:700;color:#fbbf24;', text: 'Ajratilgan: 0 / 6 | Vaqt: 60s' });

    const btnGate = el('button', { type: 'button', class: 'max-gate-btn', text: '🚪 KLAPANNI OCHISH (Bosib turing)' });
    const btnReset = el('button', { type: 'button', class: 'max-btn', text: '↺ Qayta' });
    const btnSound = el('button', { type: 'button', class: 'max-btn active', text: '🔊 Ovoz' });

    const sidePanel = el('div', { class: 'max-side' }, [
      el('div', { class: 'max-box' }, [
        el('div', { class: 'max-row' }, [levelSel, btnHelp]),
        el('div', { style: 'margin-top:8px;' }, [lblStatus])
      ]),
      el('div', { class: 'max-box' }, [
        el('div', { style: 'font-weight:600;color:#94a3b8;margin-bottom:4px;', text: 'Termodinamik Ko‘rsatkichlar:' }),
        lblT1, lblT2, lblEntropy
      ]),
      btnGate,
      el('div', { class: 'max-row' }, [btnReset, btnSound])
    ]);

    host.appendChild(el('div', { class: 'max-grid' }, [stage, sidePanel]));

    const st = {
      lvlIdx: 0,
      gateOpen: false,
      timeLeft: 60,
      won: false,
      lost: false,
      particles: [],
      sparks: []
    };

    function spawnSparks(x, y, color, count = 14) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * 6.283, sp = 40 + Math.random() * 130;
        st.sparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, color });
      }
    }

    function loadLevel(idx) {
      st.lvlIdx = (idx + LEVELS.length) % LEVELS.length;
      levelSel.value = String(st.lvlIdx);
      const lv = LEVELS[st.lvlIdx];
      st.gateOpen = false;
      st.timeLeft = lv.timeLimit;
      st.won = false;
      st.lost = false;
      st.particles = [];
      st.sparks = [];
      btnGate.classList.remove('open');
      btnGate.textContent = '🚪 KLAPANNI OCHISH (Bosib turing)';

      const midX = canvas.width / 2;
      const total = lv.hot + lv.cold;
      for (let i = 0; i < total; i++) {
        const isHot = i < lv.hot;
        // Dastlab molekulalar aralash joylashtiriladi
        const inLeft = i % 2 === 0;
        const x = inLeft ? 60 + Math.random() * (midX - 110) : midX + 50 + Math.random() * (midX - 110);
        const y = 60 + Math.random() * (canvas.height - 120);
        const ang = Math.random() * 6.283;
        const spd = isHot ? (245 + Math.random() * 45) : (105 + Math.random() * 25);
        st.particles.push({
          x, y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          r: isHot ? 11 : 10,
          trail: []
        });
      }
    }
    const WALL_PAD = 24;
    const THRESHOLD_SPEED = 180; // Bu tezlikdan yuqorisi issiq (qizil), pasti sovuq (ko'k)

    function resolveElasticCollisions() {
      const list = st.particles;
      for (let i = 0; i < list.length; i++) {
        for (let j = i + 1; j < list.length; j++) {
          const p1 = list[i], p2 = list[j];
          const dx = p2.x - p1.x, dy = p2.y - p1.y;
          const dist = Math.hypot(dx, dy);
          const minDist = p1.r + p2.r;
          if (dist > 0 && dist < minDist) {
            const nx = dx / dist, ny = dy / dist;
            const overlap = (minDist - dist) * 0.5;
            p1.x -= nx * overlap; p1.y -= ny * overlap;
            p2.x += nx * overlap; p2.y += ny * overlap;

            // Nisbiy tezlik proyeksiyasi (bir xil massali sharlar uchun)
            const dvx = p1.vx - p2.vx, dvy = p1.vy - p2.vy;
            const dot = dvx * nx + dvy * ny;
            if (dot > 0) {
              p1.vx -= dot * nx; p1.vy -= dot * ny;
              p2.vx += dot * nx; p2.vy += dot * ny;
              spawnSparks((p1.x + p2.x) * 0.5, (p1.y + p2.y) * 0.5, '#fbbf24', 5);
              playTone(520, 'sine', 0.05, 0.03);
            }
          }
        }
      }
    }

    function update(dt) {
      const lv = LEVELS[st.lvlIdx];
      const w = canvas.width, h = canvas.height, midX = w / 2;
      const gateTop = h / 2 - lv.gateH / 2;
      const gateBot = h / 2 + lv.gateH / 2;

      st.sparks = st.sparks.filter(s => {
        s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt * 2.5;
        return s.life > 0;
      });

      if (st.won || st.lost) return;

      st.timeLeft -= dt;
      if (st.timeLeft <= 0) {
        st.timeLeft = 0;
        st.lost = true;
        playTone(120, 'sawtooth', 0.5, 0.14, 40);
        return;
      }

      for (const p of st.particles) {
        const prevX = p.x;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 10) p.trail.shift();

        // Tashqi devorlardan qaytish
        if (p.x - p.r < WALL_PAD) { p.x = WALL_PAD + p.r; p.vx = Math.abs(p.vx); }
        if (p.x + p.r > w - WALL_PAD) { p.x = w - WALL_PAD - p.r; p.vx = -Math.abs(p.vx); }
        if (p.y - p.r < WALL_PAD) { p.y = WALL_PAD + p.r; p.vy = Math.abs(p.vy); }
        if (p.y + p.r > h - WALL_PAD) { p.y = h - WALL_PAD - p.r; p.vy = -Math.abs(p.vy); }

        // O'rta to'siq va klapan tekshiruvi
        const inGateY = p.y - p.r >= gateTop && p.y + p.r <= gateBot;
        const canPass = st.gateOpen && inGateY;

        if (!canPass) {
          if (prevX < midX && p.x + p.r >= midX - 5) {
            p.x = midX - 5 - p.r;
            p.vx = -Math.abs(p.vx);
          } else if (prevX > midX && p.x - p.r <= midX + 5) {
            p.x = midX + 5 + p.r;
            p.vx = Math.abs(p.vx);
          }
        } else if ((prevX < midX && p.x >= midX) || (prevX > midX && p.x <= midX)) {
          const spd = Math.hypot(p.vx, p.vy);
          playTone(spd > THRESHOLD_SPEED ? 680 : 340, 'triangle', 0.12, 0.06);
        }
      }

      if (lv.collisions) resolveElasticCollisions();

      // Haroratlar T1, T2 va ajratish holatini hisoblash
      let sumE1 = 0, n1 = 0, sumE2 = 0, n2 = 0, correctCount = 0;
      for (const p of st.particles) {
        const v = Math.hypot(p.vx, p.vy);
        const isHot = v >= THRESHOLD_SPEED;
        const inLeft = p.x < midX;
        if (inLeft) { sumE1 += v * v; n1++; if (!isHot) correctCount++; }
        else { sumE2 += v * v; n2++; if (isHot) correctCount++; }
      }

      const T1 = n1 > 0 ? Math.round((sumE1 / n1) * 0.011) : 0;
      const T2 = n2 > 0 ? Math.round((sumE2 / n2) * 0.011) : 0;
      const deltaS = -((correctCount / st.particles.length) * 8.31).toFixed(2);

      lblT1.textContent = `Chap kamera (T₁): ${T1} K (${n1} ta)`;
      lblT2.textContent = `O‘ng kamera (T₂): ${T2} K (${n2} ta)`;
      lblEntropy.textContent = `Entropiya (ΔS): ${deltaS} J/K`;
      lblStatus.textContent = `Ajratilgan: ${correctCount} / ${st.particles.length} | Vaqt: ${Math.ceil(st.timeLeft)}s`;

      if (correctCount === st.particles.length && !st.gateOpen) {
        st.won = true;
        spawnSparks(midX, h / 2, '#10b981', 45);
        playTone(440, 'triangle', 0.45, 0.14, 880);
      }
    }
    function draw() {
      const w = canvas.width, h = canvas.height, midX = w / 2;
      const lv = LEVELS[st.lvlIdx];
      const gateTop = h / 2 - lv.gateH / 2;
      const gateBot = h / 2 + lv.gateH / 2;

      // Chap kamera (Sovuq ko'k aura) va O'ng kamera (Issiq olovrang aura)
      const gradL = ctx.createLinearGradient(0, 0, midX, 0);
      gradL.addColorStop(0, '#041226'); gradL.addColorStop(1, '#081b33');
      ctx.fillStyle = gradL;
      ctx.fillRect(0, 0, midX, h);

      const gradR = ctx.createLinearGradient(midX, 0, w, 0);
      gradR.addColorStop(0, '#260d06'); gradR.addColorStop(1, '#1a0704');
      ctx.fillStyle = gradR;
      ctx.fillRect(midX, 0, midX, h);

      // Kamera sarlavhalari
      ctx.font = 'bold 13px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(56, 189, 248, 0.55)';
      ctx.fillText('❄️ SOVUQ KAMERA (Past tezlik)', midX * 0.5, 48);
      ctx.fillStyle = 'rgba(249, 115, 22, 0.6)';
      ctx.fillText('🔥 ISSIQ KAMERA (Yuqori tezlik)', midX * 1.5, 48);

      // Tashqi izolyatsion devor romi
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 6;
      ctx.strokeRect(WALL_PAD - 3, WALL_PAD - 3, w - (WALL_PAD - 3) * 2, h - (WALL_PAD - 3) * 2);

      // O'rtadagi izolyatsion to'siq (yuqori va pastki qism)
      ctx.fillStyle = '#475569';
      ctx.fillRect(midX - 5, WALL_PAD, 10, gateTop - WALL_PAD);
      ctx.fillRect(midX - 5, gateBot, 10, h - WALL_PAD - gateBot);

      // Kvant Klapan (Tirqish) holati
      if (!st.gateOpen) {
        ctx.save();
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 4;
        ctx.shadowColor = '#f59e0b';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.moveTo(midX, gateTop);
        ctx.lineTo(midX, gateBot);
        ctx.stroke();
        ctx.restore();
      } else {
        ctx.save();
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.45)';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(midX, gateTop);
        ctx.lineTo(midX, gateBot);
        ctx.stroke();
        ctx.restore();
      }

      // Molekulalar va ularning harakat shleyfi
      for (const p of st.particles) {
        const spd = Math.hypot(p.vx, p.vy);
        const isHot = spd >= THRESHOLD_SPEED;
        const mainCol = isHot ? '#f97316' : '#38bdf8';
        const coreCol = isHot ? '#fef08a' : '#e0f2fe';

        for (let i = 1; i < p.trail.length; i++) {
          ctx.strokeStyle = isHot ? `rgba(249,115,22,${i * 0.035})` : `rgba(56,189,248,${i * 0.035})`;
          ctx.lineWidth = p.r * 0.6;
          ctx.beginPath();
          ctx.moveTo(p.trail[i - 1].x, p.trail[i - 1].y);
          ctx.lineTo(p.trail[i].x, p.trail[i].y);
          ctx.stroke();
        }

        ctx.save();
        const mg = ctx.createRadialGradient(p.x - 3, p.y - 3, 2, p.x, p.y, p.r);
        mg.addColorStop(0, coreCol);
        mg.addColorStop(0.55, mainCol);
        mg.addColorStop(1, isHot ? '#9a3412' : '#0369a1');
        ctx.fillStyle = mg;
        ctx.shadowColor = mainCol;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.283);
        ctx.fill();
        ctx.restore();
      }

      // Uchqunlar
      for (const s of st.sparks) {
        ctx.globalAlpha = Math.max(0, s.life);
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2.6, 0, 6.283);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Yakuniy xabar
      if (st.won || st.lost) {
        ctx.fillStyle = 'rgba(3,7,18,0.8)';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = st.won ? '#10b981' : '#ef4444';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          st.won
            ? 'TERMODINAMIK TARTIB O‘RNATILDI! (Keyingi bosqich uchun bosing)'
            : 'VAQT TUGADI! (Qayta urinish uchun bosing)',
          w / 2,
          h / 2
        );
      }
    }

    // Klapan boshqaruvi (Bosib turilganda ochiladi, qo'yib yuborilganda yopiladi)
    function setGate(open) {
      if (st.won || st.lost) return;
      if (st.gateOpen !== open) {
        st.gateOpen = open;
        btnGate.classList.toggle('open', open);
        btnGate.textContent = open ? '🟢 KLAPAN OCHIQ' : '🚪 KLAPANNI OCHISH (Bosib turing)';
        playTone(open ? 480 : 260, 'sine', 0.08, 0.06);
      }
    }

    canvas.addEventListener('mousedown', () => {
      if (st.won || st.lost) { loadLevel(st.won ? st.lvlIdx + 1 : st.lvlIdx); return; }
      setGate(true);
    });
    window.addEventListener('mouseup', () => setGate(false));

    canvas.addEventListener('touchstart', e => {
      if (st.won || st.lost) { loadLevel(st.won ? st.lvlIdx + 1 : st.lvlIdx); return; }
      if (e.cancelable) e.preventDefault();
      setGate(true);
    }, { passive: false });
    window.addEventListener('touchend', () => setGate(false));

    btnGate.addEventListener('mousedown', () => setGate(true));
    btnGate.addEventListener('touchstart', e => { if (e.cancelable) e.preventDefault(); setGate(true); }, { passive: false });

       const openHelp = () => { modalHelp.style.display = 'flex'; };
    const closeHelp = (e) => {
      if (e && e.cancelable) e.preventDefault();
      modalHelp.style.display = 'none';
    };

    btnHelp.addEventListener('click', openHelp);
    btnCloseHelp.addEventListener('click', closeHelp);
    btnCloseHelp.addEventListener('touchend', closeHelp);
    modalHelp.addEventListener('click', e => {
      if (e.target === modalHelp) closeHelp();
    });

    levelSel.onchange = () => loadLevel(Number(levelSel.value));

    const onKeyDown = e => {
      if (!document.body.contains(canvas)) { window.removeEventListener('keydown', onKeyDown); return; }
      if (e.code === 'Space') { e.preventDefault(); setGate(true); }
      if (e.code === 'KeyR') loadLevel(st.lvlIdx);
    };
    const onKeyUp = e => {
      if (e.code === 'Space') setGate(false);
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
