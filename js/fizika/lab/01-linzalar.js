window.CURRENT_TOPIC = {
  headerTitle: "Laboratoriya ishi №1 • Yig'uvchi va sochuvchi linzalar",
  content: String.raw`
    <style>
      .lb-sec { background: rgba(128,128,128,0.06); border: 1px solid var(--border); border-radius: 12px; padding: 16px; margin: 16px 0; line-height: 1.65; max-width: 100%; box-sizing: border-box; }
      .lb-h { color: var(--accent); font-weight: 800; font-size: 1.08rem; margin-bottom: 12px; padding-bottom: 6px; border-bottom: 2px solid var(--accent); }
      .lb-rule { background: rgba(56,189,248,0.08); border: 1px solid rgba(56,189,248,0.35); border-left: 4px solid #38bdf8; border-radius: 8px; padding: 10px 14px; margin: 10px 0; }
      .lb-proof { background: rgba(128,128,128,0.05); border-left: 3px solid var(--accent); padding: 10px 14px; margin: 8px 0 12px 0; font-size: 0.95rem; overflow-x: auto; }
      .lb-tag { display: inline-block; font-size: 0.75rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; padding: 2px 7px; border-radius: 4px; margin-bottom: 4px; background: rgba(56,189,248,0.2); color: #38bdf8; }
      .lb-cnv { width: 100%; display: block; border-radius: 10px; background: #090d16; border: 1px solid var(--border); margin: 10px 0; touch-action: none; }
      .lb-btn { background: rgba(128,128,128,0.16); color: inherit; border: 1px solid var(--border); padding: 7px 12px; border-radius: 7px; cursor: pointer; font-weight: 600; font-size: 0.87rem; transition: 0.15s; }
      .lb-btn:hover { border-color: var(--accent); }
      .lb-btn.active, .lb-btn-p { background: var(--accent); color: #fff; border-color: var(--accent); }
      .lb-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(145px, 1fr)); gap: 8px; margin-top: 8px; }
      .lb-stat { background: rgba(128,128,128,0.1); padding: 8px 10px; border-radius: 7px; font-size: 0.88rem; }
      .lb-tbl-wrap { overflow-x: auto; margin-top: 10px; }
      .lb-tbl { width: 100%; border-collapse: collapse; font-size: 0.86rem; text-align: center; }
      .lb-tbl th, .lb-tbl td { border: 1px solid var(--border); padding: 7px 6px; }
      .lb-tbl th { background: rgba(128,128,128,0.12); color: var(--accent); }
      .lb-qcard { border: 1px solid var(--border); border-radius: 9px; padding: 12px; margin-bottom: 12px; background: rgba(128,128,128,0.04); }
      .lb-opt { display: block; width: 100%; text-align: left; margin: 6px 0; padding: 9px 12px; border-radius: 7px; border: 1px solid var(--border); background: rgba(128,128,128,0.07); color: inherit; cursor: pointer; font-size: 0.92rem; }
      .lb-opt.ok { background: rgba(16,185,129,0.22); border-color: #10b981; font-weight: 600; }
      .lb-opt.no { background: rgba(239,68,68,0.22); border-color: #ef4444; }
      .lb-qexp { display: none; margin-top: 8px; padding: 8px 10px; border-radius: 6px; font-size: 0.89rem; }
      .lb-qexp.show { display: block; }
    </style>

    <div class="lb-sec">
      <div class="lb-h">§ 1. Ishning maqsadi va nazariy asos (formulalarni keltirib chiqarish)</div>
      <p><b>Ishning maqsadi:</b> Yig'uvchi va sochuvchi yupqa linzalarda tasvir hosil bo'lish qonuniyatlarini geometrik yasash va eksperimental o'lchash orqali o'rganish, linzaning fokus masofasi ($F$) va optik kuchini ($D$) aniqlash.</p>

      <div class="lb-rule">
        <span class="lb-tag">Asosiy tushunchalar va xarakteristik nurlar</span><br>
        1) <b>Yupqa linza</b> — qalinligi sferik sirtlarining egrilik radiuslariga nisbatan juda kichik bo'lgan shaffof jism.<br>
        2) <b>Optik markaz ($O$)</b> — linza markazidan o'tuvchi va yo'nalishini o'zgartirmaydigan nurlar kesishadigan nuqta.<br>
        3) <b>Optik kuch ($D$)</b> — fokus masofasiga teskari kattalik: $D = \frac{1}{F}$ (SI birligi: $1\text{ dptr} = 1\text{ m}^{-1}$). Yig'uvchi linza uchun $F > 0, D > 0$; sochuvchi linza uchun $F < 0, D < 0$.
      </div>

      <div class="lb-proof">
        <b>Yupqa linza formulasini va chiziqli kattalashtirishni keltirib chiqarish:</b><br>
        Bosh optik o'qqa perpendikulyar joylashgan $AB = h$ buyum linzaning optik markazidan $d$ masofada tursin. Uchta xarakteristik nurdan ikkitasini olamiz:<br>
        • $B$ nuqtadan bosh optik o'qqa parallel tushgan $BC$ nur singandan so'ng $F$ bosh fokusdan o'tadi;<br>
        • $B$ nuqtadan optik markaz $O$ orqali o'tgan nur sinmasdan to'g'ri o'tib, birinchi nur bilan $B_1$ nuqtada kesishadi ($A_1B_1 = H$ — haqiqiy tasvir, $OA_1 = f$).<br><br>
        <b>1) $\triangle ABO \sim \triangle A_1B_1O$ o'xshash uchburchaklardan:</b>
        $$\frac{A_1B_1}{AB} = \frac{OA_1}{OA} \quad \Rightarrow \quad \Gamma = \frac{H}{h} = \frac{f}{d}$$
        bu yerda $\Gamma$ — linzaning <b>chiziqli kattalashtirishi</b>.<br><br>
        <b>2) $\triangle COF \sim \triangle A_1B_1F$ o'xshash uchburchaklardan ($CO = AB = h$ va $A_1F = f - F$):</b>
        $$\frac{A_1B_1}{CO} = \frac{A_1F}{OF} \quad \Rightarrow \quad \frac{H}{h} = \frac{f - F}{F}$$
        Ikkala tenglikning o'ng tomonlarini tenglashtiramiz:
        $$\frac{f}{d} = \frac{f - F}{F} = \frac{f}{F} - 1$$
        Tenglikning barcha hadlarini $f$ ga bo'lamiz:
        $$\frac{1}{d} = \frac{1}{F} - \frac{1}{f} \quad \Rightarrow \quad \frac{1}{F} = \frac{1}{d} + \frac{1}{f} = D$$
        <b>Umumiy ishoralar qoidasi:</b> $\pm \frac{1}{F} = \frac{1}{d} \pm \frac{1}{f}$ (yig'uvchi linzada $+F$, sochuvchi linzada $-F$; haqiqiy tasvirda $+f$, mavhum tasvirda $-f$).
      </div>
    </div>
    <div class="lb-sec">
      <div class="lb-h">§ 2. Eksperimental qurilma (Optik skameyka) va o'lchovlar</div>

      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:8px;" id="lensTypeBtns">
        <button class="lb-btn active" data-type="conv">Yig'uvchi linza ($F > 0$)</button>
        <button class="lb-btn" data-type="div">Sochuvchi linza ($F < 0$)</button>
      </div>

      <canvas id="lensCanvas" class="lb-cnv" width="640" height="280"></canvas>

      <div style="margin:6px 0;">
        <label style="display:flex; justify-content:space-between; font-size:0.88rem;">
          <span>Buyum masofasi ($d$):</span> <b id="dVal">30 sm</b>
        </label>
        <input type="range" id="dSlider" min="5" max="55" step="1" value="30" style="width:100%;">
      </div>

      <div style="margin:6px 0;">
        <label style="display:flex; justify-content:space-between; font-size:0.88rem;">
          <span>Fokus masofasi moduli ($|F|$):</span> <b id="fAbsVal">15 sm</b>
        </label>
        <input type="range" id="fSlider" min="8" max="25" step="1" value="15" style="width:100%;">
      </div>

      <div style="margin:6px 0;">
        <label style="display:flex; justify-content:space-between; font-size:0.88rem;">
          <span>Buyum balandligi ($h$):</span> <b id="hVal">4.0 sm</b>
        </label>
        <input type="range" id="hSlider" min="1" max="6" step="0.5" value="4" style="width:100%;">
      </div>

      <div class="lb-grid" id="lensStats"></div>

      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:12px;">
        <button class="lb-btn lb-btn-p" id="recordBtn">+ O'lchovni jadvalga yozish</button>
        <button class="lb-btn" id="clearTblBtn">Jadvalni tozalash</button>
      </div>

      <div class="lb-tbl-wrap">
        <table class="lb-tbl" id="labTable">
          <thead>
            <tr>
              <th>№</th>
              <th>Linza</th>
              <th>$d$ (sm)</th>
              <th>$f$ (sm)</th>
              <th>$F_{\text{taj}} = \frac{df}{d+f}$ (sm)</th>
              <th>$D$ (dptr)</th>
              <th>$\Gamma = \frac{|f|}{d}$</th>
              <th>Xatolik $\varepsilon$ (%)</th>
            </tr>
          </thead>
          <tbody id="labTbody">
            <tr><td colspan="8" style="opacity:0.7;">O'lchov natijalarini kiritish uchun yuqoridagi tugmani bosing</td></tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="lb-sec">
      <div class="lb-h">§ 3. Nazorat savollari (Test)</div>
      <div id="lensQuiz"></div>
    </div>
  `,
  onRender(root) {
    const cnv = root.querySelector("#lensCanvas");
    const ctx = cnv.getContext("2d");
    const dS = root.querySelector("#dSlider");
    const fS = root.querySelector("#fSlider");
    const hS = root.querySelector("#hSlider");
    const dVal = root.querySelector("#dVal");
    const fAbsVal = root.querySelector("#fAbsVal");
    const hVal = root.querySelector("#hVal");
    const statsEl = root.querySelector("#lensStats");
    const tbody = root.querySelector("#labTbody");

    let lensType = "conv"; // "conv" (yig'uvchi) yoki "div" (sochuvchi)
    let records = [];

    root.querySelectorAll("#lensTypeBtns .lb-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        root.querySelectorAll("#lensTypeBtns .lb-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        lensType = btn.getAttribute("data-type");
        renderOpticalBench();
      });
    });

    function drawArrow(x1, y1, x2, y2, color, width = 2.6) {
      ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = width;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      const a = Math.atan2(y2 - y1, x2 - x1);
      ctx.beginPath(); ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - 8 * Math.cos(a - 0.35), y2 - 8 * Math.sin(a - 0.35));
      ctx.lineTo(x2 - 8 * Math.cos(a + 0.35), y2 - 8 * Math.sin(a + 0.35));
      ctx.fill();
    }

    function drawRay(x1, y1, x2, y2, color, dashed = false) {
      ctx.save();
      if (dashed) ctx.setLineDash([5, 4]);
      ctx.strokeStyle = color;
      ctx.lineWidth = dashed ? 1.4 : 2;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.restore();
    }

    function getState() {
      const d = Number(dS.value);
      const fAbs = Number(fS.value);
      const h = Number(hS.value);
      const F = lensType === "conv" ? fAbs : -fAbs;
      const D = 100 / F; // dptr (sm dan metrga)

      dVal.textContent = d + " sm";
      fAbsVal.textContent = fAbs + " sm";
      hVal.textContent = h.toFixed(1) + " sm";

      let f = Infinity, H = Infinity, gamma = Infinity, desc = "";
      if (Math.abs(d - F) < 0.01) {
        desc = "Tasvir cheksizlikda (nurlar parallel)";
      } else {
        f = (d * F) / (d - F);
        gamma = Math.abs(f / d);
        H = -(f / d) * h; // manfiy bo'lsa to'ntarilgan
        const nature = f > 0 ? "Haqiqiy" : "Mavhum";
        const orient = H < 0 ? "to'ntarilgan" : "to'g'ri";
        const size = Math.abs(gamma - 1) < 0.02 ? "teng o'lchamli" : (gamma > 1 ? "kattalashgan" : "kichiklashgan");
        desc = `${nature}, ${orient}, ${size}`;
      }
      return { d, fAbs, F, D, h, f, H, gamma, desc };
    }

    function renderOpticalBench() {
      const st = getState();
      const w = cnv.width, hC = cnv.height;
      const cx = w / 2, cy = hC / 2 + 10;
      const scX = 5.2; // 1 sm = 5.2 px
      const scY = 14;  // 1 sm = 14 px

      ctx.clearRect(0, 0, w, hC);

      // Optik skameyka shkalasi (lineyka)
      ctx.strokeStyle = "rgba(148,163,184,0.45)";
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(15, cy); ctx.lineTo(w - 15, cy); ctx.stroke();

      ctx.fillStyle = "#94a3b8"; ctx.font = "10px sans-serif";
      for (let cm = -55; cm <= 55; cm += 5) {
        const x = cx + cm * scX;
        const tick = cm % 10 === 0 ? 6 : 3;
        ctx.beginPath(); ctx.moveTo(x, cy - tick); ctx.lineTo(x, cy + tick); ctx.stroke();
        if (cm !== 0 && cm % 10 === 0) {
          ctx.fillText(Math.abs(cm), x - 6, cy + 17);
        }
      }

      // Linza chizish (O)
      const lensTop = cy - 95, lensBot = cy + 95;
      ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx, lensTop); ctx.lineTo(cx, lensBot); ctx.stroke();
      ctx.fillStyle = "#38bdf8";
      if (lensType === "conv") {
        // Yig'uvchi linza strelkalari
        ctx.beginPath(); ctx.moveTo(cx, lensTop); ctx.lineTo(cx - 7, lensTop + 11); ctx.lineTo(cx + 7, lensTop + 11); ctx.fill();
        ctx.beginPath(); ctx.moveTo(cx, lensBot); ctx.lineTo(cx - 7, lensBot - 11); ctx.lineTo(cx + 7, lensBot - 11); ctx.fill();
      } else {
        // Sochuvchi linza teskari strelkalari
        ctx.beginPath(); ctx.moveTo(cx, lensTop + 11); ctx.lineTo(cx - 7, lensTop); ctx.lineTo(cx + 7, lensTop); ctx.fill();
        ctx.beginPath(); ctx.moveTo(cx, lensBot - 11); ctx.lineTo(cx - 7, lensBot); ctx.lineTo(cx + 7, lensBot); ctx.fill();
      }
      ctx.font = "bold 12px sans-serif";
      ctx.fillText("O", cx + 5, cy - 5);

      // Fokuslar F va 2F
      const marks = [
        { cm: -st.fAbs, lbl: "F" }, { cm: st.fAbs, lbl: "F" },
        { cm: -2 * st.fAbs, lbl: "2F" }, { cm: 2 * st.fAbs, lbl: "2F" }
      ];
      marks.forEach(m => {
        const mx = cx + m.cm * scX;
        if (mx > 15 && mx < w - 15) {
          ctx.fillStyle = "#f59e0b";
          ctx.beginPath(); ctx.arc(mx, cy, 3.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillText(m.lbl, mx - 6, cy - 8);
        }
      });

      // Buyum (AB)
      const objX = cx - st.d * scX;
      const objTopY = cy - st.h * scY;
      drawArrow(objX, cy, objX, objTopY, "#10b981", 3);
      ctx.fillStyle = "#10b981";
      ctx.fillText("B", objX - 12, objTopY);
      ctx.fillText("A", objX - 12, cy + 14);

      // 1-nur: Bosh optik o'qqa parallel -> linzadan o'tib fokusga
      drawRay(objX, objTopY, cx, objTopY, "#fbbf24");
      if (lensType === "conv") {
        const fRightX = cx + st.fAbs * scX;
        const slope1 = (cy - objTopY) / (fRightX - cx);
        drawRay(cx, objTopY, w - 10, objTopY + slope1 * (w - 10 - cx), "#fbbf24");
        if (st.d < st.fAbs && isFinite(st.f)) {
          const imgX = cx + st.f * scX;
          const imgTopY = cy - st.H * scY;
          drawRay(cx, objTopY, imgX, imgTopY, "#fbbf24", true);
        }
      } else {
        const fLeftX = cx - st.fAbs * scX;
        const slope1 = (objTopY - cy) / (cx - fLeftX);
        drawRay(cx, objTopY, w - 10, objTopY + slope1 * (w - 10 - cx), "#fbbf24");
        drawRay(cx, objTopY, fLeftX, cy, "#fbbf24", true);
      }

      // 2-nur: Optik markaz (O) orqali sinmasdan o'tuvchi nur
      const slope2 = (cy - objTopY) / (cx - objX);
      drawRay(objX, objTopY, w - 10, objTopY + slope2 * (w - 10 - objX), "#60a5fa");
      if (isFinite(st.f) && st.f < 0) {
        const imgX = cx + st.f * scX;
        const imgTopY = cy - st.H * scY;
        drawRay(objX, objTopY, imgX, imgTopY, "#60a5fa", true);
      }

      // Tasvir (A1B1)
      if (isFinite(st.f)) {
        const imgX = cx + st.f * scX;
        const imgTopY = cy - st.H * scY;
        if (imgX > 10 && imgX < w - 10) {
          drawArrow(imgX, cy, imgX, imgTopY, "#f43f5e", 3);
          ctx.fillStyle = "#f43f5e";
          ctx.fillText("B₁", imgX + 5, imgTopY);
          ctx.fillText("A₁", imgX + 5, cy + 14);
        }
      }

      statsEl.innerHTML = `
        <div class="lb-stat">Tasvir masofasi: <b>${isFinite(st.f) ? st.f.toFixed(1) + " sm" : "∞"}</b></div>
        <div class="lb-stat">Optik kuch: <b>D = ${st.D > 0 ? "+" : ""}${st.D.toFixed(2)} dptr</b></div>
        <div class="lb-stat">Kattalashtirish: <b>Γ = ${isFinite(st.gamma) ? st.gamma.toFixed(2) + "×" : "∞"}</b></div>
        <div class="lb-stat">Tasvir tavsifi: <b>${st.desc}</b></div>
      `;
    }
    dS.addEventListener("input", renderOpticalBench);
    fS.addEventListener("input", renderOpticalBench);
    hS.addEventListener("input", renderOpticalBench);
    renderOpticalBench();

    // O'lchovlar jadvalini yangilash
    function renderTable() {
      if (records.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" style="opacity:0.7;">O'lchov natijalarini kiritish uchun yuqoridagi tugmani bosing</td></tr>`;
        return;
      }
      tbody.innerHTML = records.map((r, i) => `
        <tr>
          <td>${i + 1}</td>
          <td>${r.type === "conv" ? "Yig'uvchi" : "Sochuvchi"}</td>
          <td>${r.d.toFixed(1)}</td>
          <td>${r.f.toFixed(1)}</td>
          <td><b>${r.fCalc.toFixed(2)}</b></td>
          <td>${r.D > 0 ? "+" : ""}${r.D.toFixed(2)}</td>
          <td>${r.gamma.toFixed(2)}</td>
          <td>${r.err.toFixed(2)}%</td>
        </tr>
      `).join("");
    }

    root.querySelector("#recordBtn").addEventListener("click", () => {
      const st = getState();
      if (!isFinite(st.f)) return;
      // Kichik o'lchov tasodifiy xatosi (±0.2 sm) bilan eksperimental f
      const fMeas = Number((st.f + (Math.random() - 0.5) * 0.4).toFixed(1));
      const fCalc = (st.d * fMeas) / (st.d + fMeas);
      const Dcalc = 100 / fCalc;
      const err = (Math.abs(fCalc - st.F) / Math.abs(st.F)) * 100;

      records.push({
        type: lensType,
        d: st.d,
        f: fMeas,
        fCalc: fCalc,
        D: Dcalc,
        gamma: Math.abs(fMeas / st.d),
        err: err
      });
      renderTable();
    });

    root.querySelector("#clearTblBtn").addEventListener("click", () => {
      records = [];
      renderTable();
    });

    // § 3. Izohli nazorat savollari
    const questions = [
      {
        q: "1. Fokus masofasi F = 20 sm bo'lgan yig'uvchi linzadan d = 30 sm masofada buyum joylashgan. Tasvir linzadan qanday masofada va qanday ko'rinishda hosil bo'ladi?",
        opts: [
          "f = 60 sm; haqiqiy, to'ntarilgan, 2 marta kattalashgan",
          "f = 12 sm; mavhum, to'g'ri, kichiklashgan",
          "f = 60 sm; mavhum, to'g'ri, 2 marta kattalashgan",
          "f = 30 sm; haqiqiy, to'ntarilgan, teng o'lchamli"
        ],
        ans: 0,
        exp: "1/f = 1/F - 1/d = 1/20 - 1/30 = 1/60 ⇒ f = +60 sm (haqiqiy, to'ntarilgan). Kattalashtirish: Γ = f/d = 60/30 = 2."
      },
      {
        q: "2. Sochuvchi linza yordamida buyumning qanday tasvirini olish mumkin?",
        opts: [
          "Faqat haqiqiy, to'ntarilgan va kichiklashgan",
          "Faqat mavhum, to'g'ri va kichiklashgan",
          "Buyum masofasiga qarab haqiqiy ham, mavhum ham",
          "Faqat mavhum, to'ntarilgan va kattalashgan"
        ],
        ans: 1,
        exp: "Sochuvchi linzada (F < 0) 1/f = -1/|F| - 1/d < 0 bo'lgani uchun f har doim manfiy va |f| < d bo'ladi. Demak, tasvir doimo mavhum, to'g'ri va kichiklashgan bo'ladi."
      },
      {
        q: "3. Optik kuchi D = -4 dptr bo'lgan linzaning turi va fokus masofasi nimaga teng?",
        opts: [
          "Yig'uvchi, F = +25 sm",
          "Sochuvchi, F = -25 sm",
          "Sochuvchi, F = -40 sm",
          "Yig'uvchi, F = +4 sm"
        ],
        ans: 1,
        exp: "D < 0 bo'lgani uchun linza sochuvchi. Fokus masofasi: F = 1 / D = 1 / (-4) = -0.25 m = -25 sm."
      }
    ];

    const qBox = root.querySelector("#lensQuiz");
    qBox.innerHTML = questions.map((item, qi) => `
      <div class="lb-qcard">
        <p style="font-weight:600; margin-bottom:6px;">${item.q}</p>
        ${item.opts.map((o, oi) => `<button class="lb-opt" data-q="${qi}" data-o="${oi}">${o}</button>`).join("")}
        <div class="lb-qexp" id="lqexp_${qi}"></div>
      </div>
    `).join("");

    qBox.querySelectorAll(".lb-opt").forEach(btn => {
      btn.addEventListener("click", () => {
        const qi = Number(btn.getAttribute("data-q"));
        const oi = Number(btn.getAttribute("data-o"));
        const siblings = qBox.querySelectorAll(`.lb-opt[data-q="${qi}"]`);
        const expBox = root.querySelector(`#lqexp_${qi}`);
        siblings.forEach(s => s.classList.remove("ok", "no"));

        if (oi === questions[qi].ans) {
          btn.classList.add("ok");
          expBox.style.background = "rgba(16,185,129,0.14)";
          expBox.style.borderLeft = "3px solid #10b981";
          expBox.innerHTML = `<b>✓ To'g'ri!</b> ${questions[qi].exp}`;
        } else {
          btn.classList.add("no");
          siblings[questions[qi].ans].classList.add("ok");
          expBox.style.background = "rgba(239,68,68,0.14)";
          expBox.style.borderLeft = "3px solid #ef4444";
          expBox.innerHTML = `<b>✕ Noto'g'ri!</b> ${questions[qi].exp}`;
        }
        expBox.classList.add("show");
      });
    });
  }
};
