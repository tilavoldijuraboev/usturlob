window.CURRENT_TOPIC = {
  headerTitle: "🔦 Fotonika Laboratoriyasi — Kvant Optik Trassirovka",
  content: String.raw`
<style>
  .pho-wrap { max-width: 1140px; margin: 0 auto; user-select: none; }
  .pho-grid { display: grid; grid-template-columns: 2.35fr 1fr; gap: 12px; align-items: stretch; }
  .pho-stage { border-radius: 14px; overflow: hidden; border: 1px solid rgba(56,189,248,0.35); background: #030711; box-shadow: 0 12px 32px rgba(0,0,0,0.5); }
  .pho-cnv { display: block; width: 100%; height: 100%; touch-action: none; cursor: grab; }
  .pho-cnv:active { cursor: grabbing; }
  .pho-side { display: flex; flex-direction: column; justify-content: space-between; gap: 8px; padding: 12px; border-radius: 14px; background: #0f172a; border: 1px solid rgba(148,163,184,0.25); color: #e2e8f0; font-size: 0.85em; }
  .pho-box { padding: 8px 10px; border-radius: 10px; background: rgba(30,41,59,0.78); border: 1px solid rgba(148,163,184,0.18); }
  .pho-row { display: flex; gap: 6px; align-items: center; }
  .pho-btn { flex: 1; padding: 7px 8px; border-radius: 8px; border: 1px solid rgba(56,189,248,0.45); background: rgba(2,132,199,0.15); color: #bae6fd; cursor: pointer; font-weight: 600; font-size: 0.84em; transition: 0.15s; text-align: center; }
  .pho-btn:hover, .pho-btn.active { background: #0284c7; color: #fff; border-color: #38bdf8; }
  .pho-sl { width: 100%; accent-color: #38bdf8; cursor: pointer; margin-top: 4px; }
  .pho-help { display: none; padding: 8px 10px; border-radius: 8px; background: rgba(2,132,199,0.12); border-left: 3px solid #38bdf8; font-size: 0.81em; line-height: 1.45; color: #cbd5e1; }
  @media (max-width: 860px) { .pho-grid { grid-template-columns: 1fr; } }
</style>
<div id="pho-root" class="pho-wrap"></div>
`,
  onRender(root) {
    const host = root.querySelector('#pho-root');
    if (!host) return;

    const el = (t, a = {}, c = []) => {
      const n = document.createElement(t);
      Object.entries(a).forEach(([k, v]) => k === 'class' ? n.className = v : k === 'text' ? n.textContent = v : k === 'style' ? n.style.cssText = v : n.setAttribute(k, v));
      c.forEach(x => n.appendChild(typeof x === 'string' ? document.createTextNode(x) : x));
      return n;
    };

    const cnv = el('canvas', { class: 'pho-cnv', width: '860', height: '520' });
    const ctx = cnv.getContext('2d');

    const sel = el('select', { class: 'pho-btn', style: 'background:#0f172a;text-align:left;flex:2.5;' });
    const btnHelp = el('button', { type: 'button', class: 'pho-btn', text: '❓ Yo‘riqnoma' });

    const helpBox = el('div', { class: 'pho-help' }, [
      el('div', { text: '• Elementni tanlash: Stol ustidagi ko‘zgu, prizma yoki bo‘luvchi ustiga bosing (sichqoncha/barmoq bilan surish mumkin).' }),
      el('div', { text: '• Burchakni sozlash: Tanlangan elementni burchak slayderi yoki [−1° / +1°] tugmalari bilan burib, barcha fotodetektorlarni nurlantiring.' }),
      el('div', { text: '• Dispersiya: Oq lazer prizmadan o‘tganda Qizil (650 nm), Yashil (532 nm) va Ko‘k (450 nm) nurlarga ajraladi.' })
    ]);
    btnHelp.onclick = () => {
      const open = helpBox.style.display === 'block';
      helpBox.style.display = open ? 'none' : 'block';
      btnHelp.classList.toggle('active', !open);
    };

    const lblStatus = el('div', { style: 'font-weight:700;color:#34d399;', text: 'Detektorlar: 0 / 1 faol' });
    const lblSelected = el('div', { style: 'font-weight:600;color:#38bdf8;', text: 'Tanlangan: Yassi Ko‘zgu #1' });
    const lblAng = el('span', { style: 'font-family:monospace;color:#fbbf24;font-weight:700;', text: '45°' });
    const inpAng = el('input', { type: 'range', class: 'pho-sl', min: '0', max: '359', step: '1', value: '45' });

    const btnM5 = el('button', { type: 'button', class: 'pho-btn', text: '−5°' });
    const btnM1 = el('button', { type: 'button', class: 'pho-btn', text: '−1°' });
    const btnP1 = el('button', { type: 'button', class: 'pho-btn', text: '+1°' });
    const btnP5 = el('button', { type: 'button', class: 'pho-btn', text: '+5°' });

    const boxIndex = el('div', { class: 'pho-box', style: 'display:none;' });
    const lblN = el('span', { style: 'font-family:monospace;color:#c084fc;font-weight:700;', text: 'n = 1.52' });
    const inpN = el('input', { type: 'range', class: 'pho-sl', min: '1.15', max: '2.40', step: '0.01', value: '1.52' });
    boxIndex.appendChild(el('div', { style: 'display:flex;justify-content:space-between;' }, [el('span', { text: 'Sindirish ko‘rsatkichi (n):' }), lblN]));
    boxIndex.appendChild(inpN);

    const lblTelemetry = el('div', { style: 'font-family:monospace;font-size:0.86em;line-height:1.55;color:#cbd5e1;', text: 'α = 45.0° | β = 45.0°\nλ = 532 nm | E = 2.33 eV' });

    const btnReset = el('button', { type: 'button', class: 'pho-btn', text: '↺ Tajribani tiklash' });
    const btnNext = el('button', { type: 'button', class: 'pho-btn', text: 'Keyingi tajriba ➔' });

    const side = el('div', { class: 'pho-side' }, [
      el('div', { class: 'pho-box' }, [el('div', { class: 'pho-row' }, [sel, btnHelp]), el('div', { style: 'margin-top:6px;' }, [lblStatus])]),
      helpBox,
      el('div', { class: 'pho-box' }, [
        lblSelected,
        el('div', { style: 'display:flex;justify-content:space-between;margin-top:5px;' }, [el('span', { text: 'Burilish burchagi (θ):' }), lblAng]),
        inpAng,
        el('div', { class: 'pho-row', style: 'margin-top:6px;' }, [btnM5, btnM1, btnP1, btnP5])
      ]),
      boxIndex,
      el('div', { class: 'pho-box' }, [
        el('div', { style: 'font-weight:600;color:#94a3b8;margin-bottom:3px;', text: 'Optik O‘lchov Telemetriyasi:' }),
        lblTelemetry
      ]),
      el('div', { class: 'pho-row' }, [btnReset, btnNext])
    ]);

    host.appendChild(el('div', { class: 'pho-grid' }, [el('div', { class: 'pho-stage' }, [cnv]), side]));
    // Spektral to'lqin uzunliklari va foton energiyalari (E = hc / λ)
    const SPECTRA = {
      white: { color: '#f8fafc', glow: '#38bdf8', wl: 550, ev: 2.25, nShift: 0 },
      red: { color: '#ef4444', glow: '#f87171', wl: 650, ev: 1.91, nShift: -0.04 },
      green: { color: '#10b981', glow: '#34d399', wl: 532, ev: 2.33, nShift: 0.0 },
      blue: { color: '#3b82f6', glow: '#60a5fa', wl: 450, ev: 2.76, nShift: 0.05 }
    };

    // 5 ta akademik optika tajribasi
    const EXPERIMENTS = [
      {
        name: "1-tajriba: Ko'p karrali qaytish geometriyasi",
        laser: { x: 90, y: 140, angle: 0, spec: 'green' },
        detectors: [{ x: 750, y: 390, r: 22, req: 'green' }],
        walls: [{ x: 380, y: 60, w: 22, h: 250 }, { x: 540, y: 210, w: 22, h: 250 }],
        elements: [
          { id: 1, type: 'mirror', label: 'Yassi Ko‘zgu #1', x: 260, y: 140, angle: 120, len: 86, movable: true },
          { id: 2, type: 'mirror', label: 'Yassi Ko‘zgu #2', x: 260, y: 410, angle: 30, len: 86, movable: true },
          { id: 3, type: 'mirror', label: 'Yassi Ko‘zgu #3', x: 640, y: 140, angle: 135, len: 86, movable: true }
        ]
      },
      {
        name: "2-tajriba: Optik Birlashma (50/50 Beam Splitter)",
        laser: { x: 85, y: 260, angle: 0, spec: 'blue' },
        detectors: [
          { x: 430, y: 75, r: 21, req: 'blue' },
          { x: 760, y: 410, r: 21, req: 'blue' }
        ],
        walls: [{ x: 560, y: 170, w: 22, h: 170 }],
        elements: [
          { id: 1, type: 'splitter', label: 'Nur Bo‘luvchi (50/50)', x: 430, y: 260, angle: 135, len: 84, movable: false },
          { id: 2, type: 'mirror', label: 'Yassi Ko‘zgu #1', x: 660, y: 260, angle: 120, len: 86, movable: true },
          { id: 3, type: 'mirror', label: 'Yassi Ko‘zgu #2', x: 660, y: 410, angle: 45, len: 86, movable: true }
        ]
      },
      {
        name: "3-tajriba: Koshi Dispersiyasi (Oq nurni ajratish)",
        laser: { x: 85, y: 260, angle: 0, spec: 'white' },
        detectors: [
          { x: 750, y: 150, r: 21, req: 'red' },
          { x: 750, y: 380, r: 21, req: 'blue' }
        ],
        walls: [{ x: 540, y: 235, w: 22, h: 55 }],
        elements: [
          { id: 1, type: 'prism', label: 'Flint Shisha Prizma', x: 330, y: 260, angle: 0, size: 95, n: 1.62, movable: false },
          { id: 2, type: 'mirror', label: 'Qizil Yo‘l Ko‘zgusi', x: 570, y: 150, angle: 170, len: 84, movable: true },
          { id: 3, type: 'mirror', label: 'Ko‘k Yo‘l Ko‘zgusi', x: 570, y: 375, angle: 10, len: 84, movable: true }
        ]
      },
      {
        name: "4-tajriba: Snellius Sinish Qonuni (n₁sinα = n₂sinβ)",
        laser: { x: 85, y: 150, angle: 28, spec: 'green' },
        detectors: [{ x: 760, y: 350, r: 21, req: 'green' }],
        walls: [
          { x: 560, y: 40, w: 22, h: 255 },
          { x: 560, y: 385, w: 22, h: 95 }
        ],
        elements: [
          { id: 1, type: 'block', label: 'Optik Shisha Blok (n)', x: 360, y: 270, angle: 0, w: 150, h: 220, n: 1.35, movable: false },
          { id: 2, type: 'mirror', label: 'Yo‘naltiruvchi Ko‘zgu', x: 670, y: 350, angle: 90, len: 84, movable: true }
        ]
      },
      {
        name: "5-tajriba: Kvant Fotonika Kaskadi",
        laser: { x: 80, y: 260, angle: 0, spec: 'white' },
        detectors: [
          { x: 760, y: 110, r: 20, req: 'red' },
          { x: 760, y: 260, r: 20, req: 'green' },
          { x: 760, y: 410, r: 20, req: 'blue' }
        ],
        walls: [{ x: 470, y: 40, w: 20, h: 110 }, { x: 470, y: 370, w: 20, h: 110 }],
        elements: [
          { id: 1, type: 'prism', label: 'Dispersiya Prizmasi', x: 260, y: 260, angle: 0, size: 95, n: 1.65, movable: false },
          { id: 2, type: 'mirror', label: 'Ko‘zgu #1', x: 560, y: 130, angle: 165, len: 82, movable: true },
          { id: 3, type: 'mirror', label: 'Ko‘zgu #2', x: 560, y: 390, angle: 15, len: 82, movable: true }
        ]
      }
    ];

    EXPERIMENTS.forEach((ex, i) => sel.appendChild(el('option', { value: String(i), text: ex.name })));

    const st = {
      idx: 0,
      selectedId: 1,
      dragging: false,
      dragOffset: { x: 0, y: 0 },
      elements: [],
      detectors: [],
      rays: [],
      lastAngles: { alpha: 0, beta: 0, spec: 'green' },
      solved: false
    };

    // Kesmalar kesishish nuqtasini topuvchi vektorli funksiya
    function intersectSeg(ox, oy, dx, dy, x1, y1, x2, y2) {
      const vx = x2 - x1, vy = y2 - y1;
      const denom = dx * vy - dy * vx;
      if (Math.abs(denom) < 1e-7) return null;
      const t = ((x1 - ox) * vy - (y1 - oy) * vx) / denom;
      const u = ((x1 - ox) * dy - (y1 - oy) * dx) / denom;
      if (t > 0.5 && u >= 0 && u <= 1) {
        const len = Math.hypot(vx, vy) || 1;
        let nx = -vy / len, ny = vx / len;
        if (dx * nx + dy * ny > 0) { nx = -nx; ny = -ny; }
        return { t, x: ox + dx * t, y: oy + dy * t, nx, ny };
      }
      return null;
    }

    // Snellius sinishi va To'la Ichki Qaytish (TIR)
    function refractOrTIR(dx, dy, nx, ny, n1, n2) {
      const cosI = -(dx * nx + dy * ny);
      const eta = n1 / n2;
      const k = 1 - eta * eta * (1 - cosI * cosI);
      const alpha = Math.acos(Math.min(1, Math.max(0, cosI))) * (180 / Math.PI);
      if (k < 0) {
        // To'la ichki qaytish (Total Internal Reflection)
        const rx = dx + 2 * cosI * nx, ry = dy + 2 * cosI * ny;
        return { dx: rx, dy: ry, alpha, beta: alpha, tir: true };
      }
      const scale = eta * cosI - Math.sqrt(k);
      const tx = eta * dx + scale * nx, ty = eta * dy + scale * ny;
      const mag = Math.hypot(tx, ty) || 1;
      const cosT = Math.sqrt(k);
      const beta = Math.acos(Math.min(1, Math.max(0, cosT))) * (180 / Math.PI);
      return { dx: tx / mag, dy: ty / mag, alpha, beta, tir: false };
    }

    function getPolygonEdges(elObj) {
      const rad = (elObj.angle * Math.PI) / 180;
      const cos = Math.cos(rad), sin = Math.sin(rad);
      const rot = (lx, ly) => ({ x: elObj.x + lx * cos - ly * sin, y: elObj.y + lx * sin + ly * cos });

      if (elObj.type === 'mirror' || elObj.type === 'splitter') {
        const h = elObj.len / 2;
        const p1 = rot(-h, 0), p2 = rot(h, 0);
        return [{ x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y }];
      }
      if (elObj.type === 'prism') {
        const R = elObj.size * 0.58;
        const pts = [0, 1, 2].map(k => {
          const a = -Math.PI / 2 + (k * 2 * Math.PI) / 3;
          return rot(Math.cos(a) * R, Math.sin(a) * R);
        });
        return [
          { x1: pts[0].x, y1: pts[0].y, x2: pts[1].x, y2: pts[1].y },
          { x1: pts[1].x, y1: pts[1].y, x2: pts[2].x, y2: pts[2].y },
          { x1: pts[2].x, y1: pts[2].y, x2: pts[0].x, y2: pts[0].y }
        ];
      }
      if (elObj.type === 'block') {
        const hw = elObj.w / 2, hh = elObj.h / 2;
        const pts = [rot(-hw, -hh), rot(hw, -hh), rot(hw, hh), rot(-hw, hh)];
        return [
          { x1: pts[0].x, y1: pts[0].y, x2: pts[1].x, y2: pts[1].y },
          { x1: pts[1].x, y1: pts[1].y, x2: pts[2].x, y2: pts[2].y },
          { x1: pts[2].x, y1: pts[2].y, x2: pts[3].x, y2: pts[3].y },
          { x1: pts[3].x, y1: pts[3].y, x2: pts[0].x, y2: pts[0].y }
        ];
      }
      return [];
    }
    function traceRay(ox, oy, dx, dy, specKey, insideId, depth) {
      if (depth > 14) return;
      const lv = EXPERIMENTS[st.idx];
      let best = { t: 1100, type: 'none' };

      // 1. Tashqi devorlar
      const bounds = [
        { x1: 16, y1: 16, x2: cnv.width - 16, y2: 16 },
        { x1: cnv.width - 16, y1: 16, x2: cnv.width - 16, y2: cnv.height - 16 },
        { x1: cnv.width - 16, y1: cnv.height - 16, x2: 16, y2: cnv.height - 16 },
        { x1: 16, y1: cnv.height - 16, x2: 16, y2: 16 }
      ];
      for (const b of bounds) {
        const hit = intersectSeg(ox, oy, dx, dy, b.x1, b.y1, b.x2, b.y2);
        if (hit && hit.t < best.t) best = { ...hit, type: 'wall' };
      }

      // 2. Ichki to'siq devorlari
      for (const wl of lv.walls) {
        const wEdges = [
          { x1: wl.x, y1: wl.y, x2: wl.x + wl.w, y2: wl.y },
          { x1: wl.x + wl.w, y1: wl.y, x2: wl.x + wl.w, y2: wl.y + wl.h },
          { x1: wl.x + wl.w, y1: wl.y + wl.h, x2: wl.x, y2: wl.y + wl.h },
          { x1: wl.x, y1: wl.y + wl.h, x2: wl.x, y2: wl.y }
        ];
        for (const e of wEdges) {
          const hit = intersectSeg(ox, oy, dx, dy, e.x1, e.y1, e.x2, e.y2);
          if (hit && hit.t < best.t) best = { ...hit, type: 'wall' };
        }
      }

      // 3. Fotodetektorlar (doira bilan kesishish)
      for (const det of st.detectors) {
        const fx = ox - det.x, fy = oy - det.y;
        const b = 2 * (fx * dx + fy * dy);
        const c = fx * fx + fy * fy - det.r * det.r;
        const disc = b * b - 4 * c;
        if (disc >= 0) {
          const t = (-b - Math.sqrt(disc)) / 2;
          if (t > 0.5 && t < best.t) {
            best = { t, x: ox + dx * t, y: oy + dy * t, type: 'detector', det };
          }
        }
      }

      // 4. Optik elementlar
      for (const elObj of st.elements) {
        const edges = getPolygonEdges(elObj);
        for (const e of edges) {
          const hit = intersectSeg(ox, oy, dx, dy, e.x1, e.y1, e.x2, e.y2);
          if (hit && hit.t < best.t) {
            best = { ...hit, type: 'element', elObj };
          }
        }
      }

      st.rays.push({ x1: ox, y1: oy, x2: best.x, y2: best.y, specKey });

      if (best.type === 'detector') {
        if (best.det.req === specKey || specKey === 'white') {
          best.det.active = true;
        }
        return;
      }

      if (best.type === 'element') {
        const obj = best.elObj;
        const cosI = -(dx * best.nx + dy * best.ny);
        const alpha = Math.acos(Math.min(1, Math.max(0, cosI))) * (180 / Math.PI);

        if (obj.id === st.selectedId) {
          st.lastAngles = { alpha, beta: alpha, spec: specKey };
        }

        if (obj.type === 'mirror') {
          const rx = dx + 2 * cosI * best.nx, ry = dy + 2 * cosI * best.ny;
          traceRay(best.x, best.y, rx, ry, specKey, insideId, depth + 1);
        } else if (obj.type === 'splitter') {
          const rx = dx + 2 * cosI * best.nx, ry = dy + 2 * cosI * best.ny;
          traceRay(best.x, best.y, rx, ry, specKey, insideId, depth + 1);
          traceRay(best.x + dx * 1.5, best.y + dy * 1.5, dx, dy, specKey, insideId, depth + 1);
        } else if (obj.type === 'prism' || obj.type === 'block') {
          const channels = (obj.type === 'prism' && specKey === 'white') ? ['red', 'green', 'blue'] : [specKey];
          for (const ch of channels) {
            const specInfo = SPECTRA[ch];
            const nGlass = obj.n + specInfo.nShift;
            const entering = insideId !== obj.id;
            const n1 = entering ? 1.0 : nGlass;
            const n2 = entering ? nGlass : 1.0;
            const res = refractOrTIR(dx, dy, best.nx, best.ny, n1, n2);
            if (obj.id === st.selectedId) {
              st.lastAngles = { alpha: res.alpha, beta: res.beta, spec: ch };
            }
            const nextInside = res.tir ? insideId : (entering ? obj.id : null);
            traceRay(best.x + res.dx * 1.2, best.y + res.dy * 1.2, res.dx, res.dy, ch, nextInside, depth + 1);
          }
        }
      }
    }

    function recomputeOptics() {
      const lv = EXPERIMENTS[st.idx];
      st.rays = [];
      st.detectors.forEach(d => { d.active = false; });
      const rad = (lv.laser.angle * Math.PI) / 180;
      traceRay(lv.laser.x, lv.laser.y, Math.cos(rad), Math.sin(rad), lv.laser.spec, null, 0);

      const activeCnt = st.detectors.filter(d => d.active).length;
      st.solved = activeCnt === st.detectors.length;
      lblStatus.textContent = st.solved
        ? `Detektorlar: ${activeCnt} / ${st.detectors.length} — TAJRIBA YAKUNLANDI`
        : `Detektorlar: ${activeCnt} / ${st.detectors.length} faol`;
      btnNext.classList.toggle('active', st.solved);

      const spInfo = SPECTRA[st.lastAngles.spec] || SPECTRA.green;
      lblTelemetry.textContent =
        `α = ${st.lastAngles.alpha.toFixed(1)}° | β = ${st.lastAngles.beta.toFixed(1)}°\n` +
        `λ = ${spInfo.wl} nm | E = ${spInfo.ev.toFixed(2)} eV`;
    }

    function syncPanel() {
      const selObj = st.elements.find(e => e.id === st.selectedId) || st.elements[0];
      if (!selObj) return;
      st.selectedId = selObj.id;
      lblSelected.textContent = `Tanlangan: ${selObj.label}`;
      inpAng.value = String(Math.round(selObj.angle));
      lblAng.textContent = `${Math.round(selObj.angle)}°`;

      if (selObj.type === 'prism' || selObj.type === 'block') {
        boxIndex.style.display = 'block';
        inpN.value = String(selObj.n);
        lblN.textContent = `n = ${selObj.n.toFixed(2)}`;
      } else {
        boxIndex.style.display = 'none';
      }
    }

    function loadExperiment(i) {
      st.idx = (i + EXPERIMENTS.length) % EXPERIMENTS.length;
      sel.value = String(st.idx);
      const lv = EXPERIMENTS[st.idx];
      st.elements = lv.elements.map(e => ({ ...e }));
      st.detectors = lv.detectors.map(d => ({ ...d, active: false }));
      st.selectedId = st.elements[0].id;
      syncPanel();
      recomputeOptics();
      draw();
    }

    function draw() {
      const w = cnv.width, h = cnv.height, lv = EXPERIMENTS[st.idx];
      ctx.fillStyle = '#030711';
      ctx.fillRect(0, 0, w, h);

      // Optik stol millimetrli koordinata to'ri
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
      ctx.lineWidth = 1;
      for (let x = 16; x < w - 16; x += 35) { ctx.beginPath(); ctx.moveTo(x, 16); ctx.lineTo(x, h - 16); ctx.stroke(); }
      for (let y = 16; y < h - 16; y += 35) { ctx.beginPath(); ctx.moveTo(16, y); ctx.lineTo(w - 16, y); ctx.stroke(); }

      // Stol chegarasi va to'siq devorlar
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 4;
      ctx.strokeRect(16, 16, w - 32, h - 32);

      ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.5;
      for (const wl of lv.walls) {
        ctx.fillRect(wl.x, wl.y, wl.w, wl.h);
        ctx.strokeRect(wl.x, wl.y, wl.w, wl.h);
      }

      // Lazer nurlari (neon porlash bilan)
      for (const r of st.rays) {
        const sp = SPECTRA[r.specKey] || SPECTRA.green;
        ctx.save();
        ctx.strokeStyle = sp.color;
        ctx.shadowColor = sp.glow;
        ctx.shadowBlur = 12;
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(r.x1, r.y1); ctx.lineTo(r.x2, r.y2); ctx.stroke();
        ctx.restore();
      }

      // Lazer manbai
      ctx.save();
      ctx.translate(lv.laser.x, lv.laser.y);
      ctx.rotate((lv.laser.angle * Math.PI) / 180);
      ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
      ctx.fillRect(-26, -14, 42, 28); ctx.strokeRect(-26, -14, 42, 28);
      ctx.fillStyle = SPECTRA[lv.laser.spec].color;
      ctx.beginPath(); ctx.arc(16, 0, 5, 0, 6.283); ctx.fill();
      ctx.restore();

      // Fotodetektorlar
      for (const d of st.detectors) {
        const sp = SPECTRA[d.req];
        ctx.save();
        ctx.fillStyle = d.active ? sp.color : 'rgba(15, 23, 42, 0.9)';
        ctx.strokeStyle = sp.color;
        ctx.lineWidth = 3;
        if (d.active) { ctx.shadowColor = sp.glow; ctx.shadowBlur = 18; }
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.283); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ffffff'; ctx.font = 'bold 10px monospace'; ctx.textAlign = 'center';
        ctx.fillText(`${sp.wl}nm`, d.x, d.y + 3);
        ctx.restore();
      }

      // Optik elementlar
      for (const elObj of st.elements) {
        const isSel = elObj.id === st.selectedId;
        ctx.save();
        if (isSel) {
          ctx.strokeStyle = 'rgba(251, 191, 36, 0.5)';
          ctx.lineWidth = 1.5;
          ctx.setLineDash([4, 4]);
          ctx.beginPath(); ctx.arc(elObj.x, elObj.y, 52, 0, 6.283); ctx.stroke();
          ctx.setLineDash([]);
        }

        const edges = getPolygonEdges(elObj);
        if (elObj.type === 'mirror' || elObj.type === 'splitter') {
          const e = edges[0];
          ctx.strokeStyle = elObj.type === 'mirror' ? '#38bdf8' : '#c084fc';
          ctx.lineWidth = elObj.type === 'mirror' ? 5 : 3.5;
          if (elObj.type === 'splitter') ctx.setLineDash([6, 4]);
          ctx.beginPath(); ctx.moveTo(e.x1, e.y1); ctx.lineTo(e.x2, e.y2); ctx.stroke();
        } else {
          ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 2;
          ctx.beginPath();
          edges.forEach((e, idx) => idx === 0 ? ctx.moveTo(e.x1, e.y1) : ctx.lineTo(e.x1, e.y1));
          ctx.closePath();
          ctx.fill(); ctx.stroke();
        }
        ctx.restore();
      }
    }

    // Interaktiv tanlash va surish
    function getPos(e) {
      const rect = cnv.getBoundingClientRect();
      const t = (e.touches && e.touches.length > 0) ? e.touches[0] : e;
      return {
        x: ((t.clientX - rect.left) / rect.width) * cnv.width,
        y: ((t.clientY - rect.top) / rect.height) * cnv.height
      };
    }

    function onDown(e) {
      const p = getPos(e);
const hit = st.elements.find(elObj => Math.hypot(elObj.x - p.x, elObj.y - p.y) < 48);
if (hit) {
st.selectedId = hit.id;
syncPanel();
if (hit.movable) {
st.dragging = true;
st.dragOffset = { x: hit.x - p.x, y: hit.y - p.y };
}
recomputeOptics();
draw();
}
}
function onMove(e) {
if (!st.dragging) return;
if (e.cancelable) e.preventDefault();
const p = getPos(e);
const selObj = st.elements.find(elObj => elObj.id === st.selectedId);
if (selObj && selObj.movable) {
selObj.x = Math.max(55, Math.min(cnv.width - 55, p.x + st.dragOffset.x));
selObj.y = Math.max(55, Math.min(cnv.height - 55, p.y + st.dragOffset.y));
recomputeOptics();
draw();
}
}
cnv.addEventListener('mousedown', onDown);
window.addEventListener('mousemove', onMove);
window.addEventListener('mouseup', () => { st.dragging = false; });
cnv.addEventListener('touchstart', e => { if (e.cancelable) e.preventDefault(); onDown(e); }, { passive: false });
window.addEventListener('touchmove', onMove, { passive: false });
window.addEventListener('touchend', () => { st.dragging = false; });
function rotateSelected(deltaOrAbs, isAbs = false) {
const selObj = st.elements.find(e => e.id === st.selectedId);
if (!selObj) return;
selObj.angle = ((isAbs ? deltaOrAbs : selObj.angle + deltaOrAbs) % 360 + 360) % 360;
syncPanel();
recomputeOptics();
draw();
}
inpAng.oninput = () => rotateSelected(Number(inpAng.value), true);
btnM5.onclick = () => rotateSelected(-5);
btnM1.onclick = () => rotateSelected(-1);
btnP1.onclick = () => rotateSelected(1);
btnP5.onclick = () => rotateSelected(5);
inpN.oninput = () => {
const selObj = st.elements.find(e => e.id === st.selectedId);
if (selObj && (selObj.type === 'prism' || selObj.type === 'block')) {
selObj.n = Number(inpN.value);
lblN.textContent = n = ${selObj.n.toFixed(2)};
recomputeOptics();
draw();
}
};
sel.onchange = () => loadExperiment(Number(sel.value));
btnReset.onclick = () => loadExperiment(st.idx);
btnNext.onclick = () => loadExperiment(st.idx + 1);
loadExperiment(0);
}
};
