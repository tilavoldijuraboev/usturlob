window.CURRENT_TOPIC = {
  headerTitle: "5.4. Linzalar. Yupqa linza formulasi",
  content: String.raw`
<style>
  .opt-topic { max-width: 960px; margin: 0 auto; line-height: 1.75; }
  .opt-card { background: var(--card-bg, rgba(148,163,184,0.08)); border: 1px solid var(--border-color, rgba(148,163,184,0.25)); border-radius: 12px; padding: 20px 24px; margin: 18px 0; }
  .opt-proof { border-left: 4px solid #0284c7; background: rgba(2,132,199,0.06); padding: 16px 20px; border-radius: 0 10px 10px 0; margin: 16px 0; }
  .opt-formula-box { text-align: center; font-size: 1.15em; padding: 12px; margin: 12px 0; background: rgba(15,23,42,0.04); border-radius: 8px; border: 1px dashed rgba(2,132,199,0.4); }
  .opt-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; align-items: center; }
  .opt-sim-wrap { display: grid; grid-template-columns: 1.45fr 1fr; gap: 16px; background: var(--card-bg, rgba(148,163,184,0.06)); border: 1px solid var(--border-color, rgba(148,163,184,0.25)); border-radius: 12px; padding: 16px; margin: 18px 0; }
  .opt-canvas { width: 100%; height: auto; border-radius: 8px; background: #ffffff; border: 1px solid #cbd5e1; display: block; }
  .opt-ctrl { display: flex; flex-direction: column; gap: 10px; font-size: 0.92em; }
  .opt-ctrl label { display: flex; justify-content: space-between; font-weight: 600; }
  .opt-btn-row { display: flex; gap: 8px; }
  .opt-btn { flex: 1; padding: 7px 10px; border-radius: 7px; border: 1px solid #0284c7; background: transparent; color: inherit; cursor: pointer; font-weight: 600; }
  .opt-btn.active { background: #0284c7; color: #fff; }
  .opt-badge { display: inline-block; padding: 2px 10px; border-radius: 999px; font-size: 0.8em; font-weight: 700; background: #0284c7; color: #fff; margin-bottom: 6px; }
  .opt-sol { margin-top: 10px; padding: 12px 16px; border-radius: 8px; background: rgba(16,185,129,0.08); border-left: 3px solid #10b981; display: none; }
  .opt-quiz-opt { display: block; width: 100%; text-align: left; padding: 9px 14px; margin: 6px 0; border-radius: 8px; border: 1px solid rgba(148,163,184,0.35); background: transparent; color: inherit; cursor: pointer; }
  .opt-quiz-opt.correct { background: rgba(16,185,129,0.18); border-color: #10b981; }
  .opt-quiz-opt.wrong { background: rgba(239,68,68,0.18); border-color: #ef4444; }
  @media (max-width: 768px) { .opt-grid-2, .opt-sim-wrap { grid-template-columns: 1fr; } }
</style>

<div class="opt-topic">
  <h2>1. Linza tushunchasi va uning turlari</h2>
  <p><b>Linza</b> — ikki sferik (yoki bitta sferik va bitta yassi) sirt bilan chegaralangan shaffof jism (odatda shisha, kvars yoki organik plastmassa). Agar linzaning qalinligi $d_0$ uni chegaralovchi sirtlarning egrilik radiuslari $R_1$ va $R_2$ dan juda kichik bo'lsa ($d_0 \ll R_1, R_2$), bunday linza <b>yupqa linza</b> deyiladi.</p>
  <div class="opt-card">
    <svg viewBox="0 0 760 175" style="width:100%;height:auto;display:block;" aria-label="Linza turlari">
      <!-- Yig'uvchi linzalar -->
      <text x="190" y="20" text-anchor="middle" font-size="13" font-weight="bold" fill="#0284c7">Yig'uvchi (qavariq) linzalar</text>
      <!-- 1. Ikki yoqlama qavariq -->
      <path d="M 65 40 Q 92 95 65 150 Q 38 95 65 40 Z" fill="rgba(2,132,199,0.22)" stroke="#0284c7" stroke-width="2"/>
      <text x="65" y="168" text-anchor="middle" font-size="11" fill="currentColor">1. Ikki yoqlama qavariq</text>
      <!-- 2. Yassi-qavariq -->
      <path d="M 180 40 L 180 150 Q 212 95 180 40 Z" fill="rgba(2,132,199,0.22)" stroke="#0284c7" stroke-width="2"/>
      <text x="190" y="168" text-anchor="middle" font-size="11" fill="currentColor">2. Yassi-qavariq</text>
      <!-- 3. Botiq-qavariq -->
      <path d="M 300 40 Q 312 95 300 150 Q 332 95 300 40 Z" fill="rgba(2,132,199,0.22)" stroke="#0284c7" stroke-width="2"/>
      <text x="312" y="168" text-anchor="middle" font-size="11" fill="currentColor">3. Botiq-qavariq</text>

      <line x1="380" y1="15" x2="380" y2="165" stroke="#94a3b8" stroke-dasharray="4 4"/>

      <!-- Sochuvchi linzalar -->
      <text x="570" y="20" text-anchor="middle" font-size="13" font-weight="bold" fill="#e11d48">Sochuvchi (botiq) linzalar</text>
      <!-- 4. Ikki yoqlama botiq -->
      <path d="M 425 40 L 465 40 Q 450 95 465 150 L 425 150 Q 440 95 425 40 Z" fill="rgba(225,29,72,0.18)" stroke="#e11d48" stroke-width="2"/>
      <text x="445" y="168" text-anchor="middle" font-size="11" fill="currentColor">4. Ikki yoqlama botiq</text>
      <!-- 5. Yassi-botiq -->
      <path d="M 555 40 L 585 40 Q 565 95 585 150 L 555 150 Z" fill="rgba(225,29,72,0.18)" stroke="#e11d48" stroke-width="2"/>
      <text x="570" y="168" text-anchor="middle" font-size="11" fill="currentColor">5. Yassi-botiq</text>
      <!-- 6. Qavariq-botiq -->
      <path d="M 675 40 L 705 40 Q 685 95 705 150 L 675 150 Q 690 95 675 40 Z" fill="rgba(225,29,72,0.18)" stroke="#e11d48" stroke-width="2"/>
      <text x="690" y="168" text-anchor="middle" font-size="11" fill="currentColor">6. Qavariq-botiq</text>
    </svg>
  </div>

  <ul>
    <li><b>Bosh optik o'q</b> — linzani chegaralovchi ikki sferik sirtning egrilik markazlari ($C_1$ va $C_2$) orqali o'tuvchi to'g'ri chiziq.</li>
    <li><b>Optik markaz ($O$)</b> — bosh optik o'q ustida yotuvchi shunday nuqtaki, u orqali o'tgan har qanday yorug'lik nuri o'z yo'nalishini o'zgartirmaydi (yupqa linzada parallel siljish $\Delta \approx 0$).</li>
    <li><b>Bosh fokus ($F$)</b> — bosh optik o'qqa parallel tushgan nurlar (yoki ularning davomlari) linzada singandan so'ng kesishadigan bosh optik o'q ustidagi nuqta.</li>
    <li><b>Fokal tekislik</b> — bosh fokusdan o'tib, bosh optik o'qqa tik bo'lgan tekislik. Parallel nurlar dastasi bosh optik o'qqa burchak ostida tushsa, ular fokal tekislikdagi <b>qo'shimcha fokus ($F'$)</b> da yig'iladi.</li>
  </ul>
  <h2>2. Linza fokus masofasi formulasini keltirib chiqarish</h2>
  <p>Sindirish ko'rsatkichi $n_l$ bo'lgan materialdan yasalgan, egrilik radiuslari $R_1$ va $R_2$ bo'lgan yupqa linza sindirish ko'rsatkichi $n_m$ bo'lgan muhitda turgan bo'lsin ($n = n_l / n_m$ — nisbiy sindirish ko'rsatkichi).</p>

  <div class="opt-proof">
    <b>Isbot (Prizmatik va paraksial yaqinlashish usuli):</b>
    <p>Bosh optik o'qdan $h$ masofada ($h \ll R_1, R_2$) unga parallel tushayotgan nurni qaraylik. Linza sirtlariga nur tushgan $A$ va $B$ nuqtalarda o'tkazilgan urinma tekisliklar sindiruvchi burchagi $\varphi$ bo'lgan kichik prizmani hosil qiladi.</p>
    <p>1) Normal chiziqlar sirtlarning egrilik markazlari $C_1$ va $C_2$ dan o'tadi. Kichik burchaklar uchun ($\sin\alpha \approx \tan\alpha \approx \alpha$):</p>
    <div class="opt-formula-box">
      $$\alpha_1 \approx \frac{h}{R_1}, \qquad \alpha_2 \approx \frac{h}{R_2}$$
    </div>
    <p>2) Prizmaning sindiruvchi burchagi ikki normal orasidagi tashqi burchakka teng: $\varphi = \alpha_1 + \alpha_2$. Kichik burchakli prizmada nurning dastlabki yo'nalishidan og'ish burchagi $\delta$ Snellius qonuniga ko'ra ($\sin i_1 = n \sin r_1$, $\sin i_2 = n \sin r_2$):</p>
    <div class="opt-formula-box">
      $$\delta = (i_1 - r_1) + (i_2 - r_2) \approx n(r_1 + r_2) - \varphi = (n - 1)\varphi$$
    </div>
    <p>3) Singan nur bosh optik o'qni linzadan $F$ masofada kesib o'tadi. Paraksial shartga ko'ra $\tan\delta \approx \delta \approx \frac{h}{F}$. Yuqoridagi ifodalarni tenglashtiramiz:</p>
    <div class="opt-formula-box">
      $$\frac{h}{F} = (n - 1)\left(\frac{h}{R_1} + \frac{h}{R_2}\right) \implies \frac{1}{F} = \left(\frac{n_l}{n_m} - 1\right)\left(\frac{1}{R_1} + \frac{1}{R_2}\right)$$
    </div>
    <p><b>Ishoralar qoidasi:</b> Qavariq sirt uchun $R > 0$, botiq sirt uchun $R < 0$, yassi sirt uchun $R = \infty \implies \frac{1}{R} = 0$ olinadi. Agar $n_l < n_m$ bo'lsa (masalan, suv ichidagi havo pufakchasi), yig'uvchi shakldagi linza <b>sochuvchi</b> linzaga aylanadi!</p>
  </div>

  <p><b>Optik kuch ($D$)</b> — linza fokus masofasining teskari qiymatiga teng fizik kattalik: $D = \frac{1}{F}$. Birligi — <b>dioptriya</b> ($\text{1 dptr} = \text{1 m}^{-1}$). Yig'uvchi linza uchun $D > 0$, sochuvchi linza uchun $D < 0$.</p>
  <h2>3. Yupqa linza formulasi va chiziqli kattalashtirish isboti</h2>
  <p>Balandligi $h = AB$ bo'lgan buyum optik markazdan $d = AO$ masofada joylashgan bo'lsin. Uchta xarakterli nur (1 — bosh optik o'qqa parallel, 2 — optik markaz $O$ dan o'tuvchi, 3 — oldingi fokus $F$ dan o'tuvchi) yordamida $A_1B_1 = H$ tasvirni hosil qilamiz:</p>

  <div class="opt-card">
    <svg viewBox="0 0 740 260" style="width:100%;height:auto;display:block;" aria-label="Yupqa linza formulasi isboti">
      <!-- Bosh optik o'q -->
      <line x1="20" y1="140" x2="720" y2="140" stroke="#64748b" stroke-width="1.5"/>
      <!-- Linza -->
      <line x1="340" y1="25" x2="340" y2="245" stroke="#0284c7" stroke-width="3"/>
      <polyline points="332,35 340,25 348,35" fill="none" stroke="#0284c7" stroke-width="2.5"/>
      <polyline points="332,235 340,245 348,235" fill="none" stroke="#0284c7" stroke-width="2.5"/>
      <!-- Fokuslar -->
      <circle cx="220" cy="140" r="3.5" fill="#0f172a"/><text x="215" y="158" font-size="13" font-weight="bold">F</text>
      <circle cx="460" cy="140" r="3.5" fill="#0f172a"/><text x="455" y="158" font-size="13" font-weight="bold">F</text>
      <text x="325" y="156" font-size="13" font-weight="bold">O</text>
      <!-- Buyum AB -->
      <line x1="120" y1="140" x2="120" y2="65" stroke="#16a34a" stroke-width="3"/>
      <polygon points="120,60 115,72 125,72" fill="#16a34a"/>
      <text x="112" y="158" font-size="13" font-weight="bold">A</text>
      <text x="112" y="55" font-size="13" font-weight="bold">B</text>
      <text x="98" y="108" font-size="13" fill="#16a34a" font-weight="bold">h</text>
      <!-- Nurlar -->
      <line x1="120" y1="65" x2="340" y2="65" stroke="#f59e0b" stroke-width="2"/>
      <text x="345" y="60" font-size="13" font-weight="bold">C</text>
      <line x1="340" y1="65" x2="600" y2="227.5" stroke="#f59e0b" stroke-width="2"/>
      <line x1="120" y1="65" x2="600" y2="227.5" stroke="#0284c7" stroke-width="2"/>
      <!-- Tasvir A1B1 (x = 560, y = 215) -->
      <line x1="560" y1="140" x2="560" y2="215" stroke="#dc2626" stroke-width="3"/>
      <polygon points="560,220 555,208 565,208" fill="#dc2626"/>
      <text x="554" y="132" font-size="13" font-weight="bold">A₁</text>
      <text x="554" y="236" font-size="13" font-weight="bold">B₁</text>
      <text x="568" y="182" font-size="13" fill="#dc2626" font-weight="bold">H</text>
      <!-- Masofalar d, F, f -->
      <text x="220" y="180" font-size="12" fill="#475569">←──── d ────→</text>
      <text x="385" y="180" font-size="12" fill="#475569">←─ F ─→</text>
      <text x="425" y="205" font-size="12" fill="#475569">←───── f ─────→</text>
    </svg>
  </div>

  <div class="opt-proof">
    <b>Geometrik isbot:</b>
    <p>1) To'g'ri burchakli $\triangle ABO$ va $\triangle A_1B_1O$ uchburchaklar o'xshash ($\angle AOB = \angle A_1OB_1$ vertikal burchaklar):</p>
    <div class="opt-formula-box">
      $$\frac{A_1B_1}{AB} = \frac{OA_1}{OA} \implies \frac{H}{h} = \frac{f}{d} = \Gamma \quad \text{(1)}$$
    </div>
    <p>2) Shuningdek, $\triangle COF$ va $\triangle A_1B_1F$ uchburchaklar ham o'xshash ($CO = AB = h$ va $FA_1 = OA_1 - OF = f - F$):</p>
    <div class="opt-formula-box">
      $$\frac{A_1B_1}{CO} = \frac{FA_1}{OF} \implies \frac{H}{h} = \frac{f - F}{F} \quad \text{(2)}$$
    </div>
    <p>3) (1) va (2) tengliklarning o'ng tomonlarini o'zaro tenglashtiramiz va har ikki tomonni $f$ ga bo'lamiz:</p>
    <div class="opt-formula-box">
      $$\frac{f}{d} = \frac{f - F}{F} = \frac{f}{F} - 1 \implies \frac{1}{F} = \frac{1}{d} + \frac{1}{f}$$
    </div>
    <p><b>Umumiy ishoralar qoidasi:</b> Yig'uvchi linza uchun $+\frac{1}{F}$, sochuvchi linza uchun $-\frac{1}{F}$; haqiqiy tasvir uchun $+\frac{1}{f}$, mavhum tasvir uchun $-\frac{1}{f}$; haqiqiy buyum uchun $+\frac{1}{d}$ qo'yiladi. Zich tegib turgan ikki yupqa linza sistemasining optik kuchi: $D = D_1 + D_2 \implies \frac{1}{F} = \frac{1}{F_1} + \frac{1}{F_2}$.</p>
  </div>
  <div id="opt-dynamic-root"></div>
</div>
`,
  onRender(root) {
    const dyn = root.querySelector('#opt-dynamic-root');
    if (!dyn) return;
    function el(tag, attrs = {}, children = []) {
      const node = document.createElement(tag);
      for (const [k, v] of Object.entries(attrs)) {
        if (k === 'class') node.className = v;
        else if (k === 'text') node.textContent = v;
        else if (k === 'style') node.style.cssText = v;
        else node.setAttribute(k, v);
      }
      children.forEach(c => node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c));
      return node;
    }

    // 4-bo'lim: Interaktiv laboratoriya va dinamik grafiklar
    dyn.appendChild(el('h2', { text: '4. Interaktiv laboratoriya va dinamik grafiklar' }));
    dyn.appendChild(el('p', { text: "Model 1. Linzada tasvir yasash va fokal tekislik simulyatori: Slayderlar yordamida buyum masofasi (d) va fokus masofasi (|F|) ni o'zgartirib, tasvirning barcha holatlarini kuzating." }));

    const c1 = el('canvas', { class: 'opt-canvas', width: '540', height: '300' });
    const btnConv = el('button', { type: 'button', class: 'opt-btn active', text: "Yig'uvchi (+F)" });
    const btnConc = el('button', { type: 'button', class: 'opt-btn', text: 'Sochuvchi (-F)' });

    const dValSpan = el('span', { text: '36 sm' });
    const inpD = el('input', { type: 'range', min: '6', max: '72', value: '36' });

    const fValSpan = el('span', { text: '18 sm' });
    const inpF = el('input', { type: 'range', min: '10', max: '30', value: '18' });

    const m1Info = el('div', { style: 'font-size:0.9em;padding:10px;border-radius:8px;background:rgba(2,132,199,0.08);line-height:1.5;' });

    const ctrl1 = el('div', { class: 'opt-ctrl' }, [
      el('div', { class: 'opt-btn-row' }, [btnConv, btnConc]),
      el('label', {}, [el('span', { text: 'Buyum masofasi (d):' }), dValSpan]),
      inpD,
      el('label', {}, [el('span', { text: 'Fokus masofasi (|F|):' }), fValSpan]),
      inpF,
      m1Info
    ]);

    dyn.appendChild(el('div', { class: 'opt-sim-wrap' }, [el('div', {}, [c1]), ctrl1]));
    let m1Convex = true;
    const ctx1 = c1.getContext('2d');

    function drawArrow1(ctx, x1, y1, x2, y2, color, dashed = false) {
      ctx.save();
      ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 2.6;
      ctx.setLineDash(dashed ? [5, 4] : []);
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.setLineDash([]);
      const a = Math.atan2(y2 - y1, x2 - x1);
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - 8 * Math.cos(a - 0.5), y2 - 8 * Math.sin(a - 0.5));
      ctx.lineTo(x2 - 8 * Math.cos(a + 0.5), y2 - 8 * Math.sin(a + 0.5));
      ctx.closePath(); ctx.fill();
      ctx.restore();
    }

    function renderSim1() {
      const w = c1.width, h = c1.height, cx = w / 2, cy = h / 2, sc = 3.5;
      const d = Number(inpD.value), fAbs = Number(inpF.value);
      const F = m1Convex ? fAbs : -fAbs;
      dValSpan.textContent = d + ' sm';
      fValSpan.textContent = fAbs + ' sm';

      ctx1.clearRect(0, 0, w, h);
      // Bosh optik o'q va fokal tekisliklar
      ctx1.strokeStyle = '#64748b'; ctx1.lineWidth = 1.4;
      ctx1.beginPath(); ctx1.moveTo(0, cy); ctx1.lineTo(w, cy); ctx1.stroke();

      ctx1.save(); ctx1.setLineDash([4, 4]); ctx1.strokeStyle = 'rgba(2,132,199,0.45)';
      [cx - fAbs * sc, cx + fAbs * sc].forEach(fx => {
        ctx1.beginPath(); ctx1.moveTo(fx, 15); ctx1.lineTo(fx, h - 15); ctx1.stroke();
      });
      ctx1.restore();

      // Linza
      ctx1.strokeStyle = '#0284c7'; ctx1.lineWidth = 3;
      ctx1.beginPath(); ctx1.moveTo(cx, 25); ctx1.lineTo(cx, h - 25); ctx1.stroke();
      const dir = m1Convex ? 1 : -1;
      ctx1.beginPath();
      ctx1.moveTo(cx - 8, 25 + 8 * dir); ctx1.lineTo(cx, 25); ctx1.lineTo(cx + 8, 25 + 8 * dir);
      ctx1.moveTo(cx - 8, h - 25 - 8 * dir); ctx1.lineTo(cx, h - 25); ctx1.lineTo(cx + 8, h - 25 - 8 * dir);
      ctx1.stroke();

      // F va 2F nuqtalar
      ctx1.fillStyle = '#0f172a'; ctx1.font = 'bold 11px sans-serif'; ctx1.textAlign = 'center';
      [{ x: cx - fAbs * sc, t: 'F' }, { x: cx + fAbs * sc, t: 'F' }, { x: cx - 2 * fAbs * sc, t: '2F' }, { x: cx + 2 * fAbs * sc, t: '2F' }].forEach(p => {
        if (p.x > 12 && p.x < w - 12) {
          ctx1.beginPath(); ctx1.arc(p.x, cy, 3, 0, 6.28); ctx1.fill();
          ctx1.fillText(p.t, p.x, cy + 15);
        }
      });

      const objX = cx - d * sc, objTop = cy - 42;
      drawArrow1(ctx1, objX, cy, objX, objTop, '#16a34a');

      // 1-nur (parallel -> fokus) va 2-nur (markaz O)
      ctx1.strokeStyle = '#f59e0b'; ctx1.lineWidth = 1.6;
      ctx1.beginPath(); ctx1.moveTo(objX, objTop); ctx1.lineTo(cx, objTop); ctx1.stroke();
      const sl1 = (cy - objTop) / (F * sc);
      ctx1.beginPath(); ctx1.moveTo(cx, objTop); ctx1.lineTo(w, objTop + sl1 * (w - cx)); ctx1.stroke();
      const sl2 = (cy - objTop) / (cx - objX);
      ctx1.beginPath(); ctx1.moveTo(objX, objTop); ctx1.lineTo(w, objTop + sl2 * (w - objX)); ctx1.stroke();

      if (Math.abs(d - F) < 0.01) {
        m1Info.textContent = "d = F: Nurlar parallel ketadi, tasvir cheksizlikda (f = ∞).";
        return;
      }
      const f = (d * F) / (d - F);
      const gamma = Math.abs(f / d);
      if (f < 0) {
        ctx1.save(); ctx1.setLineDash([4, 3]); ctx1.strokeStyle = 'rgba(245,158,11,0.75)';
        ctx1.beginPath(); ctx1.moveTo(cx, objTop); ctx1.lineTo(0, objTop - sl1 * cx); ctx1.stroke();
        ctx1.beginPath(); ctx1.moveTo(objX, objTop); ctx1.lineTo(0, objTop - sl2 * objX); ctx1.stroke();
        ctx1.restore();
      }
      const imgX = cx + f * sc, imgTop = cy + 42 * (f / d);
      if (imgX > -120 && imgX < w + 120) drawArrow1(ctx1, imgX, cy, imgX, imgTop, '#dc2626', f < 0);
      m1Info.textContent = `f = ${f.toFixed(1)} sm | Kattalashtirish Γ = ${gamma.toFixed(2)}× | ${f > 0 ? "Haqiqiy, to'nkarilgan" : "Mavhum, to'g'ri"}`;
    }

    btnConv.onclick = () => { m1Convex = true; btnConv.classList.add('active'); btnConc.classList.remove('active'); renderSim1(); };
    btnConc.onclick = () => { m1Convex = false; btnConc.classList.add('active'); btnConv.classList.remove('active'); renderSim1(); };
    inpD.oninput = renderSim1;
    inpF.oninput = renderSim1;
    renderSim1();
    // Model 2: f(d) va Gamma(d) funksiyalarining dinamik grafigi
    dyn.appendChild(el('p', { style: 'margin-top:18px;', text: "Model 2. Tasvir masofasi f(d) va kattalashtirish Γ(d) funksiyalarining giperbolik grafigi (F = 15 sm): d masofani o'zgartirib, asimptotalar (d = F va f = F) atrofida funksiyaning xulqini kuzating." }));

    const c2 = el('canvas', { class: 'opt-canvas', width: '540', height: '280' });
    const d2Span = el('span', { text: '30 sm' });
    const inpD2 = el('input', { type: 'range', min: '3', max: '60', value: '30' });
    const m2Info = el('div', { style: 'font-size:0.9em;padding:10px;border-radius:8px;background:rgba(16,185,129,0.08);line-height:1.5;' });

    const ctrl2 = el('div', { class: 'opt-ctrl' }, [
      el('label', {}, [el('span', { text: 'Buyum masofasi (d):' }), d2Span]),
      inpD2,
      el('div', { style: 'font-size:0.85em;color:#475569;', text: "Ko'k chiziq: f(d) = dF/(d-F) | Yashil chiziq: Γ(d) = F/|d-F| (×10 sm masshtabda)" }),
      m2Info
    ]);
    dyn.appendChild(el('div', { class: 'opt-sim-wrap' }, [el('div', {}, [c2]), ctrl2]));

    const ctx2 = c2.getContext('2d');
    function renderSim2() {
      const w = c2.width, h = c2.height, ox = 55, oy = h / 2 + 20, sx = 7.2, sy = 2.0, F = 15;
      const dCur = Number(inpD2.value);
      d2Span.textContent = dCur + ' sm';
      ctx2.clearRect(0, 0, w, h);

      // Koordinata o'qlari
      ctx2.strokeStyle = '#64748b'; ctx2.lineWidth = 1.4;
      ctx2.beginPath(); ctx2.moveTo(ox, 10); ctx2.lineTo(ox, h - 10); ctx2.moveTo(15, oy); ctx2.lineTo(w - 15, oy); ctx2.stroke();
      ctx2.fillStyle = '#0f172a'; ctx2.font = '11px sans-serif';
      ctx2.fillText('d (sm)', w - 42, oy - 6); ctx2.fillText('f (sm)', ox + 6, 18);

      // Asimptotalar: d = F va f = F
      ctx2.save(); ctx2.setLineDash([4, 4]); ctx2.strokeStyle = '#94a3b8';
      ctx2.beginPath(); ctx2.moveTo(ox + F * sx, 10); ctx2.lineTo(ox + F * sx, h - 10);
      ctx2.moveTo(ox, oy - F * sy); ctx2.lineTo(w - 15, oy - F * sy); ctx2.stroke();
      ctx2.restore();
      ctx2.fillText('d=F', ox + F * sx + 3, oy + 14);
      ctx2.fillText('f=F', ox - 32, oy - F * sy + 4);

      // f(d) giperbolasi
      ctx2.strokeStyle = '#0284c7'; ctx2.lineWidth = 2.2;
      [[1, F - 0.4], [F + 0.4, 65]].forEach(([a, b]) => {
        ctx2.beginPath();
        let started = false;
        for (let d = a; d <= b; d += 0.3) {
          const f = (d * F) / (d - F);
          const px = ox + d * sx, py = oy - f * sy;
          if (py > 5 && py < h - 5) {
            if (!started) { ctx2.moveTo(px, py); started = true; } else ctx2.lineTo(px, py);
          } else started = false;
        }
        ctx2.stroke();
      });

      // Joriy nuqta (dCur, fCur)
      if (dCur !== F) {
        const fCur = (dCur * F) / (dCur - F);
        const gCur = Math.abs(fCur / dCur);
        const px = ox + dCur * sx, py = oy - fCur * sy;
        if (py > 5 && py < h - 5) {
          ctx2.fillStyle = '#dc2626';
          ctx2.beginPath(); ctx2.arc(px, py, 5, 0, 6.28); ctx2.fill();
        }
        m2Info.textContent = `d = ${dCur} sm → f = ${fCur.toFixed(1)} sm | Γ = ${gCur.toFixed(2)}×`;
      } else {
        m2Info.textContent = "d = F = 15 sm → Uzluksizlik nuqtasi (f → ±∞)";
      }
    }
    inpD2.oninput = renderSim2;
    renderSim2();
    // 5-bo'lim: 4 Darajali Masalalar To'plami
    dyn.appendChild(el('h2', { text: '5. Darajalashtirilgan masalalar (I–IV darajalar)' }));

    const problems = [
      {
        lvl: 'I daraja (Boshlang‘ich)',
        q: 'Fokus masofasi F = 20 sm bo‘lgan yig‘uvchi linzadan d = 30 sm masofada balandligi h = 4 sm bo‘lgan sham joylashtirilgan. Tasvirning linzadan uzoqligi f va balandligi H ni toping.',
        sol: 'Yupqa linza formulasidan: 1/f = 1/F - 1/d = 1/20 - 1/30 = (3 - 2)/60 = 1/60 ⇒ f = 60 sm (haqiqiy tasvir). Kattalashtirish: Γ = f/d = 60/30 = 2. Tasvir balandligi: H = Γ·h = 2·4 = 8 sm.'
      },
      {
        lvl: 'II daraja (O‘rta)',
        q: 'Sochuvchi linza buyumning 4 marta kichiklashgan mavhum tasvirini linzadan f = 15 sm masofada hosil qiladi. Linza fokus masofasi F va optik kuchi D ni aniqlang.',
        sol: 'Kattalashtirish Γ = |f|/d = 1/4 ⇒ d = 4·|f| = 4·15 = 60 sm. Sochuvchi linza uchun F < 0 va mavhum tasvir uchun f = -15 sm: 1/F = 1/d + 1/f = 1/60 - 1/15 = -3/60 = -1/20 ⇒ F = -20 sm = -0.2 m. Optik kuch: D = 1/F = -5 dptr.'
      },
      {
        lvl: 'III daraja (Murakkab — Suvga botirilgan linza)',
        q: 'Havoda optik kuchi D₁ = +5 dptr bo‘lgan shisha (n₁ = 1.5) linza suvga (n₂ = 4/3) to‘liq botirildi. Linzaning suvdagi fokus masofasi F₂ ni toping.',
        sol: 'Linzameykers formulasiga ko‘ra D = (n_nisbiy - 1)(1/R₁ + 1/R₂). Havoda: D₁ = (1.5 - 1)·K = 0.5·K. Suvda: D₂ = (1.5/(4/3) - 1)·K = (9/8 - 1)·K = 0.125·K. Nisbat olamiz: D₂/D₁ = 0.125/0.5 = 1/4 ⇒ D₂ = 5/4 = 1.25 dptr. Fokus masofasi: F₂ = 1/D₂ = 0.8 m = 80 sm.'
      },
      {
        lvl: 'IV daraja (Olimpiada — Linza va ko‘zgu sistemasi)',
        q: 'Yig‘uvchi linza (F = 20 sm) dan d = 30 sm masofada nuqtaviy yorug‘lik manbai, linzaning narigi tomonida esa undan L = 40 sm masofada bosh optik o‘qqa tik qilib yassi ko‘zgu qo‘yilgan. Sistemada hosil bo‘lgan yakuniy tasvir linzadan qanday masofada joylashadi?',
        sol: '1) Linza manbaning birinchi tasvirini o‘ng tomonda f₁ = dF/(d - F) = (30·20)/10 = 60 sm masofada hosil qilishi kerak edi, biroq yo‘lda L = 40 sm masofada yassi ko‘zgu turibdi. 2) Ko‘zgu uchun bu tasvir mavhum manba bo‘ladi (ko‘zgu orqasida 60 - 40 = 20 sm), shuning uchun ko‘zgu uni o‘zidan 20 sm chapda (linzadan 40 - 20 = 20 sm o‘ngda) yig‘adi. 3) Qaytgan nurlar linzadan ikkinchi marta d₂ = 20 sm = F masofadan o‘tadi va linzadan chapga bosh optik o‘qqa parallel dasta bo‘lib chiqadi (yakuniy tasvir cheksizlikda, f₂ = ∞).'
      }
    ];

    problems.forEach(p => {
      const solBox = el('div', { class: 'opt-sol', text: p.sol });
      const toggleBtn = el('button', { type: 'button', class: 'opt-btn', style: 'max-width:190px;margin-top:8px;', text: 'Yechimni ko‘rsatish' });
      toggleBtn.onclick = () => {
        const open = solBox.style.display === 'block';
        solBox.style.display = open ? 'none' : 'block';
        toggleBtn.textContent = open ? 'Yechimni ko‘rsatish' : 'Yechimni yashirish';
      };
      dyn.appendChild(el('div', { class: 'opt-card' }, [
        el('span', { class: 'opt-badge', text: p.lvl }),
        el('p', { style: 'margin:6px 0;', text: p.q }),
        toggleBtn,
        solBox
      ]));
    });
    // 6-bo'lim: Izohli testlar
    dyn.appendChild(el('h2', { text: '6. Mavzu yuzasidan nazorat testlari' }));

    const quizzes = [
      {
        q: '1. Ikki yoqlama qavariq shisha linza (n = 1.5) sindirish ko‘rsatkichi n = 1.7 bo‘lgan shaffof suyuqlikka tushirilsa, uning optik xossasi qanday o‘zgaradi?',
        opts: [
          'Yig‘uvchi linzaligicha qoladi, fokus masofasi kamayadi',
          'Sochuvchi linzaga aylanadi',
          'Yassi parallel plastinkaga aylanadi (D = 0)',
          'Optik kuchi o‘zgarmaydi'
        ],
        ans: 1,
        exp: 'Linzameykers formulasiga ko‘ra D = (n_l/n_m - 1)(1/R₁ + 1/R₂). Bu yerda n_l/n_m = 1.5/1.7 < 1 bo‘lgani uchun qavs manfiy bo‘ladi va qavariq linza sochuvchi linzaga aylanadi.'
      },
      {
        q: '2. Yig‘uvchi linzaning yuqori yarmi qora qog‘oz bilan yopib qo‘yilsa, ekrandagi haqiqiy tasvirda qanday o‘zgarish kuzatiladi?',
        opts: [
          'Tasvirning yuqori yarmi yo‘qoladi',
          'Tasvirning pastki yarmi yo‘qoladi',
          'Tasvir to‘liq saqlanadi, faqat yorqinligi kamayadi',
          'Tasvir o‘lchami ikki marta kichrayadi'
        ],
        ans: 2,
        exp: 'Buyumning har bir nuqtasidan chiquvchi nurlar linzaning barcha ochiq qismlari orqali o‘tib, yana o‘sha tasvir nuqtasida yig‘iladi. Faqat yorug‘lik oqimi kamaygani uchun tasvir xiralashadi.'
      },
      {
        q: '3. Buyum va ekran orasidagi masofa L = 90 sm. Ular orasida yig‘uvchi linzani surib, ekranda ikki marta aniq tasvir hosil qilindi. Linzaning ikki vaziyati orasidagi masofa l = 30 sm bo‘lsa, linza fokus masofasi F qanchaga teng?',
        opts: ['15 sm', '20 sm', '22.5 sm', '30 sm'],
        ans: 1,
        exp: 'Bessel formulasiga ko‘ra: F = (L² - l²) / (4L) = (90² - 30²) / (4·90) = (8100 - 900) / 360 = 7200 / 360 = 20 sm.'
      },
      {
        q: '4. Qanday shart bajarilganda yig‘uvchi linza buyumning mavhum, to‘g‘ri va kattalashgan tasvirini hosil qiladi?',
        opts: ['d > 2F', 'F < d < 2F', 'd = F', 'd < F'],
        ans: 3,
        exp: 'Buyum linza va bosh fokus orasida (d < F) joylashganda linzadan chiqqan nurlar sochiluvchi dasta hosil qiladi va ularning teskari davomlari kesishib mavhum, to‘g‘ri, kattalashgan tasvir (lupa rejimi) beradi.'
      }
    ];

    quizzes.forEach(item => {
      const expBox = el('div', { class: 'opt-sol', text: 'Izoh: ' + item.exp });
      const optBtns = item.opts.map((optText, idx) => {
        const b = el('button', { type: 'button', class: 'opt-quiz-opt', text: optText });
        b.onclick = () => {
          optBtns.forEach(btn => btn.classList.remove('correct', 'wrong'));
          b.classList.add(idx === item.ans ? 'correct' : 'wrong');
          if (idx !== item.ans) optBtns[item.ans].classList.add('correct');
          expBox.style.display = 'block';
        };
        return b;
      });
      dyn.appendChild(el('div', { class: 'opt-card' }, [
        el('p', { style: 'font-weight:600;margin-bottom:8px;', text: item.q }),
        ...optBtns,
        expBox
      ]));
    });
  }
};
