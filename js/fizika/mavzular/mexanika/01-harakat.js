window.CURRENT_TOPIC = {
  headerTitle: "1.1. Mexanik harakat va sanoq sistemasi",
  content: `
    <style>
      .m-box { background: rgba(128,128,128,0.07); border: 1px solid var(--border); border-radius: 10px; padding: 14px; margin: 14px 0; }
      .m-h { color: var(--accent); font-weight: 700; font-size: 1.05rem; margin-bottom: 8px; border-bottom: 1px solid var(--border); padding-bottom: 5px; }
      .m-der { background: rgba(128,128,128,0.06); border-left: 3px solid var(--accent); padding: 8px 12px; margin: 8px 0; font-size: 0.94rem; }
      .m-btn { background: rgba(128,128,128,0.15); color: inherit; border: 1px solid var(--border); padding: 7px 11px; border-radius: 7px; cursor: pointer; font-weight: 600; font-size: 0.88rem; }
      .m-btn.active, .m-btn-p { background: var(--accent); color: #fff; border-color: var(--accent); }
      .m-cnv { width: 100%; display: block; border-radius: 8px; background: #0f172a; border: 1px solid var(--border); margin: 8px 0; touch-action: none; }
      .m-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 6px; margin-top: 8px; }
      .m-stat { background: rgba(128,128,128,0.1); padding: 7px 10px; border-radius: 7px; font-size: 0.88rem; }
      .m-sol { display: none; margin-top: 8px; padding-top: 8px; border-top: 1px dashed var(--border); font-size: 0.93rem; }
      .m-sol.open { display: block; }
      .m-opt { display: block; width: 100%; text-align: left; margin: 5px 0; padding: 9px 11px; border-radius: 7px; border: 1px solid var(--border); background: rgba(128,128,128,0.06); color: inherit; cursor: pointer; font-size: 0.92rem; }
      .m-opt.ok { background: rgba(16,185,129,0.2); border-color: #10b981; }
      .m-opt.no { background: rgba(239,68,68,0.2); border-color: #ef4444; }
    </style>

    <div class="m-box">
      <div class="m-h">§ 1. Mexanik harakat, sanoq sistemasi va ko'chish formulalari</div>
      <p><b>Ta'rif 1.</b> Jismning fazodagi vaziyatining vaqt o'tishi bilan boshqa jismlarga nisbatan o'zgarishi <b>mexanik harakat</b> deyiladi.</p>
      <p style="margin-top:5px;"><b>Ta'rif 2.</b> O'lchamlarini berilgan sharoitda hisobga olmaslik mumkin bo'lgan jism <b>moddiy nuqta</b> deyiladi.</p>
      <p style="margin-top:5px;"><b>Ta'rif 3.</b> Sanoq jismi, unga bog'langan koordinata o'qlari va vaqtni o'lchovchi asbob majmui <b>sanoq sistemasi</b> $\{O, X, Y, Z, t\}$ ni tashkil etadi.</p>

      <div class="m-der">
        <b>1. Ko'chish vektori va 3D modulni keltirib chiqarish:</b><br>
        Boshlang'ich $M_0(x_0, y_0, z_0)$ va oxirgi $M(x, y, z)$ nuqtalarning radius-vektorlari:
        $$\vec{r}_0 = x_0\vec{i} + y_0\vec{j} + z_0\vec{k}, \qquad \vec{r} = x\vec{i} + y\vec{j} + z\vec{k}$$
        Ko'chish vektori radius-vektorlar farqiga teng:
        $$\vec{s} = \Delta\vec{r} = \vec{r} - \vec{r}_0 = (x - x_0)\vec{i} + (y - y_0)\vec{j} + (z - z_0)\vec{k}$$
        Proyeksiyalarni $s_x = x - x_0$, $s_y = y - y_0$, $s_z = z - z_0$ deb belgilab, Pifagor teoremasini ikki marta qo'llasak:
        $$s = |\vec{s}| = \sqrt{s_x^2 + s_y^2 + s_z^2} = \sqrt{(x - x_0)^2 + (y - y_0)^2 + (z - z_0)^2}$$
      </div>

      <div class="m-der">
        <b>2. Ikki o'lchovli ($XOY$) tekislikdagi hisoblar:</b><br>
        Tekislikda $z = z_0 = 0$ bo'lgani uchun ko'chish proyeksiyalari va moduli:
        $$s_x = x - x_0, \qquad s_y = y - y_0, \qquad s = \sqrt{s_x^2 + s_y^2} = \sqrt{(x - x_0)^2 + (y - y_0)^2}$$
        Ko'chish vektorining $OX$ o'qi bilan tashkil etgan $\alpha$ burchagi trigonometrik nisbatlardan kelib chiqadi:
        $$\cos\alpha = \frac{s_x}{s}, \quad \sin\alpha = \frac{s_y}{s} \quad \Rightarrow \quad \tan\alpha = \frac{s_y}{s_x} \quad \Rightarrow \quad \alpha = \arctan\left(\frac{y - y_0}{x - x_0}\right)$$
      </div>
    </div>
    <div class="m-box">
      <div class="m-h">§ 2. Harakatning nisbiyligi va tezliklarni qo'shish (1D va 2D)</div>

      <div class="m-der">
        <b>1. Galiley almashtirishlari va vektor qonunni keltirib chiqarish:</b><br>
        Qo'zg'almas $K$ va unga nisbatan $\vec{v}_1$ tezlik bilan ilgarilanma harakatlanayotgan $K'$ sanoq sistemalarini qaraymiz. $\Delta t$ vaqtda $K'$ sistemaning boshi $\Delta\vec{r}_{O'} = \vec{v}_1 \Delta t$ ga siljiydi. Moddiy nuqtaning radius-vektorlari bog'lanishi:
        $$\vec{r} = \vec{r}' + \vec{r}_{O'} \quad \Rightarrow \quad \Delta\vec{r} = \Delta\vec{r}' + \vec{v}_1 \Delta t$$
        Tenglikning ikkala tomonini $\Delta t$ ga bo'lib, tezliklarni qo'shish va nisbiy tezlik formulalarini olamiz:
        $$\frac{\Delta\vec{r}}{\Delta t} = \frac{\Delta\vec{r}'}{\Delta t} + \vec{v}_1 \quad \Rightarrow \quad \vec{v} = \vec{v}' + \vec{v}_1 \quad \text{va} \quad \vec{v}' = \vec{v} - \vec{v}_1$$
      </div>

      <div class="m-der">
        <b>2. Ikki o'lchovli ($XOY$) tekislikda $\varphi$ burchak ostida tezliklarni qo'shish:</b><br>
        $OX$ o'qini $\vec{v}_1$ yo'nalishi bo'yicha yo'naltiramiz. Unga $\varphi$ burchak ostida yo'nalgan $\vec{v}'$ (yoki $\vec{v}_2$) tezlik proyeksiyalari:
        $$v_x = v_1 + v_2 \cos\varphi, \qquad v_y = v_2 \sin\varphi$$
        Natijaviy tezlik moduli $v = \sqrt{v_x^2 + v_y^2}$ formuladan $\cos^2\varphi + \sin^2\varphi = 1$ ayniyatni qo'llab keltirib chiqariladi:
        $$v = \sqrt{(v_1 + v_2\cos\varphi)^2 + (v_2\sin\varphi)^2} = \sqrt{v_1^2 + 2v_1v_2\cos\varphi + v_2^2(\cos^2\varphi + \sin^2\varphi)} = \sqrt{v_1^2 + v_2^2 + 2v_1v_2\cos\varphi}$$
        Yo'nalish burchagi $\theta$: $\tan\theta = \frac{v_y}{v_x} = \frac{v_2\sin\varphi}{v_1 + v_2\cos\varphi}$.<br>
        <i>Xususiy hollar:</i> $\varphi = 0^\circ \Rightarrow v = v_1 + v_2$; $\varphi = 180^\circ \Rightarrow v = |v_1 - v_2|$; $\varphi = 90^\circ \Rightarrow v = \sqrt{v_1^2 + v_2^2}$.
      </div>

      <p style="font-weight:600; margin-top:10px;">Model 1. Sanoq sistemasi va nisbiy tezliklar ($K$, $K'$):</p>
      <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:6px;" id="relObsBtns">
        <button class="m-btn active" data-obs="earth">Sanoq jismi: Yer ($K$)</button>
        <button class="m-btn" data-obs="train">Sanoq jismi: Poyezd ($K'$)</button>
        <button class="m-btn" data-obs="pass">Sanoq jismi: Yo'lovchi</button>
      </div>
      <canvas id="relCanvas" class="m-cnv" width="600" height="160"></canvas>
      <div style="margin:6px 0;">
        <label style="display:flex; justify-content:space-between; font-size:0.88rem;">
          <span>$K'$ sistema (poyezd) tezligi ($v_1$):</span> <b id="v1Val">+12 m/s</b>
        </label>
        <input type="range" id="v1Slider" min="-20" max="20" value="12" style="width:100%;">
      </div>
      <div style="margin:6px 0;">
        <label style="display:flex; justify-content:space-between; font-size:0.88rem;">
          <span>Jismning $K'$ ga nisbatan tezligi ($v'$):</span> <b id="v2Val">+5 m/s</b>
        </label>
        <input type="range" id="v2Slider" min="-10" max="10" value="5" style="width:100%;">
      </div>
      <div id="relInfo" class="m-stat"></div>
    </div>
    <div class="m-box">
      <div class="m-h">§ 3. Trayektoriya, yo'l ($l$) va ko'chish ($s$) munosabati</div>
      <p><b>Ta'rif 4.</b> Moddiy nuqtaning fazoda chizgan uzluksiz chizig'i <b>trayektoriya</b>, shu trayektoriyaning uzunligi esa <b>bosib o'tilgan yo'l</b> ($l \ge 0$, skalyar) deyiladi.</p>

      <div class="m-der">
        <b>Yo'l va ko'chish moduli tengsizligini ($l \ge s$) keltirib chiqarish:</b><br>
        Egri trayektoriyani $n$ ta elementar $\Delta\vec{r}_i$ ko'chishlarga ajratamiz. Har bir elementar kesma uzunligi $\Delta l_i = |\Delta\vec{r}_i|$ ga teng ($n \to \infty$ da). To'liq yo'l va natijaviy ko'chish:
        $$l = \sum_{i=1}^{n} \Delta l_i = \sum_{i=1}^{n} |\Delta\vec{r}_i|, \qquad \vec{s} = \sum_{i=1}^{n} \Delta\vec{r}_i$$
        Vektorlar yig'indisi uchun uchburchak tengsizligiga ko'ra $|\vec{a} + \vec{b}| \le |\vec{a}| + |\vec{b}|$. Buni $n$ ta elementar vektor uchun qo'llasak:
        $$s = \left|\sum_{i=1}^{n} \Delta\vec{r}_i\right| \le \sum_{i=1}^{n} |\Delta\vec{r}_i| = l \quad \Rightarrow \quad l \ge s$$
        <i>Xulosa:</i> $l = s$ tenglik faqat $\Delta\vec{r}_i$ vektorlar bir xil yo'nalishga ega bo'lganda (yo'nalish o'zgarmas to'g'ri chiziqli harakatda) o'rinli. Yopiq trayektoriyada ($M \equiv M_0$) esa $s = 0$, lekin $l > 0$.
      </div>

      <p style="font-weight:600; margin-top:10px;">Model 2. 2D koordinata tekisligida erkin trayektoriya konstruktori ($XOY$):</p>
      <p style="font-size:0.86rem; opacity:0.85;">Koordinata tekisligida sichqoncha yoki barmoq bilan ixtiyoriy egri chiziq chizing (1 katak = 1 m):</p>
      <div style="display:flex; gap:6px; flex-wrap:wrap; margin:6px 0;">
        <button class="m-btn m-btn-p" id="playPathBtn">▶ Jismni harakatlantirish</button>
        <button class="m-btn" id="closePathBtn">Yopiq trayektoriya ($s = 0$)</button>
        <button class="m-btn" id="clearPathBtn">Tozalash</button>
      </div>
      <canvas id="pathCanvas" class="m-cnv" width="600" height="300"></canvas>
      <div class="m-grid" id="pathStats">
        <div class="m-stat">Yo'l: <b>$l = 0.00\text{ m}$</b></div>
        <div class="m-stat">Ko'chish: <b>$s = 0.00\text{ m}$</b></div>
        <div class="m-stat">Proyeksiyalar: <b>$s_x = 0, s_y = 0$</b></div>
        <div class="m-stat">Burchak ($OX$): <b>$\alpha = 0^\circ$</b></div>
      </div>
    </div>
    <div class="m-box">
      <div class="m-h">§ 4. Masalalar va matematik tahlil</div>

      <div style="margin-bottom:12px;">
        <b>1-daraja.</b> Moddiy nuqta $A(-2; 3)\text{ m}$ nuqtadan $B(4; 11)\text{ m}$ nuqtaga ko'chdi. Ko'chish proyeksiyalari ($s_x, s_y$), moduli ($s$) va $OX$ o'qi bilan tashkil etgan burchagini ($\alpha$) toping.<br>
        <button class="m-btn" style="margin-top:6px;" data-sol="sol1">Yechimni ko'rish</button>
        <div class="m-sol" id="sol1">
          <b>1) Proyeksiyalar:</b> $s_x = x_B - x_A = 4 - (-2) = 6\text{ m}$, $\quad s_y = y_B - y_A = 11 - 3 = 8\text{ m}$.<br>
          <b>2) Ko'chish moduli:</b> $s = \sqrt{s_x^2 + s_y^2} = \sqrt{6^2 + 8^2} = \sqrt{36 + 64} = 10\text{ m}$.<br>
          <b>3) Yo'nalish burchagi:</b> $\tan\alpha = \frac{s_y}{s_x} = \frac{8}{6} = \frac{4}{3} \Rightarrow \alpha = \arctan\left(\frac{4}{3}\right) \approx 53.1^\circ$.
        </div>
      </div>

      <div style="margin-bottom:12px;">
        <b>2-daraja.</b> Qayiq tinch suvda $v_1 = 4\text{ m/s}$ tezlik bilan oqimga perpendikulyar ($\varphi = 90^\circ$) yo'nalishda suzmoqda. Oqim tezligi $v_2 = 3\text{ m/s}$ bo'lsa, qayiqning qirg'oqqa nisbatan tezligi ($v$) va og'ish burchagini ($\theta$) keltirib chiqaring.<br>
        <button class="m-btn" style="margin-top:6px;" data-sol="sol2">Yechimni ko'rish</button>
        <div class="m-sol" id="sol2">
          <b>1) Kosinuslar teoremasidan ($\varphi = 90^\circ \Rightarrow \cos 90^\circ = 0$):</b><br>
          $v = \sqrt{v_1^2 + v_2^2 + 2v_1v_2\cos 90^\circ} = \sqrt{v_1^2 + v_2^2} = \sqrt{4^2 + 3^2} = 5\text{ m/s}$.<br>
          <b>2) Og'ish burchagi:</b> $\tan\theta = \frac{v_2}{v_1} = \frac{3}{4} = 0.75 \Rightarrow \theta \approx 36.9^\circ$.
        </div>
      </div>

      <div style="margin-bottom:12px;">
        <b>3-daraja.</b> Radiusi $R$ bo'lgan aylana bo'ylab harakatlanayotgan moddiy nuqta markaziy burchagi $\varphi$ ga teng yoyni bosib o'tdi. Bosib o'tilgan yo'l ($l$) va ko'chish moduli ($s$) formulasini keltirib chiqaring hamda $R = 10\text{ m}$, $\varphi = 120^\circ$ uchun hisoblang.<br>
        <button class="m-btn" style="margin-top:6px;" data-sol="sol3">Yechimni ko'rish</button>
        <div class="m-sol" id="sol3">
          <b>1) Yo'l formulasi:</b> Yoy uzunligi markaziy burchakning radian o'lchoviga proporsional: $l = R\varphi_{\text{rad}} = \frac{\pi R \varphi^\circ}{180^\circ}$.<br>
          <b>2) Ko'chish formulasi:</b> Yon tomonlari $R$ va uchidagi burchagi $\varphi$ bo'lgan teng yonli uchburchak asosini kosinuslar teoremasidan topamiz:<br>
          $s = \sqrt{R^2 + R^2 - 2R^2\cos\varphi} = R\sqrt{2(1 - \cos\varphi)} = R\sqrt{2 \cdot 2\sin^2\frac{\varphi}{2}} = 2R\sin\frac{\varphi}{2}$.<br>
          <b>3) Hisoblash ($R = 10\text{ m}, \varphi = 120^\circ$):</b><br>
          $l = \frac{\pi \cdot 10 \cdot 120^\circ}{180^\circ} = \frac{20\pi}{3} \approx 20.94\text{ m}$, $\quad s = 2 \cdot 10 \cdot \sin 60^\circ = 20 \cdot \frac{\sqrt{3}}{2} = 10\sqrt{3} \approx 17.32\text{ m}$.
        </div>
      </div>

      <div>
        <b>4-daraja.</b> Radiusi $R = 2\text{ m}$ bo'lgan g'ildirak gorizontal tekislikda sirpanmasdan yarim aylanish ($\varphi = \pi$) qildi. G'ildirakning yerga tegib turgan $A$ nuqtasi ko'chishining modulini ($s_A$) keltirib chiqaring.<br>
        <button class="m-btn" style="margin-top:6px;" data-sol="sol4">Yechimni ko'rish</button>
        <div class="m-sol" id="sol4">
          <b>1) Gorizontal siljish ($s_x$):</b> Sirpanmasdan yarim aylanishda g'ildirak markazi yarim aylana uzunligiga teng masofaga siljiydi: $s_x = \pi R$.<br>
          <b>2) Vertikal siljish ($s_y$):</b> Eng pastki nuqta eng yuqori nuqtaga ko'tariladi, demak vertikal ko'chish diametrga teng: $s_y = 2R$.<br>
          <b>3) Natijaviy ko'chish:</b> $s_A = \sqrt{s_x^2 + s_y^2} = \sqrt{(\pi R)^2 + (2R)^2} = R\sqrt{\pi^2 + 4}$.<br>
          $R = 2\text{ m}$ da: $s_A = 2\sqrt{9.87 + 4} = 2\sqrt{13.87} \approx 7.45\text{ m}$.
        </div>
      </div>
    </div>

    <div class="m-box">
      <div class="m-h">§ 5. Nazorat savollari</div>
      <div id="quizBox"></div>
    </div>
  `,
  onRender(root) {
    // 1. Yechim tugmalari
    root.querySelectorAll("[data-sol]").forEach(btn => {
      btn.addEventListener("click", () => {
        const box = root.querySelector("#" + btn.getAttribute("data-sol"));
        box.classList.toggle("open");
        btn.textContent = box.classList.contains("open") ? "Yechimni yashirish" : "Yechimni ko'rish";
      });
    });

    // 2. MODEL 1: Nisbiy tezliklar (K va K')
    const relCnv = root.querySelector("#relCanvas");
    const rCtx = relCnv.getContext("2d");
    let obs = "earth";
    let v1 = 12, v2 = 5;
    let xTrain = 200, xPass = 60, xTree = 0;

    const v1S = root.querySelector("#v1Slider");
    const v2S = root.querySelector("#v2Slider");
    const v1Val = root.querySelector("#v1Val");
    const v2Val = root.querySelector("#v2Val");
    const relInfo = root.querySelector("#relInfo");

    function updateRelInfo() {
      v1Val.textContent = (v1 >= 0 ? "+" : "") + v1 + " m/s";
      v2Val.textContent = (v2 >= 0 ? "+" : "") + v2 + " m/s";
      const vEarth = v1 + v2;
      if (obs === "earth") {
        relInfo.innerHTML = `<b>Sanoq jismi — Yer ($K$):</b> $v_{\\text{yer}} = 0$, $v_{K'} = ${v1}\\text{ m/s}$, $v_{\\text{jism}} = v_1 + v' = ${vEarth}\\text{ m/s}$.`;
      } else if (obs === "train") {
        relInfo.innerHTML = `<b>Sanoq jismi — Poyezd ($K'$):</b> $v_{\\text{yer}} = ${-v1}\\text{ m/s}$, $v_{K'} = 0$, $v_{\\text{jism}} = v' = ${v2}\\text{ m/s}$.`;
      } else {
        relInfo.innerHTML = `<b>Sanoq jismi — Yo'lovchi:</b> $v_{\\text{yer}} = ${-vEarth}\\text{ m/s}$, $v_{K'} = ${-v2}\\text{ m/s}$, $v_{\\text{jism}} = 0$.`;
      }
    }

    root.querySelectorAll("#relObsBtns .m-btn").forEach(b => {
      b.addEventListener("click", () => {
        root.querySelectorAll("#relObsBtns .m-btn").forEach(x => x.classList.remove("active"));
        b.classList.add("active");
        obs = b.getAttribute("data-obs");
        updateRelInfo();
      });
    });

    v1S.addEventListener("input", () => { v1 = Number(v1S.value); updateRelInfo(); });
    v2S.addEventListener("input", () => { v2 = Number(v2S.value); updateRelInfo(); });
    updateRelInfo();

    function drawArrow(ctx, x, y, dx, color) {
      if (Math.abs(dx) < 2) return;
      ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + dx, y); ctx.stroke();
      const s = dx > 0 ? 1 : -1;
      ctx.beginPath(); ctx.moveTo(x + dx, y);
      ctx.lineTo(x + dx - 7 * s, y - 4); ctx.lineTo(x + dx - 7 * s, y + 4); ctx.fill();
    }

    let animId1;
    function loopRel() {
      if (!document.body.contains(relCnv)) return;
      const w = relCnv.width, h = relCnv.height;
      rCtx.clearRect(0, 0, w, h);

      const vEarth = v1 + v2;
      const dt = 0.04;
      if (obs === "earth") {
        xTrain = (xTrain + v1 * dt * 15 + w) % w;
        xPass = (xPass + v2 * dt * 15 + 180) % 180;
      } else if (obs === "train") {
        xTree = (xTree - v1 * dt * 15 + w) % w;
        xPass = (xPass + v2 * dt * 15 + 180) % 180;
      } else {
        xTree = (xTree - vEarth * dt * 15 + w) % w;
        xTrain = (xTrain - v2 * dt * 15 + w) % w;
      }

      // Yer chizig'i va ustunlar
      rCtx.strokeStyle = "#475569"; rCtx.lineWidth = 2;
      rCtx.beginPath(); rCtx.moveTo(0, 132); rCtx.lineTo(w, 132); rCtx.stroke();
      for (let i = 0; i < 4; i++) {
        const tx = (xTree + i * 160) % w;
        rCtx.fillStyle = "#10b981"; rCtx.fillRect(tx - 2, 108, 4, 24);
        rCtx.beginPath(); rCtx.arc(tx, 104, 11, 0, Math.PI * 2); rCtx.fill();
      }

      // K' (Vagon)
      const trainX = obs === "earth" ? xTrain : (obs === "train" ? 200 : xTrain);
      rCtx.strokeStyle = "#38bdf8"; rCtx.lineWidth = 2.5;
      rCtx.strokeRect(trainX, 62, 190, 62);
      rCtx.fillStyle = "rgba(56,189,248,0.12)"; rCtx.fillRect(trainX, 62, 190, 62);
      const relTrainV = obs === "earth" ? v1 : (obs === "train" ? 0 : -v2);
      drawArrow(rCtx, trainX + 95, 50, relTrainV * 3, "#38bdf8");

      // Jism (Yo'lovchi)
      const px = trainX + 10 + xPass;
      rCtx.fillStyle = "#f59e0b";
      rCtx.beginPath(); rCtx.arc(px, 95, 6, 0, Math.PI * 2); rCtx.fill();
      rCtx.fillRect(px - 3, 102, 6, 18);
      const relPassV = obs === "earth" ? vEarth : (obs === "train" ? v2 : 0);
      drawArrow(rCtx, px, 82, relPassV * 3, "#f59e0b");

      animId1 = requestAnimationFrame(loopRel);
    }
    loopRel();
    // 3. MODEL 2: 2D Erkin trayektoriya konstruktori
    const pCnv = root.querySelector("#pathCanvas");
    const pCtx = pCnv.getContext("2d");
    const pStats = root.querySelector("#pathStats");
    let pts = [];
    let drawing = false;
    let animProg = -1;
    const GRID = 30; // 30 px = 1 m

    function getPos(e) {
      const rect = pCnv.getBoundingClientRect();
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      const cy = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: (cx - rect.left) * (pCnv.width / rect.width),
        y: (cy - rect.top) * (pCnv.height / rect.height)
      };
    }

    function calcPath() {
      let l = 0;
      for (let i = 1; i < pts.length; i++) {
        l += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y) / GRID;
      }
      let sx = 0, sy = 0, s = 0, ang = 0;
      if (pts.length >= 2) {
        const p0 = pts[0], pn = pts[pts.length - 1];
        sx = (pn.x - p0.x) / GRID;
        sy = -(pn.y - p0.y) / GRID; // Y o'qi yuqoriga musbat
        s = Math.hypot(sx, sy);
        ang = s > 0.01 ? (Math.atan2(sy, sx) * 180 / Math.PI) : 0;
      }
      pStats.innerHTML = `
        <div class="m-stat">Yo'l: <b>l = ${l.toFixed(2)} m</b></div>
        <div class="m-stat">Ko'chish: <b>s = ${s.toFixed(2)} m</b></div>
        <div class="m-stat">Proyeksiyalar: <b>sₓ = ${sx.toFixed(2)} m, sᵧ = ${sy.toFixed(2)} m</b></div>
        <div class="m-stat">Burchak (OX): <b>α = ${ang.toFixed(1)}°</b></div>
      `;
    }

    function drawPath() {
      const w = pCnv.width, h = pCnv.height;
      const ox = Math.floor(w / (2 * GRID)) * GRID;
      const oy = Math.floor(h / (2 * GRID)) * GRID;
      pCtx.clearRect(0, 0, w, h);

      // To'r (kataklar)
      pCtx.strokeStyle = "rgba(148,163,184,0.14)";
      pCtx.lineWidth = 1;
      for (let x = 0; x <= w; x += GRID) { pCtx.beginPath(); pCtx.moveTo(x, 0); pCtx.lineTo(x, h); pCtx.stroke(); }
      for (let y = 0; y <= h; y += GRID) { pCtx.beginPath(); pCtx.moveTo(0, y); pCtx.lineTo(w, y); pCtx.stroke(); }

      // Koordinata o'qlari OX va OY
      pCtx.strokeStyle = "rgba(148,163,184,0.5)";
      pCtx.lineWidth = 1.6;
      pCtx.beginPath(); pCtx.moveTo(0, oy); pCtx.lineTo(w, oy); pCtx.stroke();
      pCtx.beginPath(); pCtx.moveTo(ox, 0); pCtx.lineTo(ox, h); pCtx.stroke();
      pCtx.fillStyle = "#94a3b8"; pCtx.font = "12px sans-serif";
      pCtx.fillText("X", w - 14, oy - 6); pCtx.fillText("Y", ox + 6, 14); pCtx.fillText("O", ox - 13, oy + 14);

      if (pts.length === 0) return;

      // Trayektoriya (l)
      pCtx.strokeStyle = "#38bdf8";
      pCtx.lineWidth = 3;
      pCtx.beginPath();
      pCtx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) pCtx.lineTo(pts[i].x, pts[i].y);
      pCtx.stroke();

      // Ko'chish vektori (s) va proyeksiyalar
      if (pts.length >= 2) {
        const p0 = pts[0], pn = pts[pts.length - 1];
        // Proyeksiyalar shtrix chiziqlari
        pCtx.setLineDash([4, 4]);
        pCtx.strokeStyle = "rgba(245,158,11,0.55)";
        pCtx.lineWidth = 1.5;
        pCtx.beginPath(); pCtx.moveTo(p0.x, p0.y); pCtx.lineTo(pn.x, p0.y); pCtx.lineTo(pn.x, pn.y); pCtx.stroke();
        pCtx.setLineDash([]);

        // Ko'chish vektori
        const dx = pn.x - p0.x, dy = pn.y - p0.y;
        const len = Math.hypot(dx, dy);
        if (len > 3) {
          pCtx.strokeStyle = "#f59e0b"; pCtx.fillStyle = "#f59e0b"; pCtx.lineWidth = 2.6;
          pCtx.beginPath(); pCtx.moveTo(p0.x, p0.y); pCtx.lineTo(pn.x, pn.y); pCtx.stroke();
          const a = Math.atan2(dy, dx);
          pCtx.beginPath(); pCtx.moveTo(pn.x, pn.y);
          pCtx.lineTo(pn.x - 10 * Math.cos(a - 0.35), pn.y - 10 * Math.sin(a - 0.35));
          pCtx.lineTo(pn.x - 10 * Math.cos(a + 0.35), pn.y - 10 * Math.sin(a + 0.35));
          pCtx.fill();
        }
      }

      // Boshlang'ich va oxirgi nuqtalar
      pCtx.fillStyle = "#10b981";
      pCtx.beginPath(); pCtx.arc(pts[0].x, pts[0].y, 5, 0, Math.PI * 2); pCtx.fill();
      if (pts.length >= 2) {
        const pn = pts[pts.length - 1];
        pCtx.fillStyle = "#ef4444";
        pCtx.beginPath(); pCtx.arc(pn.x, pn.y, 5, 0, Math.PI * 2); pCtx.fill();
      }

      // Harakatlanayotgan jism animatsiyasi
      if (animProg >= 0 && animProg < pts.length) {
        const cur = pts[Math.floor(animProg)];
        pCtx.fillStyle = "#ffffff";
        pCtx.beginPath(); pCtx.arc(cur.x, cur.y, 6.5, 0, Math.PI * 2); pCtx.fill();
      }
    }

    function startDraw(e) {
      e.preventDefault();
      drawing = true;
      animProg = -1;
      pts = [getPos(e)];
      calcPath(); drawPath();
    }
    function moveDraw(e) {
      if (!drawing) return;
      e.preventDefault();
      const p = getPos(e);
      const last = pts[pts.length - 1];
      if (Math.hypot(p.x - last.x, p.y - last.y) >= 4) {
        pts.push(p);
        calcPath(); drawPath();
      }
    }
    function endDraw() { drawing = false; }

    pCnv.addEventListener("mousedown", startDraw);
    pCnv.addEventListener("mousemove", moveDraw);
    window.addEventListener("mouseup", endDraw);
    pCnv.addEventListener("touchstart", startDraw, { passive: false });
    pCnv.addEventListener("touchmove", moveDraw, { passive: false });
    pCnv.addEventListener("touchend", endDraw);

    root.querySelector("#clearPathBtn").addEventListener("click", () => {
      pts = []; animProg = -1; calcPath(); drawPath();
    });

    root.querySelector("#closePathBtn").addEventListener("click", () => {
      if (pts.length >= 2) {
        pts.push({ x: pts[0].x, y: pts[0].y });
        calcPath(); drawPath();
      }
    });

    root.querySelector("#playPathBtn").addEventListener("click", () => {
      if (pts.length < 2) return;
      animProg = 0;
      const step = Math.max(1, pts.length / 80);
      function stepAnim() {
        if (animProg < 0 || !document.body.contains(pCnv)) return;
        drawPath();
        animProg += step;
        if (animProg < pts.length) requestAnimationFrame(stepAnim);
        else { animProg = -1; drawPath(); }
      }
      stepAnim();
    });

    drawPath();

    // 4. Nazorat savollari
    const questions = [
      {
        q: "1. Quyidagi munosabatlardan qaysi biri mexanik harakatning istalgan turi uchun doimo o'rinli?",
        opts: ["l = s", "l ≥ s", "l < s", "s = 0"],
        ans: 1
      },
      {
        q: "2. Moddiy nuqta tekislikda A(1; 2) m nuqtadan B(4; 6) m nuqtaga ko'chdi. Ko'chish moduli nechaga teng?",
        opts: ["7 m", "5 m", "10 m", "3 m"],
        ans: 1
      },
      {
        q: "3. K' sanoq sistemasi K sistemaga nisbatan v₁ tezlik bilan harakatlanmoqda. K' sistemaga nisbatan v' tezlik bilan harakatlanayotgan jismning K ga nisbatan tezligi qanday aniqlanadi?",
        opts: ["v⃗ = v⃗' - v⃗₁", "v⃗ = v⃗₁ - v⃗'", "v⃗ = v⃗' + v⃗₁", "v⃗ = 0"],
        ans: 2
      }
    ];

    const qBox = root.querySelector("#quizBox");
    qBox.innerHTML = questions.map((item, qi) => `
      <div style="margin-bottom:12px;">
        <p style="font-weight:600; margin-bottom:5px;">${item.q}</p>
        ${item.opts.map((o, oi) => `<button class="m-opt" data-q="${qi}" data-o="${oi}">${o}</button>`).join("")}
      </div>
    `).join("");

    qBox.querySelectorAll(".m-opt").forEach(btn => {
      btn.addEventListener("click", () => {
        const qi = Number(btn.getAttribute("data-q"));
        const oi = Number(btn.getAttribute("data-o"));
        const siblings = qBox.querySelectorAll(`.m-opt[data-q="${qi}"]`);
        siblings.forEach(s => s.classList.remove("ok", "no"));
        if (oi === questions[qi].ans) {
          btn.classList.add("ok");
        } else {
          btn.classList.add("no");
          siblings[questions[qi].ans].classList.add("ok");
        }
      });
    });
  }
};
