window.CURRENT_TOPIC = {
  headerTitle: "1-ish • Yig'uvchi va sochuvchi linzalar",
  content: String.raw`
    <style>
      .elab-wrap { display: grid; grid-template-columns: 1fr 290px; gap: 14px; align-items: start; max-width: 1120px; margin: 0 auto; user-select: none; }
      @media (max-width: 840px) { .elab-wrap { grid-template-columns: 1fr; } }
      .elab-stage { background: #090d16; border: 1px solid rgba(56,189,248,0.28); border-radius: 12px; padding: 10px; box-shadow: 0 8px 25px rgba(0,0,0,0.3); }
      .elab-cnv { width: 100%; height: auto; display: block; border-radius: 8px; cursor: grab; touch-action: none; }
      .elab-cnv:active { cursor: grabbing; }
      .elab-metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 10px; }
      @media (max-width: 600px) { .elab-metrics { grid-template-columns: 1fr 1fr; } }
      .elab-m { background: rgba(30,41,59,0.75); border: 1px solid rgba(148,163,184,0.2); border-radius: 8px; padding: 7px 10px; font-size: 0.82rem; color: #cbd5e1; }
      .elab-m b { display: block; color: #38bdf8; font-size: 0.96rem; margin-top: 2px; }
      .elab-side { background: rgba(128,128,128,0.06); border: 1px solid var(--border, rgba(148,163,184,0.25)); border-radius: 12px; padding: 12px; display: flex; flex-direction: column; gap: 10px; font-size: 0.86rem; }
      .elab-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
      .elab-btn { background: rgba(128,128,128,0.14); color: inherit; border: 1px solid var(--border, rgba(148,163,184,0.3)); padding: 7px 8px; border-radius: 8px; cursor: pointer; font-weight: 600; font-size: 0.84rem; transition: 0.15s; }
      .elab-btn.active, .elab-btn-p { background: #0284c7; color: #fff; border-color: #0284c7; }
      .elab-ctrl { display: flex; flex-direction: column; gap: 4px; }
      .elab-ctrl-top { display: flex; justify-content: space-between; font-weight: 600; }
      .elab-tbl-wrap { max-height: 145px; overflow-y: auto; border: 1px solid var(--border, rgba(148,163,184,0.25)); border-radius: 8px; }
      .elab-tbl { width: 100%; border-collapse: collapse; font-size: 0.8rem; text-align: center; }
      .elab-tbl th, .elab-tbl td { padding: 5px 4px; border-bottom: 1px solid rgba(148,163,184,0.18); }
    </style>
    <div id="elab-lens-root" class="elab-wrap"></div>
  `,
  onRender(root) {
    const host = root.querySelector('#elab-lens-root');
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

    const canvas = el('canvas', { class: 'elab-cnv', width: '820', height: '410' });
    const ctx = canvas.getContext('2d');

    const mF = el('b', { text: '30.0 sm' });
    const mDptr = el('b', { text: '+6.67 dptr' });
    const mGamma = el('b', { text: '1.00×' });
    const mType = el('b', { text: "Haqiqiy, to'nkarilgan" });

    const stageCol = el('div', { class: 'elab-stage' }, [
      canvas,
      el('div', { class: 'elab-metrics' }, [
        el('div', { class: 'elab-m' }, ['Tasvir masofasi (f)', mF]),
        el('div', { class: 'elab-m' }, ['Optik kuch (D)', mDptr]),
        el('div', { class: 'elab-m' }, ['Kattalashtirish (Γ)', mGamma]),
        el('div', { class: 'elab-m' }, ['Tasvir tavsifi', mType])
      ])
    ]);

    const btnConv = el('button', { type: 'button', class: 'elab-btn active', text: "Yig'uvchi (+F)" });
    const btnConc = el('button', { type: 'button', class: 'elab-btn', text: 'Sochuvchi (-F)' });

    const lblD = el('span', { text: '30 sm' });
    const inpD = el('input', { type: 'range', min: '5', max: '82', value: '30' });
    const lblF = el('span', { text: '15 sm' });
    const inpF = el('input', { type: 'range', min: '8', max: '35', value: '15' });
    const lblH = el('span', { text: '10 sm' });
    const inpH = el('input', { type: 'range', min: '3', max: '18', value: '10' });

    const chkRay3 = el('input', { type: 'checkbox', checked: 'true' });
    const chkGrid = el('input', { type: 'checkbox', checked: 'true' });

    const btnRec = el('button', { type: 'button', class: 'elab-btn elab-btn-p', text: '+ Jadvalga yozish' });
    const btnReset = el('button', { type: 'button', class: 'elab-btn', text: '↺ Tiklash' });
    const tbody = el('tbody');

    const sideCol = el('div', { class: 'elab-side' }, [
      el('div', { class: 'elab-tabs' }, [btnConv, btnConc]),
      el('div', { class: 'elab-ctrl' }, [el('div', { class: 'elab-ctrl-top' }, [el('span', { text: 'Buyum masofasi (d):' }), lblD]), inpD]),
      el('div', { class: 'elab-ctrl' }, [el('div', { class: 'elab-ctrl-top' }, [el('span', { text: 'Fokus masofasi (|F|):' }), lblF]), inpF]),
      el('div', { class: 'elab-ctrl' }, [el('div', { class: 'elab-ctrl-top' }, [el('span', { text: 'Buyum balandligi (h):' }), lblH]), inpH]),
      el('div', { style: 'display:flex;justify-content:space-between;font-size:0.82rem;' }, [
        el('label', { style: 'display:flex;align-items:center;gap:5px;cursor:pointer;' }, [chkRay3, '3-nur (Fokus)']),
        el('label', { style: 'display:flex;align-items:center;gap:5px;cursor:pointer;' }, [chkGrid, 'Millimetr to‘r'])
      ]),
      el('div', { class: 'elab-tabs' }, [btnRec, btnReset]),
      el('div', { class: 'elab-tbl-wrap' }, [
        el('table', { class: 'elab-tbl' }, [
          el('thead', {}, [el('tr', {}, [el('th', { text: 'Turi' }), el('th', { text: 'F' }), el('th', { text: 'd' }), el('th', { text: 'f' }), el('th', { text: 'Γ' })])]),
          tbody
        ])
      ])
    ]);

    host.appendChild(el('div', { class: 'elab-wrap' }, [stageCol, sideCol]));
    const st = {
      isConvex: true,
      d: 30,
      fAbs: 15,
      h: 10,
      showRay3: true,
      showGrid: true,
      dragging: false
    };

    const SCALE = 4.6; // 1 sm = 4.6 piksel

    function drawArrow(x1, y1, x2, y2, color, width = 3, dashed = false) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = width;
      ctx.lineCap = 'round';
      ctx.setLineDash(dashed ? [6, 5] : []);

      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      ctx.setLineDash([]);
      const ang = Math.atan2(y2 - y1, x2 - x1);
      const head = 10;
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - head * Math.cos(ang - 0.45), y2 - head * Math.sin(ang - 0.45));
      ctx.lineTo(x2 - head * Math.cos(ang + 0.45), y2 - head * Math.sin(ang + 0.45));
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function drawGlassLens(cx, cy, halfH, isConvex) {
      ctx.save();
      const grad = ctx.createLinearGradient(cx - 18, cy, cx + 18, cy);
      grad.addColorStop(0, 'rgba(56, 189, 248, 0.35)');
      grad.addColorStop(0.5, 'rgba(186, 230, 253, 0.14)');
      grad.addColorStop(1, 'rgba(56, 189, 248, 0.35)');

      ctx.fillStyle = grad;
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;

      ctx.beginPath();
      if (isConvex) {
        ctx.moveTo(cx, cy - halfH);
        ctx.quadraticCurveTo(cx + 22, cy, cx, cy + halfH);
        ctx.quadraticCurveTo(cx - 22, cy, cx, cy - halfH);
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

      // Markaziy optik tekislik chizig'i
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(cx, cy - halfH - 8);
      ctx.lineTo(cx, cy + halfH + 8);
      ctx.stroke();
      ctx.restore();
    }

    function drawBench(cx, cy, w, h) {
      ctx.fillStyle = '#090d16';
      ctx.fillRect(0, 0, w, h);

      if (st.showGrid) {
        ctx.save();
        const step = 5 * SCALE;
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
        ctx.lineWidth = 1;
        for (let x = cx % step; x < w; x += step) {
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
        }
        for (let y = cy % step; y < h; y += step) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }
        ctx.restore();
      }

      // Bosh optik o'q va santimetrli shkalalar
      ctx.save();
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(w, cy);
      ctx.stroke();

      ctx.fillStyle = '#64748b';
      ctx.font = '10px monospace';
      ctx.textAlign = 'center';
      for (let cm = -85; cm <= 85; cm += 10) {
        if (cm === 0) continue;
        const tx = cx + cm * SCALE;
        if (tx > 15 && tx < w - 15) {
          ctx.beginPath(); ctx.moveTo(tx, cy - 4); ctx.lineTo(tx, cy + 4); ctx.stroke();
          ctx.fillText(Math.abs(cm) + '', tx, cy + 31);
        }
      }
      ctx.restore();

      // Haqiqiy shisha linza
      drawGlassLens(cx, cy, 150, st.isConvex);

      // F va 2F nuqtalar (yorqin ko'rinishda)
      const fPx = st.fAbs * SCALE;
      const pts = [
        { x: cx - fPx, t: 'F' },
        { x: cx + fPx, t: 'F' },
        { x: cx - 2 * fPx, t: '2F' },
        { x: cx + 2 * fPx, t: '2F' }
      ];
      ctx.save();
      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      pts.forEach(p => {
        if (p.x > 14 && p.x < w - 14) {
          ctx.beginPath(); ctx.arc(p.x, cy, 4, 0, Math.PI * 2); ctx.fill();
          ctx.fillText(p.t, p.x, cy + 17);
        }
      });
      ctx.fillStyle = '#38bdf8';
      ctx.fillText('O', cx - 12, cy + 16);
      ctx.restore();
    }
    function render() {
      const w = canvas.width, h = canvas.height, cx = w / 2, cy = h / 2;
      drawBench(cx, cy, w, h);

      const F = st.isConvex ? st.fAbs : -st.fAbs;
      const d = st.d;
      const objX = cx - d * SCALE;
      const objTopY = cy - st.h * SCALE;

      // Buyum (Yashil strelka + sudrash tutqichi)
      drawArrow(objX, cy, objX, objTopY, '#22c55e', 3.2, false);
      ctx.save();
      ctx.fillStyle = 'rgba(34, 197, 94, 0.25)';
      ctx.beginPath(); ctx.arc(objX, objTopY, 8, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      const denom = d - F;
      let fVal = Infinity, gamma = Infinity;
      let typeText = "Tasvir cheksizlikda (∞)";

      if (Math.abs(denom) > 0.001) {
        fVal = (d * F) / denom;
        gamma = Math.abs(fVal / d);
        const sz = Math.abs(gamma - 1) < 0.02 ? 'teng' : (gamma > 1 ? 'kattalashgan' : 'kichiklashgan');
        typeText = fVal > 0 ? `Haqiqiy, to'nkarilgan, ${sz}` : `Mavhum, to'g'ri, ${sz}`;
      }

      // Nurlar yo'lini chizish
      ctx.save();
      ctx.lineWidth = 1.7;

      // 1-nur: Bosh optik o'qqa parallel -> fokusdan o'tadi
      ctx.strokeStyle = '#f59e0b';
      ctx.beginPath(); ctx.moveTo(objX, objTopY); ctx.lineTo(cx, objTopY); ctx.stroke();
      const focusX = cx + F * SCALE;
      const sl1 = (cy - objTopY) / (focusX - cx);
      ctx.beginPath(); ctx.moveTo(cx, objTopY); ctx.lineTo(w, objTopY + sl1 * (w - cx)); ctx.stroke();

      if (fVal < 0) {
        ctx.save(); ctx.setLineDash([5, 5]); ctx.strokeStyle = 'rgba(245, 158, 11, 0.55)';
        ctx.beginPath(); ctx.moveTo(cx, objTopY); ctx.lineTo(0, objTopY - sl1 * cx); ctx.stroke();
        ctx.restore();
      }

      // 2-nur: Optik markaz (O) orqali sinmasdan o'tuvchi nur
      ctx.strokeStyle = '#38bdf8';
      const sl2 = (cy - objTopY) / (cx - objX);
      ctx.beginPath(); ctx.moveTo(objX, objTopY); ctx.lineTo(w, objTopY + sl2 * (w - objX)); ctx.stroke();

      if (fVal < 0) {
        ctx.save(); ctx.setLineDash([5, 5]); ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
        ctx.beginPath(); ctx.moveTo(objX, objTopY); ctx.lineTo(0, objTopY - sl2 * objX); ctx.stroke();
        ctx.restore();
      }

      // 3-nur: Oldingi fokusdan o'tib -> bosh optik o'qqa parallel ketuvchi nur
      if (st.showRay3 && Math.abs(d - st.fAbs) > 0.5) {
        const frontFocusX = cx - F * SCALE;
        const sl3 = (cy - objTopY) / (frontFocusX - objX);
        const hitY = objTopY + sl3 * (cx - objX);
        if (Math.abs(hitY - cy) < 165) {
          ctx.strokeStyle = '#a855f7';
          ctx.beginPath(); ctx.moveTo(objX, objTopY); ctx.lineTo(cx, hitY); ctx.lineTo(w, hitY); ctx.stroke();
          if (fVal < 0) {
            ctx.save(); ctx.setLineDash([5, 5]); ctx.strokeStyle = 'rgba(168, 85, 247, 0.55)';
            ctx.beginPath(); ctx.moveTo(cx, hitY); ctx.lineTo(0, hitY); ctx.stroke();
            ctx.restore();
          }
        }
      }
      ctx.restore();

      // Tasvirni chizish (Qizil strelka)
      if (Number.isFinite(fVal)) {
        const imgX = cx + fVal * SCALE;
        const imgTopY = cy + (st.h * (fVal / d)) * SCALE;
        if (imgX > -250 && imgX < w + 250) {
          drawArrow(imgX, cy, imgX, imgTopY, '#f43f5e', 3.2, fVal < 0);
        }
        mF.textContent = `${fVal.toFixed(1)} sm`;
        mGamma.textContent = `${gamma.toFixed(2)}×`;
      } else {
        mF.textContent = '∞';
        mGamma.textContent = '∞';
      }

      const dptr = 100 / F;
      mDptr.textContent = `${dptr > 0 ? '+' : ''}${dptr.toFixed(2)} dptr`;
      mType.textContent = typeText;
    }

    // Skameyka ustida buyumni sichqoncha/barmoq bilan sudrash (Drag & Drop)
    function updateDragFromEvent(e) {
      const rect = canvas.getBoundingClientRect();
      const t = (e.touches && e.touches.length > 0) ? e.touches[0] : e;
      const px = ((t.clientX - rect.left) / rect.width) * canvas.width;
      const py = ((t.clientY - rect.top) / rect.height) * canvas.height;
      const cx = canvas.width / 2, cy = canvas.height / 2;

      const newD = Math.round(Math.min(82, Math.max(5, (cx - px) / SCALE)));
      const newH = Math.round(Math.min(18, Math.max(3, (cy - py) / SCALE)));
      st.d = newD; inpD.value = String(newD); lblD.textContent = `${newD} sm`;
      if (Math.abs(cy - py) > 10) {
        st.h = newH; inpH.value = String(newH); lblH.textContent = `${newH} sm`;
      }
      render();
    }

    canvas.addEventListener('mousedown', e => { st.dragging = true; updateDragFromEvent(e); });
    window.addEventListener('mousemove', e => { if (st.dragging) updateDragFromEvent(e); });
    window.addEventListener('mouseup', () => { st.dragging = false; });
    canvas.addEventListener('touchstart', e => { if (e.cancelable) e.preventDefault(); st.dragging = true; updateDragFromEvent(e); }, { passive: false });
    window.addEventListener('touchmove', e => { if (st.dragging) { if (e.cancelable) e.preventDefault(); updateDragFromEvent(e); } }, { passive: false });
    window.addEventListener('touchend', () => { st.dragging = false; });

    // Panel tugmalari va slayderlar
    btnConv.onclick = () => { st.isConvex = true; btnConv.classList.add('active'); btnConc.classList.remove('active'); render(); };
    btnConc.onclick = () => { st.isConvex = false; btnConc.classList.add('active'); btnConv.classList.remove('active'); render(); };
    inpD.oninput = () => { st.d = Number(inpD.value); lblD.textContent = `${st.d} sm`; render(); };
    inpF.oninput = () => { st.fAbs = Number(inpF.value); lblF.textContent = `${st.fAbs} sm`; render(); };
    inpH.oninput = () => { st.h = Number(inpH.value); lblH.textContent = `${st.h} sm`; render(); };
    chkRay3.onchange = () => { st.showRay3 = chkRay3.checked; render(); };
    chkGrid.onchange = () => { st.showGrid = chkGrid.checked; render(); };

    btnRec.onclick = () => {
      const F = st.isConvex ? st.fAbs : -st.fAbs;
      const denom = st.d - F;
      const fStr = Math.abs(denom) > 0.001 ? ((st.d * F) / denom).toFixed(1) : '∞';
      const gStr = Math.abs(denom) > 0.001 ? Math.abs(F / denom).toFixed(2) + '×' : '∞';
      const tr = el('tr', {}, [
        el('td', { text: st.isConvex ? "Yig'uvchi" : 'Sochuvchi' }),
        el('td', { text: `${F} sm` }),
        el('td', { text: `${st.d} sm` }),
        el('td', { text: `${fStr} sm` }),
        el('td', { text: gStr })
      ]);
      tbody.prepend(tr);
    };

    btnReset.onclick = () => {
      st.isConvex = true; st.d = 30; st.fAbs = 15; st.h = 10; st.showRay3 = true; st.showGrid = true;
      btnConv.classList.add('active'); btnConc.classList.remove('active');
      inpD.value = '30'; lblD.textContent = '30 sm';
      inpF.value = '15'; lblF.textContent = '15 sm';
      inpH.value = '10'; lblH.textContent = '10 sm';
      chkRay3.checked = true; chkGrid.checked = true;
      tbody.innerHTML = '';
      render();
    };

    render();
  }
};
