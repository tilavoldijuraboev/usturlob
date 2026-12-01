window.CURRENT_TOPIC = {
  headerTitle: "1-ish • Yig'uvchi va sochuvchi linzalar",
  content: String.raw`
    <style>
      .elab-wrap { display: grid; grid-template-columns: 1fr 270px; gap: 12px; align-items: start; }
      @media (max-width: 820px) { .elab-wrap { grid-template-columns: 1fr; } }
      .elab-stage { background: #090d16; border: 1px solid var(--border); border-radius: 10px; padding: 8px; }
      .elab-cnv { width: 100%; height: auto; display: block; border-radius: 6px; cursor: grab; touch-action: none; }
      .elab-side { background: rgba(128,128,128,0.06); border: 1px solid var(--border); border-radius: 10px; padding: 12px; display: flex; flex-direction: column; gap: 10px; }
      .elab-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
      .elab-btn { background: rgba(128,128,128,0.14); color: inherit; border: 1px solid var(--border); padding: 7px; border-radius: 7px; cursor: pointer; font-weight: 600; font-size: 0.84rem; }
      .elab-btn.active, .elab-btn-p { background: var(--accent); color: #fff; border-color: var(--accent); }
      .elab-ctrl { display: flex; flex-direction: column; gap: 3px; font-size: 0.84rem; }
      .elab-ctrl-top { display: flex; justify-content: space-between; }
      .elab-metrics { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 8px; }
      .elab-m { background: rgba(128,128,128,0.09); border: 1px solid var(--border); border-radius: 7px; padding: 6px 8px; font-size: 0.82rem; }
      .elab-m b { color: var(--accent); font-size: 0.92rem; }
    </style>
<div class="lab-wrapper">
  <div class="lab-grid">
    <!-- Chap ustun: Optik skameyka va o'lchov natijalari -->
    <div class="lab-stage-col">
      <div class="canvas-box">
        <canvas id="lens-canvas" width="800" height="400"></canvas>
      </div>
      <div class="metrics-bar">
        <div class="metric-item"><span>Tasvir masofasi (f):</span> <strong id="val-f">30.0 sm</strong></div>
        <div class="metric-item"><span>Kattalashtirish (Γ):</span> <strong id="val-gamma">1.00×</strong></div>
        <div class="metric-item"><span>Tasvir turi:</span> <strong id="val-type">Haqiqiy, to'nkarilgan</strong></div>
      </div>
    </div>
    <!-- O'ng ustun: Boshqaruv paneli -->
    <div class="lab-controls-col">
      <div class="control-group">
        <label>Linza turi:</label>
        <div class="btn-group">
          <button type="button" id="btn-convex" class="mode-btn active">Yig'uvchi (+F)</button>
          <button type="button" id="btn-concave" class="mode-btn">Sochuvchi (-F)</button>
        </div>
      </div>

      <div class="control-group">
        <div class="slider-header">
          <label for="inp-d">Buyum masofasi (d):</label>
          <span id="lbl-d">30 sm</span>
        </div>
        <input type="range" id="inp-d" min="5" max="80" step="1" value="30">
      </div>

      <div class="control-group">
        <div class="slider-header">
          <label for="inp-f">Fokus masofasi (|F|):</label>
          <span id="lbl-f">15 sm</span>
        </div>
        <input type="range" id="inp-f" min="8" max="35" step="1" value="15">
      </div>

      <div class="control-group">
        <div class="slider-header">
          <label for="inp-h">Buyum balandligi (h):</label>
          <span id="lbl-h">10 sm</span>
        </div>
        <input type="range" id="inp-h" min="2" max="18" step="1" value="10">
      </div>

      <div class="control-group">
        <label class="checkbox-row">
          <input type="checkbox" id="chk-rays" checked> Asosiy nurlarni ko'rsatish
        </label>
        <label class="checkbox-row">
          <input type="checkbox" id="chk-grid" checked> Koordinata to'ri (sm)
        </label>
      </div>

      <div class="control-actions">
        <button type="button" id="btn-record" class="action-btn primary">Natijani jadvalga yozish</button>
        <button type="button" id="btn-reset" class="action-btn">Qayta tiklash</button>
      </div>

      <div class="record-box">
        <table class="record-table">
          <thead>
            <tr><th>Turi</th><th>F</th><th>d</th><th>f</th><th>Γ</th></tr>
          </thead>
          <tbody id="record-tbody"></tbody>
        </table>
      </div>
    </div>
  </div>
</div>
`,
  onRender(root) {
    const canvas = root.querySelector('#lens-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const btnConvex = root.querySelector('#btn-convex');
    const btnConcave = root.querySelector('#btn-concave');
    const inpD = root.querySelector('#inp-d');
    const inpF = root.querySelector('#inp-f');
    const inpH = root.querySelector('#inp-h');

    const lblD = root.querySelector('#lbl-d');
    const lblF = root.querySelector('#lbl-f');
    const lblH = root.querySelector('#lbl-h');

    const valF = root.querySelector('#val-f');
    const valGamma = root.querySelector('#val-gamma');
    const valType = root.querySelector('#val-type');

    const chkRays = root.querySelector('#chk-rays');
    const chkGrid = root.querySelector('#chk-grid');
    const btnRecord = root.querySelector('#btn-record');
    const btnReset = root.querySelector('#btn-reset');
    const recordTbody = root.querySelector('#record-tbody');

    const state = {
      isConvex: true,
      d: 30,
      fAbs: 15,
      h: 10,
      showRays: true,
      showGrid: true
    };

    const SCALE = 4.5; // 1 sm = 4.5 piksel
    function drawArrow(x1, y1, x2, y2, color, width = 2.5, dashed = false) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = width;
      if (dashed) ctx.setLineDash([5, 5]);

      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      ctx.setLineDash([]);
      const angle = Math.atan2(y2 - y1, x2 - x1);
      const headLen = 9;
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 6), y2 - headLen * Math.sin(angle - Math.PI / 6));
      ctx.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 6), y2 - headLen * Math.sin(angle + Math.PI / 6));
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function drawEnvironment(cx, cy, w, h) {
      if (state.showGrid) {
        ctx.save();
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
        ctx.lineWidth = 1;
        const step = 5 * SCALE; // har 5 sm da katak
        for (let x = cx % step; x < w; x += step) {
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        }
        for (let y = cy % step; y < h; y += step) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }
        ctx.restore();
      }

      // Bosh optik o'q
      ctx.save();
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(w, cy);
      ctx.stroke();
      ctx.restore();

      // Linza vertikal chizig'i va uchlari
      const lensHalfH = 145;
      ctx.save();
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy - lensHalfH);
      ctx.lineTo(cx, cy + lensHalfH);
      ctx.stroke();

      // Yig'uvchi yoki sochuvchi linza uchlari
      const dir = state.isConvex ? 1 : -1;
      ctx.beginPath();
      ctx.moveTo(cx - 10, cy - lensHalfH + 10 * dir);
      ctx.lineTo(cx, cy - lensHalfH);
      ctx.lineTo(cx + 10, cy - lensHalfH + 10 * dir);
      ctx.moveTo(cx - 10, cy + lensHalfH - 10 * dir);
      ctx.lineTo(cx, cy + lensHalfH);
      ctx.lineTo(cx + 10, cy + lensHalfH - 10 * dir);
      ctx.stroke();
      ctx.restore();

      // F va 2F nuqtalarini belgilash
      const fPx = state.fAbs * SCALE;
      const points = [
        { x: cx - fPx, label: 'F' },
        { x: cx + fPx, label: 'F' },
        { x: cx - 2 * fPx, label: '2F' },
        { x: cx + 2 * fPx, label: '2F' }
      ];
      ctx.save();
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      points.forEach(pt => {
        if (pt.x > 10 && pt.x < w - 10) {
          ctx.beginPath();
          ctx.arc(pt.x, cy, 3.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillText(pt.label, pt.x, cy + 18);
        }
      });
      ctx.fillText('O', cx - 10, cy + 16);
      ctx.restore();
    }
    function render() {
      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;

      ctx.clearRect(0, 0, w, h);
      drawEnvironment(cx, cy, w, h);

      const F = state.isConvex ? state.fAbs : -state.fAbs;
      const d = state.d;
      const objX = cx - d * SCALE;
      const objTopY = cy - state.h * SCALE;

      // Buyumni chizish
      drawArrow(objX, cy, objX, objTopY, '#16a34a', 3, false);

      // 1/F = 1/d + 1/f => f = (d * F) / (d - F)
      const denom = d - F;
      let fVal = Infinity;
      let gamma = Infinity;
      let typeText = "Tasvir cheksizlikda (hosil bo'lmaydi)";

      if (Math.abs(denom) > 0.001) {
        fVal = (d * F) / denom;
        gamma = Math.abs(fVal / d);
        const isReal = fVal > 0;
        const sizeLabel = Math.abs(gamma - 1) < 0.02 ? 'teng' : (gamma > 1 ? 'kattalashgan' : 'kichiklashgan');
        typeText = isReal
          ? `Haqiqiy, to'nkarilgan, ${sizeLabel}`
          : `Mavhum, to'g'ri, ${sizeLabel}`;
      }

      // Nurlar yo'lini chizish
      if (state.showRays) {
        ctx.save();
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 1.6;

        // 1-nur: Bosh optik o'qqa parallel -> linzadan so'ng fokusdan o'tadi
        ctx.beginPath();
        ctx.moveTo(objX, objTopY);
        ctx.lineTo(cx, objTopY);
        ctx.stroke();

        const focusX = cx + F * SCALE;
        const slope1 = (cy - objTopY) / (focusX - cx);
        ctx.beginPath();
        ctx.moveTo(cx, objTopY);
        ctx.lineTo(w, objTopY + slope1 * (w - cx));
        ctx.stroke();

        // Mavhum davomi (sochuvchi linza yoki d < F holatida)
        if (fVal < 0) {
          ctx.save();
          ctx.setLineDash([5, 5]);
          ctx.strokeStyle = 'rgba(245, 158, 11, 0.6)';
          ctx.beginPath();
          ctx.moveTo(cx, objTopY);
          ctx.lineTo(0, objTopY - slope1 * cx);
          ctx.stroke();
          ctx.restore();
        }

        // 2-nur: Optik markaz (O) orqali sinmasdan o'tuvchi nur
        const slope2 = (cy - objTopY) / (cx - objX);
        ctx.beginPath();
        ctx.moveTo(objX, objTopY);
        ctx.lineTo(w, objTopY + slope2 * (w - objX));
        ctx.stroke();

        if (fVal < 0) {
          ctx.save();
          ctx.setLineDash([5, 5]);
          ctx.strokeStyle = 'rgba(245, 158, 11, 0.6)';
          ctx.beginPath();
          ctx.moveTo(objX, objTopY);
          ctx.lineTo(0, objTopY - slope2 * objX);
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();
      }

      // Tasvirni chizish
      if (Number.isFinite(fVal)) {
        const imgX = cx + fVal * SCALE;
        const imgH = state.h * (fVal / d); // musbat f -> pastga qaragan (to'nkarilgan)
        const imgTopY = cy + imgH * SCALE;
        const isVirtual = fVal < 0;

        if (imgX > -200 && imgX < w + 200) {
          drawArrow(imgX, cy, imgX, imgTopY, '#dc2626', 3, isVirtual);
        }

        valF.textContent = `${fVal.toFixed(1)} sm`;
        valGamma.textContent = `${gamma.toFixed(2)}×`;
      } else {
        valF.textContent = '∞';
        valGamma.textContent = '∞';
      }
      valType.textContent = typeText;
    }
    btnConvex.addEventListener('click', () => {
      state.isConvex = true;
      btnConvex.classList.add('active');
      btnConcave.classList.remove('active');
      render();
    });

    btnConcave.addEventListener('click', () => {
      state.isConvex = false;
      btnConcave.classList.add('active');
      btnConvex.classList.remove('active');
      render();
    });

    inpD.addEventListener('input', () => {
      state.d = Number(inpD.value);
      lblD.textContent = `${state.d} sm`;
      render();
    });

    inpF.addEventListener('input', () => {
      state.fAbs = Number(inpF.value);
      lblF.textContent = `${state.fAbs} sm`;
      render();
    });

    inpH.addEventListener('input', () => {
      state.h = Number(inpH.value);
      lblH.textContent = `${state.h} sm`;
      render();
    });

    chkRays.addEventListener('change', () => {
      state.showRays = chkRays.checked;
      render();
    });

    chkGrid.addEventListener('change', () => {
      state.showGrid = chkGrid.checked;
      render();
    });

    btnRecord.addEventListener('click', () => {
      const F = state.isConvex ? state.fAbs : -state.fAbs;
      const denom = state.d - F;
      const fStr = Math.abs(denom) > 0.001 ? ((state.d * F) / denom).toFixed(1) : '∞';
      const gStr = Math.abs(denom) > 0.001 ? Math.abs(F / denom).toFixed(2) + '×' : '∞';
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${state.isConvex ? "Yig'uvchi" : 'Sochuvchi'}</td>
        <td>${F} sm</td>
        <td>${state.d} sm</td>
        <td>${fStr} sm</td>
        <td>${gStr}</td>
      `;
      recordTbody.prepend(row);
    });

    btnReset.addEventListener('click', () => {
      state.isConvex = true;
      state.d = 30;
      state.fAbs = 15;
      state.h = 10;
      state.showRays = true;
      state.showGrid = true;

      btnConvex.classList.add('active');
      btnConcave.classList.remove('active');
      inpD.value = '30'; lblD.textContent = '30 sm';
      inpF.value = '15'; lblF.textContent = '15 sm';
      inpH.value = '10'; lblH.textContent = '10 sm';
      chkRays.checked = true;
      chkGrid.checked = true;
      recordTbody.innerHTML = '';
      render();
    });

    render();
  }
};
