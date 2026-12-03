window.CURRENT_TOPIC = {
  headerTitle: "1-ish • Linzalar va Ko'zgular (Geometrik Optika)",
  content: String.raw`
    <style>
      .phet-wrap { position: relative; max-width: 1120px; margin: 0 auto; user-select: none; font-family: system-ui, -apple-system, sans-serif; }
      .phet-stage { position: relative; background: #090d16; border: 1px solid rgba(56,189,248,0.3); border-radius: 14px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.4); }
      .phet-cnv { width: 100%; height: auto; display: block; cursor: grab; touch-action: none; }
      .phet-cnv:active { cursor: grabbing; }
      
      .phet-top-bar { position: absolute; top: 12px; left: 12px; display: flex; flex-wrap: wrap; gap: 6px; z-index: 10; max-width: calc(100% - 140px); }
      .phet-pill { background: rgba(15, 23, 42, 0.82); backdrop-filter: blur(8px); color: #cbd5e1; border: 1px solid rgba(148, 163, 184, 0.25); padding: 6px 11px; border-radius: 20px; font-size: 0.78rem; font-weight: 600; cursor: pointer; transition: 0.15s; }
      .phet-pill:hover { border-color: #38bdf8; color: #fff; }
      .phet-pill.active { background: #0284c7; color: #fff; border-color: #38bdf8; box-shadow: 0 0 12px rgba(2,132,199,0.5); }

      .phet-drawer-toggle { position: absolute; top: 12px; right: 12px; z-index: 20; background: rgba(15, 23, 42, 0.88); backdrop-filter: blur(8px); color: #38bdf8; border: 1px solid rgba(56, 189, 248, 0.4); padding: 6px 12px; border-radius: 20px; font-size: 0.8rem; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 5px; }
      .phet-drawer { position: absolute; top: 50px; right: 12px; width: 255px; background: rgba(15, 23, 42, 0.9); backdrop-filter: blur(12px); border: 1px solid rgba(148, 163, 184, 0.25); border-radius: 12px; padding: 12px; z-index: 15; color: #e2e8f0; font-size: 0.8rem; display: flex; flex-direction: column; gap: 9px; box-shadow: 0 10px 25px rgba(0,0,0,0.5); transition: opacity 0.2s, transform 0.2s; }
      .phet-drawer.collapsed { opacity: 0; pointer-events: none; transform: translateY(-10px); }
      
      .phet-row { display: flex; flex-direction: column; gap: 3px; }
      .phet-row-head { display: flex; justify-content: space-between; font-weight: 600; color: #94a3b8; }
      .phet-row-head span:last-child { color: #38bdf8; }
      .phet-drawer input[type="range"] { width: 100%; accent-color: #38bdf8; height: 4px; cursor: pointer; }
      
      .phet-obj-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; }
      .phet-obj-btn { background: rgba(30,41,59,0.8); border: 1px solid rgba(148,163,184,0.2); border-radius: 6px; padding: 5px 2px; font-size: 1rem; cursor: pointer; text-align: center; transition: 0.15s; }
      .phet-obj-btn.active { background: rgba(2,132,199,0.35); border-color: #38bdf8; }

      .phet-checks { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; padding-top: 4px; border-top: 1px solid rgba(148,163,184,0.15); }
      .phet-chk { display: flex; align-items: center; gap: 5px; cursor: pointer; font-size: 0.76rem; color: #cbd5e1; }
      
      .phet-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
      .phet-act-btn { background: rgba(30,41,59,0.9); color: #e2e8f0; border: 1px solid rgba(148,163,184,0.25); padding: 6px; border-radius: 7px; font-size: 0.76rem; font-weight: 600; cursor: pointer; }
      .phet-act-btn.primary { background: #0284c7; border-color: #0284c7; color: #fff; }

      .phet-bottom { display: grid; grid-template-columns: 1.4fr 1fr; gap: 10px; margin-top: 10px; }
      @media (max-width: 768px) { .phet-bottom { grid-template-columns: 1fr; } .phet-drawer { width: 230px; } }
      
      .phet-metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
      @media (max-width: 520px) { .phet-metrics { grid-template-columns: 1fr 1fr; } }
      .phet-m { background: rgba(15, 23, 42, 0.85); border: 1px solid rgba(148,163,184,0.2); border-radius: 10px; padding: 8px 10px; font-size: 0.76rem; color: #94a3b8; }
      .phet-m b { display: block; color: #38bdf8; font-size: 0.92rem; margin-top: 2px; }
      
      .phet-tbl-box { background: rgba(15, 23, 42, 0.85); border: 1px solid rgba(148,163,184,0.2); border-radius: 10px; max-height: 92px; overflow-y: auto; }
      .phet-tbl { width: 100%; border-collapse: collapse; font-size: 0.75rem; text-align: center; color: #cbd5e1; }
      .phet-tbl th { background: rgba(30,41,59,0.9); position: sticky; top: 0; padding: 4px; color: #94a3b8; }
      .phet-tbl td { padding: 4px; border-top: 1px solid rgba(148,163,184,0.12); }
    </style>
    <div id="phet-optika-root" class="phet-wrap"></div>
  `,
  onRender(root) {
    const host = root.querySelector('#phet-optika-root');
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

    const st = {
      opticType: 'lens-conv',
      objType: 'candle',
      d: 32,
      fAbs: 16,
      h: 11,
      showAllRays: false,
      showRuler: true,
      showGrid: true,
      drawerOpen: true,
      dragTarget: null,
      rulerX: 160,
      rulerY: 340,
      dragOffsetX: 0,
      dragOffsetY: 0
    };

    const SCALE = 4.8;
    const canvas = el('canvas', { class: 'phet-cnv', width: '920', height: '430' });
    const ctx = canvas.getContext('2d');

    const opticTypes = [
      { id: 'lens-conv', label: '🔍 Yig‘uvchi linza' },
      { id: 'lens-conc', label: '⏳ Sochuvchi linza' },
      { id: 'mirror-conc', label: '🌘 Botik ko‘zgu' },
      { id: 'mirror-conv', label: '🌒 Qavariq ko‘zgu' }
    ];
    const opticBtns = opticTypes.map(t => {
      const b = el('button', { type: 'button', class: `phet-pill ${st.opticType === t.id ? 'active' : ''}`, text: t.label });
      b.onclick = () => {
        st.opticType = t.id;
        opticBtns.forEach(btn => btn.classList.remove('active'));
        b.classList.add('active');
        render();
      };
      return b;
    });

    const toggleBtn = el('button', { type: 'button', class: 'phet-drawer-toggle', text: '⚙️ Sozlamalar' });
    const drawer = el('div', { class: 'phet-drawer' });
    toggleBtn.onclick = () => {
      st.drawerOpen = !st.drawerOpen;
      drawer.classList.toggle('collapsed', !st.drawerOpen);
      toggleBtn.textContent = st.drawerOpen ? '✕ Yopish' : '⚙️ Sozlamalar';
    };

    const objTypes = [
      { id: 'candle', icon: '🕯️', title: 'Sham' },
      { id: 'arrow', icon: '⬆️', title: 'Strelka' },
      { id: 'pencil', icon: '✏️', title: 'Qalam' },
      { id: 'apple', icon: '🍎', title: 'Olma' }
    ];
    const objBtns = objTypes.map(o => {
      const b = el('button', { type: 'button', class: `phet-obj-btn ${st.objType === o.id ? 'active' : ''}`, text: o.icon, title: o.title });
      b.onclick = () => {
        st.objType = o.id;
        objBtns.forEach(btn => btn.classList.remove('active'));
        b.classList.add('active');
        render();
      };
      return b;
    });

    const lblD = el('span', { text: `${st.d} sm` });
    const inpD = el('input', { type: 'range', min: '5', max: '85', value: st.d });
    inpD.oninput = () => { st.d = +inpD.value; lblD.textContent = `${st.d} sm`; render(); };

    const lblF = el('span', { text: `${st.fAbs} sm` });
    const inpF = el('input', { type: 'range', min: '8', max: '35', value: st.fAbs });
    inpF.oninput = () => { st.fAbs = +inpF.value; lblF.textContent = `${st.fAbs} sm`; render(); };

    const lblH = el('span', { text: `${st.h} sm` });
    const inpH = el('input', { type: 'range', min: '4', max: '18', value: st.h });
    inpH.oninput = () => { st.h = +inpH.value; lblH.textContent = `${st.h} sm`; render(); };

    const chkRuler = el('input', { type: 'checkbox', checked: 'true' });
    chkRuler.onchange = () => { st.showRuler = chkRuler.checked; render(); };

    const chkGrid = el('input', { type: 'checkbox', checked: 'true' });
    chkGrid.onchange = () => { st.showGrid = chkGrid.checked; render(); };

    const tbody = el('tbody');
    const btnRec = el('button', { type: 'button', class: 'phet-act-btn primary', text: '+ Jadvalga' });
    const btnReset = el('button', { type: 'button', class: 'phet-act-btn', text: '↺ Tiklash' });

    drawer.append(
      el('div', { class: 'phet-row' }, [
        el('div', { class: 'phet-row-head' }, [el('span', { text: 'Buyum (rasm) turi:' }), el('span', { text: 'Sudrash mumkin' })]),
        el('div', { class: 'phet-obj-grid' }, objBtns)
      ]),
      el('div', { class: 'phet-row' }, [el('div', { class: 'phet-row-head' }, [el('span', { text: 'Buyum masofasi (d):' }), lblD]), inpD]),
      el('div', { class: 'phet-row' }, [el('div', { class: 'phet-row-head' }, [el('span', { text: 'Fokus masofasi (|F|):' }), lblF]), inpF]),
      el('div', { class: 'phet-row' }, [el('div', { class: 'phet-row-head' }, [el('span', { text: 'Buyum o‘lchami (h):' }), lblH]), inpH]),
      el('div', { class: 'phet-checks' }, [
        el('label', { class: 'phet-chk' }, [chkRuler, '📏 Chizg‘ich']),
        el('label', { class: 'phet-chk' }, [chkGrid, '🌐 To‘r chiziq'])
      ]),
      el('div', { class: 'phet-actions' }, [btnRec, btnReset])
    );

    const stage = el('div', { class: 'phet-stage' }, [
      el('div', { class: 'phet-top-bar' }, opticBtns),
      toggleBtn,
      drawer,
      canvas
    ]);

    const mF = el('b', { text: '32.0 sm' });
    const mDptr = el('b', { text: '+6.25 dptr' });
    const mGamma = el('b', { text: '1.00×' });
    const mType = el('b', { text: "Haqiqiy, to'ntarilgan" });

const bottomBar = el('div', { class: 'phet-bottom' }, [
el('div', { class: 'phet-metrics' }, [
el('div', { class: 'phet-m' }, ['Tasvir masofasi (f)', mF]),
el('div', { class: 'phet-m' }, ['Optik kuch (D)', mDptr]),
el('div', { class: 'phet-m' }, ['Kattalashtirish (Γ)', mGamma]),
el('div', { class: 'phet-m' }, ['Tasvir holati', mType])
]),
el('div', { class: 'phet-tbl-box' }, [
el('table', { class: 'phet-tbl' }, [
el('thead', {}, [el('tr', {}, [el('th', { text: 'Optika' }), el('th', { text: 'F' }), el('th', { text: 'd' }), el('th', { text: 'f' }), el('th', { text: 'Γ' })])]),
tbody
])
])
]);
host.append(stage, bottomBar);---

### 2-qism: Canvas grafikasi (nurlar, linza/ko'zgu, buyum rasmlari va chizg'ich chizish)

```javascript
    function drawRay(x1, y1, x2, y2, color, dashed = false) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = dashed ? 1.5 : 2.2;
      ctx.setLineDash(dashed ? [5, 5] : []);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      if (!dashed) {
        const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
        const ang = Math.atan2(y2 - y1, x2 - x1);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(mx + 6 * Math.cos(ang), my + 6 * Math.sin(ang));
        ctx.lineTo(mx - 5 * Math.cos(ang - 0.5), my - 5 * Math.sin(ang - 0.5));
        ctx.lineTo(mx - 5 * Math.cos(ang + 0.5), my - 5 * Math.sin(ang + 0.5));
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    function drawSubject(x, baseY, tipY, alpha = 1, isVirtual = false) {
      const h = baseY - tipY;
      const dir = h >= 0 ? 1 : -1;
      const absH = Math.abs(h);
      if (absH < 2 || absH > 600) return;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(x, baseY);
      ctx.scale(1, dir);

      if (st.objType === 'arrow') {
        ctx.strokeStyle = isVirtual ? '#a855f7' : '#f59e0b';
        ctx.fillStyle = ctx.strokeStyle;
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -absH);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, -absH - 2);
        ctx.lineTo(-7, -absH + 10);
        ctx.lineTo(7, -absH + 10);
        ctx.closePath();
        ctx.fill();
      } else if (st.objType === 'candle') {
        const bodyH = absH * 0.72;
        const w = Math.max(8, absH * 0.18);
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(-w / 2, -bodyH, w, bodyH);
        ctx.strokeStyle = '#94a3b8';
        ctx.strokeRect(-w / 2, -bodyH, w, bodyH);
        ctx.strokeStyle = '#334155';
        ctx.beginPath();
        ctx.moveTo(0, -bodyH);
        ctx.lineTo(0, -bodyH - absH * 0.06);
        ctx.stroke();
        const flameH = absH * 0.24;
        ctx.fillStyle = '#f97316';
        ctx.beginPath();
        ctx.ellipse(0, -bodyH - flameH * 0.55, w * 0.45, flameH * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.ellipse(0, -bodyH - flameH * 0.45, w * 0.22, flameH * 0.3, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (st.objType === 'pencil') {
        const w = Math.max(7, absH * 0.15);
        const tipH = absH * 0.22;
        ctx.fillStyle = '#eab308';
        ctx.fillRect(-w / 2, -(absH - tipH), w, absH - tipH);
        ctx.fillStyle = '#fed7aa';
        ctx.beginPath();
        ctx.moveTo(-w / 2, -(absH - tipH));
        ctx.lineTo(w / 2, -(absH - tipH));
        ctx.lineTo(0, -absH);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        ctx.moveTo(-w * 0.2, -(absH - tipH * 0.35));
        ctx.lineTo(w * 0.2, -(absH - tipH * 0.35));
        ctx.lineTo(0, -absH);
        ctx.closePath();
        ctx.fill();
      } else if (st.objType === 'apple') {
        const r = absH * 0.42;
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(0, -r, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(0, -r * 1.9);
        ctx.lineTo(3, -absH);
        ctx.stroke();
        ctx.fillStyle = '#22c55e';
        ctx.beginPath();
        ctx.ellipse(6, -r * 2.05, 6, 3, -0.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    function drawOpticalElement(cx, cy, halfH) {
      ctx.save();
      if (st.opticType.startsWith('lens')) {
        const isConv = st.opticType === 'lens-conv';
        const grad = ctx.createLinearGradient(cx - 18, cy, cx + 18, cy);
        grad.addColorStop(0, 'rgba(56, 189, 248, 0.38)');
        grad.addColorStop(0.5, 'rgba(186, 230, 253, 0.12)');
        grad.addColorStop(1, 'rgba(56, 189, 248, 0.38)');
        ctx.fillStyle = grad;
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2.2;

        ctx.beginPath();
        if (isConv) {
          ctx.moveTo(cx, cy - halfH);
          ctx.quadraticCurveTo(cx + 24, cy, cx, cy + halfH);
          ctx.quadraticCurveTo(cx - 24, cy, cx, cy - halfH);
        } else {
          ctx.moveTo(cx - 14, cy - halfH);
          ctx.lineTo(cx + 14, cy - halfH);
          ctx.quadraticCurveTo(cx + 3, cy, cx + 14, cy + halfH);
          ctx.lineTo(cx - 14, cy + halfH);
          ctx.quadraticCurveTo(cx - 3, cy, cx - 14, cy - halfH);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        const isConc = st.opticType === 'mirror-conc';
        const curve = isConc ? -26 : 26;
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cx, cy - halfH);
        ctx.quadraticCurveTo(cx + curve, cy, cx, cy + halfH);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(148, 163, 184, 0.5)';
        ctx.lineWidth = 1.5;
        for (let y = -halfH + 10; y <= halfH - 10; y += 12) {
          const t = (y + halfH) / (2 * halfH);
          const bx = cx + 2 * (1 - t) * t * curve;
          ctx.beginPath();
          ctx.moveTo(bx, cy + y);
          ctx.lineTo(bx + 8, cy + y - 6);
          ctx.stroke();
        }
      }

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(cx, cy - halfH - 10);
      ctx.lineTo(cx, cy + halfH + 10);
      ctx.stroke();
      ctx.restore();
    }

    function drawRuler() {
      if (!st.showRuler) return;
      const rw = 360, rh = 34;
      ctx.save();
      ctx.translate(st.rulerX, st.rulerY);
      ctx.fillStyle = 'rgba(250, 204, 21, 0.88)';
      ctx.strokeStyle = '#ca8a04';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(0, 0, rw, rh, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#1e293b';
      ctx.font = 'bold 10px sans-serif';
      for (let cm = 0; cm <= 70; cm += 2) {
        const px = 12 + cm * SCALE;
        if (px > rw - 10) break;
        const isMajor = cm % 10 === 0;
        ctx.beginPath();
        ctx.moveTo(px, 0);
        ctx.lineTo(px, isMajor ? 14 : 8);
        ctx.stroke();
        if (isMajor) ctx.fillText(`${cm}`, px - 6, 26);
      }
      ctx.restore();
    }

3-qism: Fizik hisob-kitoblar, asosiy render sikli va sichqoncha/sensor boshqaruvi

javascript
    function render() {
      const W = canvas.width, H = canvas.height;
      const cx = W / 2, cy = H / 2 + 15;
      const halfH = 140;

      ctx.fillStyle = '#090d16';
      ctx.fillRect(0, 0, W, H);

      if (st.showGrid) {
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
        ctx.lineWidth = 1;
        const step = 5 * SCALE;
        for (let x = cx % step; x < W; x += step) {
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
        }
        for (let y = cy % step; y < H; y += step) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
        }
      }

      ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(W, cy);
      ctx.stroke();

      const fPx = st.fAbs * SCALE;
      [-2, -1, 1, 2].forEach(mult => {
        const fx = cx + mult * fPx;
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(fx, cy, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = '600 12px sans-serif';
        ctx.fillText(Math.abs(mult) === 1 ? 'F' : '2F', fx - 7, cy + 18);
      });

      drawOpticalElement(cx, cy, halfH);

      const isLens = st.opticType.startsWith('lens');
      const isConverging = st.opticType === 'lens-conv' || st.opticType === 'mirror-conc';
      const F = isConverging ? st.fAbs : -st.fAbs;
      const d = st.d;

      const objX = cx - d * SCALE;
      const objTopY = cy - st.h * SCALE;

      let fVal, gamma, imgX, imgTopY, isReal, descText;
      if (Math.abs(d - F) < 0.1) {
        fVal = Infinity;
        gamma = Infinity;
        descText = 'Tasvir cheksizlikda';
      } else {
        fVal = (d * F) / (d - F);
        gamma = Math.abs(fVal / d);
        isReal = fVal > 0;
        const sideSign = isLens ? 1 : -1;
        imgX = cx + sideSign * fVal * SCALE;
        const imgH = st.h * (fVal / d);
        imgTopY = cy + imgH * SCALE;

        const sizeStr = Math.abs(gamma - 1) < 0.04 ? 'teng' : (gamma > 1 ? 'kattalashgan' : 'kichraygan');
        descText = isReal ? `Haqiqiy, to'ntarilgan, ${sizeStr}` : `Mavhum, to'g'ri, ${sizeStr}`;
      }

      const c1 = '#facc15', c2 = '#4ade80';
      if (isLens) {
        const focusRight = isConverging ? cx + fPx : cx - fPx;
        drawRay(objX, objTopY, cx, objTopY, c1);
        const slope1 = (cy - objTopY) / (focusRight - cx);
        drawRay(cx, objTopY, W, objTopY + slope1 * (W - cx), c1);
        if (!isConverging || d < st.fAbs) {
          drawRay(cx, objTopY, 0, objTopY - slope1 * cx, c1, true);
        }

        const slope2 = (cy - objTopY) / (cx - objX);
        drawRay(objX, objTopY, W, cy + slope2 * (W - cx), c2);
        if (!isReal && Number.isFinite(fVal)) {
          drawRay(objX, objTopY, 0, objTopY - slope2 * objX, c2, true);
        }
      } else {
        const focusMirror = isConverging ? cx - fPx : cx + fPx;
        drawRay(objX, objTopY, cx, objTopY, c1);
        const slope1 = (cy - objTopY) / (focusMirror - cx);
        drawRay(cx, objTopY, 0, objTopY - slope1 * cx, c1);
        if (!isReal) {
          drawRay(cx, objTopY, W, objTopY + slope1 * (W - cx), c1, true);
        }

        drawRay(objX, objTopY, cx, cy, c2);
        const slope2 = -(cy - objTopY) / (cx - objX);
        drawRay(cx, cy, 0, cy - slope2 * cx, c2);
        if (!isReal) {
          drawRay(cx, cy, W, cy + slope2 * (W - cx), c2, true);
        }
      }

      drawSubject(objX, cy, objTopY, 1, false);
      if (Number.isFinite(fVal) && Math.abs(imgX - cx) < 1500) {
        drawSubject(imgX, cy, imgTopY, isReal ? 0.92 : 0.55, !isReal);
      }

      drawRuler();

      mF.textContent = Number.isFinite(fVal) ? `${fVal.toFixed(1)} sm` : '∞';
      mDptr.textContent = `${(100 / F).toFixed(2)} dptr`;
      mGamma.textContent = Number.isFinite(gamma) ? `${gamma.toFixed(2)}×` : '∞';
      mType.textContent = descText;
    }

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: (clientX - rect.left) * (canvas.width / rect.width),
        y: (clientY - rect.top) * (canvas.height / rect.height)
      };
    }

    canvas.addEventListener('pointerdown', e => {
      const p = getPos(e);
      const cx = canvas.width / 2;
      const objX = cx - st.d * SCALE;

      if (st.showRuler && p.x >= st.rulerX && p.x <= st.rulerX + 360 && p.y >= st.rulerY && p.y <= st.rulerY + 34) {
        st.dragTarget = 'ruler';
        st.dragOffsetX = p.x - st.rulerX;
        st.dragOffsetY = p.y - st.rulerY;
        return;
      }

      if (Math.abs(p.x - objX) < 35) {
        st.dragTarget = 'object';
      }
    });

    window.addEventListener('pointermove', e => {
      if (!st.dragTarget) return;
      const p = getPos(e);
      if (st.dragTarget === 'ruler') {
        st.rulerX = Math.max(0, Math.min(canvas.width - 360, p.x - st.dragOffsetX));
        st.rulerY = Math.max(0, Math.min(canvas.height - 34, p.y - st.dragOffsetY));
        render();
      } else if (st.dragTarget === 'object') {
        const cx = canvas.width / 2;
        const newD = Math.round(Math.max(5, Math.min(85, (cx - p.x) / SCALE)));
        st.d = newD;
        inpD.value = newD;
        lblD.textContent = `${newD} sm`;
        render();
      }
    });

    window.addEventListener('pointerup', () => { st.dragTarget = null; });

    btnRec.onclick = () => {
      const isConv = st.opticType === 'lens-conv' || st.opticType === 'mirror-conc';
      const F = isConv ? st.fAbs : -st.fAbs;
      const fVal = Math.abs(st.d - F) < 0.1 ? Infinity : (st.d * F) / (st.d - F);
      const gamma = Number.isFinite(fVal) ? Math.abs(fVal / st.d).toFixed(2) + '×' : '∞';
      const shortName = { 'lens-conv': 'Yig‘. linza', 'lens-conc': 'Soch. linza', 'mirror-conc': 'Bot. ko‘zgu', 'mirror-conv': 'Qav. ko‘zgu' }[st.opticType];

      tbody.prepend(el('tr', {}, [
        el('td', { text: shortName }),
        el('td', { text: `${F > 0 ? '+' : ''}${F}` }),
        el('td', { text: `${st.d}` }),
        el('td', { text: Number.isFinite(fVal) ? fVal.toFixed(1) : '∞' }),
        el('td', { text: gamma })
      ]));
    };

    btnReset.onclick = () => {
      st.d = 32; st.fAbs = 16; st.h = 11;
      inpD.value = 32; lblD.textContent = '32 sm';
      inpF.value = 16; lblF.textContent = '16 sm';
      inpH.value = 11; lblH.textContent = '11 sm';
      tbody.innerHTML = '';
      render();
    };

    render();
  }
};
