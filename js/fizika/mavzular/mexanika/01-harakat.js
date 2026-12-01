window.CURRENT_TOPIC = {
  headerTitle: "1.1. Mexanik harakat, sanoq sistemasi va harakatning nisbiyligi",
  content: String.raw`
    <style>
      .ac-sec { background: rgba(128,128,128,0.06); border: 1px solid var(--border); border-radius: 12px; padding: 16px; margin: 16px 0; line-height: 1.65; max-width: 100%; box-sizing: border-box; }
      .ac-h { color: var(--accent); font-weight: 800; font-size: 1.1rem; margin-bottom: 12px; padding-bottom: 6px; border-bottom: 2px solid var(--accent); }
      .ac-rule { background: rgba(56,189,248,0.08); border: 1px solid rgba(56,189,248,0.35); border-left: 4px solid #38bdf8; border-radius: 8px; padding: 10px 14px; margin: 10px 0; }
      .ac-thm { background: rgba(245,158,11,0.08); border: 1px solid rgba(245,158,11,0.35); border-left: 4px solid #f59e0b; border-radius: 8px; padding: 10px 14px; margin: 10px 0; }
      .ac-proof { background: rgba(128,128,128,0.05); border-left: 3px solid var(--accent); padding: 10px 14px; margin: 8px 0 12px 0; font-size: 0.95rem; overflow-x: auto; }
      .ac-tag { display: inline-block; font-size: 0.75rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.5px; padding: 2px 7px; border-radius: 4px; margin-bottom: 4px; }
      .ac-tag-def { background: rgba(56,189,248,0.2); color: #38bdf8; }
      .ac-tag-thm { background: rgba(245,158,11,0.2); color: #f59e0b; }
      .ac-model { background: rgba(15,23,42,0.45); border: 1px solid var(--border); border-radius: 10px; padding: 12px; margin: 14px 0; }
      .ac-mtitle { font-weight: 700; color: var(--accent); margin-bottom: 8px; font-size: 0.98rem; }
      .ac-cnv { width: 100%; display: block; border-radius: 8px; background: #0b1120; border: 1px solid var(--border); margin: 8px 0; touch-action: none; }
      .ac-btn { background: rgba(128,128,128,0.16); color: inherit; border: 1px solid var(--border); padding: 7px 12px; border-radius: 7px; cursor: pointer; font-weight: 600; font-size: 0.87rem; transition: 0.15s; }
      .ac-btn:hover { border-color: var(--accent); }
      .ac-btn.active, .ac-btn-p { background: var(--accent); color: #fff; border-color: var(--accent); }
      .ac-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 8px; margin-top: 8px; }
      .ac-stat { background: rgba(128,128,128,0.1); padding: 8px 10px; border-radius: 7px; font-size: 0.88rem; }
      .ac-sol { display: none; margin-top: 10px; padding: 10px 12px; border-radius: 8px; background: rgba(128,128,128,0.07); border-left: 3px solid #10b981; font-size: 0.94rem; overflow-x: auto; }
      .ac-sol.open { display: block; }
      .ac-qcard { border: 1px solid var(--border); border-radius: 9px; padding: 12px; margin-bottom: 12px; background: rgba(128,128,128,0.04); }
      .ac-opt { display: block; width: 100%; text-align: left; margin: 6px 0; padding: 9px 12px; border-radius: 7px; border: 1px solid var(--border); background: rgba(128,128,128,0.07); color: inherit; cursor: pointer; font-size: 0.92rem; }
      .ac-opt.ok { background: rgba(16,185,129,0.22); border-color: #10b981; font-weight: 600; }
      .ac-opt.no { background: rgba(239,68,68,0.22); border-color: #ef4444; }
      .ac-qexp { display: none; margin-top: 8px; padding: 8px 10px; border-radius: 6px; font-size: 0.89rem; }
      .ac-qexp.show { display: block; }
    </style>

    <div class="ac-sec">
      <div class="ac-h">§ 1. Kinematikaning asosiy tushunchalari va harakat tenglamalari</div>

      <div class="ac-rule">
        <span class="ac-tag ac-tag-def">Ta'rif 1.1 — Mexanik harakat</span><br>
        Vaqt o'tishi bilan jismning yoki uning ayrim qismlarining fazodagi vaziyatining boshqa jismlarga nisbatan o'zgarishi <b>mexanik harakat</b> deyiladi.
      </div>

      <div class="ac-rule">
        <span class="ac-tag ac-tag-def">Ta'rif 1.2 — Moddiy nuqta</span><br>
        O'lchamlari va shaklini berilgan masala shartida hisobga olmaslik mumkin bo'lgan, massaga ega jism <b>moddiy nuqta</b> deyiladi. Har qanday qattiq jismning ilgarilanma harakatini uning bitta nuqtasi (massa markazi) harakatiga keltirish mumkin.
      </div>

      <div class="ac-rule">
        <span class="ac-tag ac-tag-def">Ta'rif 1.3 — Sanoq sistemasi</span><br>
        Tanlab olingan <b>sanoq jismi</b>, unga qattiq bog'langan <b>koordinatalar sistemasi</b> ($OXYZ$) va vaqtni o'lchovchi <b>soat</b> majmui <b>sanoq sistemasi</b> $\{O, X, Y, Z, t\}$ ni tashkil etadi.
      </div>

      <div class="ac-proof">
        <b>1. Harakatni berish usullari va trayektoriya tenglamasini keltirib chiqarish:</b><br>
        Moddiy nuqtaning $t$ vaqt momentidagi vaziyati sanoq boshi $O$ dan o'tkazilgan radius-vektor $\vec{r}(t)$ bilan aniqlanadi:
        $$\vec{r}(t) = x(t)\vec{i} + y(t)\vec{j} + z(t)\vec{k}$$
        Skalyar ko'rinishda harakat qonuni uchta tenglama bilan beriladi:
        $$x = x(t), \qquad y = y(t), \qquad z = z(t)$$
        <b>Trayektoriya tenglamasini keltirib chiqarish:</b> Parametrik tenglamalardan $t$ vaqtni yo'qotsak, trayektoriya tenglamasi hosil bo'ladi. Masalan, $x = v_0 t$ va $y = h - \frac{g t^2}{2}$ harakatda birinchi tenglamadan $t = \frac{x}{v_0}$ ni topib, ikkinchisiga qo'yamiz:
        $$y(x) = h - \frac{g}{2}\left(\frac{x}{v_0}\right)^2 = h - \frac{g}{2v_0^2}x^2$$
      </div>
    </div>
    <div class="ac-sec">
      <div class="ac-h">§ 2. Trayektoriya, ko'chish vektori va bosib o'tilgan yo'l (2D va 3D)</div>

      <div class="ac-rule">
        <span class="ac-tag ac-tag-def">Ta'rif 2.1 — Trayektoriya, yo'l va ko'chish</span><br>
        1) <b>Trayektoriya</b> — moddiy nuqtaning fazoda qoldirgan uzluksiz izi.<br>
        2) <b>Bosib o'tilgan yo'l ($l$)</b> — trayektoriyaning $\Delta t$ vaqt ichida o'tilgan qismining uzunligi ($l \ge 0$, skalyar).<br>
        3) <b>Ko'chish vektori ($\vec{s}$)</b> — boshlang'ich nuqtadan oxirgi nuqtaga yo'nalgan kesma.
      </div>

      <div class="ac-proof">
        <b>1. 3D va 2D ko'chish moduli hamda yo'nalish burchagini keltirib chiqarish:</b><br>
        $t_1$ va $t_2$ momentlarda nuqtaning radius-vektorlari $\vec{r}_1(x_1, y_1, z_1)$ va $\vec{r}_2(x_2, y_2, z_2)$ bo'lsin:
        $$\vec{s} = \Delta\vec{r} = \vec{r}_2 - \vec{r}_1 = (x_2 - x_1)\vec{i} + (y_2 - y_1)\vec{j} + (z_2 - z_1)\vec{k} = s_x\vec{i} + s_y\vec{j} + s_z\vec{k}$$
        3D fazoda Pifagor teoremasini ikki marta qo'llab modulni olamiz:
        $$s = |\vec{s}| = \sqrt{s_x^2 + s_y^2 + s_z^2} = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$$
        <b>Ikki o'lchovli ($XOY$) tekislikda:</b> $s_x = x_2 - x_1$, $s_y = y_2 - y_1$ bo'lib, ko'chish moduli va $OX$ o'qi bilan tashkil etgan $\alpha$ burchagi:
        $$s = \sqrt{s_x^2 + s_y^2}, \qquad \cos\alpha = \frac{s_x}{s}, \qquad \sin\alpha = \frac{s_y}{s} \quad \Rightarrow \quad \alpha = \arctan\left(\frac{s_y}{s_x}\right)$$
      </div>

      <div class="ac-thm">
        <span class="ac-tag ac-tag-thm">Teorema 2.1 — Yo'l va ko'chish moduli munosabati</span><br>
        Ixtiyoriy mexanik harakatda bosib o'tilgan yo'l ko'chish modulidan kichik bo'lmaydi: $l \ge |\vec{s}|$.
      </div>

      <div class="ac-proof">
        <b>Isbot:</b> Egri trayektoriyani $n$ ta cheksiz kichik $\Delta\vec{r}_i$ elementar ko'chishlarga ajratamiz ($n \to \infty$ da $\Delta l_i = |\Delta\vec{r}_i|$). U holda:
        $$l = \sum_{i=1}^{n} \Delta l_i = \sum_{i=1}^{n} |\Delta\vec{r}_i|, \qquad \vec{s} = \sum_{i=1}^{n} \Delta\vec{r}_i$$
        Vektorlar uchun uchburchak tengsizligiga ko'ra $|\sum \Delta\vec{r}_i| \le \sum |\Delta\vec{r}_i|$, bundan $s \le l$ kelib chiqadi. Tenglik ($l = s$) faqat yo'nalishi o'zgarmaydigan to'g'ri chiziqli harakatda bajariladi.
      </div>

      <div class="ac-model">
        <div class="ac-mtitle">Model 1. 2D Tekislikda erkin trayektoriya, proyeksiyalar va yo'nalish burchagi ($XOY$)</div>
        <p style="font-size:0.86rem; opacity:0.85;">Koordinata tekisligida sichqoncha yoki barmoq bilan ixtiyoriy trayektoriya chizing (1 katak = 1 m):</p>
        <div style="display:flex; gap:6px; flex-wrap:wrap; margin:8px 0;">
          <button class="ac-btn ac-btn-p" id="playPathBtn">▶ Harakatni ko'rish</button>
          <button class="ac-btn" id="closePathBtn">Yopiq kontur ($s = 0$)</button>
          <button class="ac-btn" id="clearPathBtn">Tozalash</button>
        </div>
        <canvas id="pathCanvas" class="ac-cnv" width="600" height="290"></canvas>
        <div class="ac-grid" id="pathStats">
          <div class="ac-stat">Yo'l: <b>l = 0.00 m</b></div>
          <div class="ac-stat">Ko'chish: <b>s = 0.00 m</b></div>
          <div class="ac-stat">Proyeksiyalar: <b>sₓ = 0, sᵧ = 0</b></div>
          <div class="ac-stat">Burchak ($OX$): <b>α = 0.0°</b></div>
        </div>
      </div>
    </div>
    <div class="ac-sec">
      <div class="ac-h">§ 3. Harakatning nisbiyligi, Galiley almashtirishlari va 2D tezliklarni qo'shish</div>

      <div class="ac-rule">
        <span class="ac-tag ac-tag-def">Aksioma 3.1 — Klassik mexanikada fazo va vaqt absolyutligi</span><br>
        Nyuton mexanikasida vaqt oralig'i ($\Delta t = \Delta t'$) va ikki nuqta orasidagi masofa ($l = l'$) barcha sanoq sistemalarida bir xil (invariant) deb qabul qilinadi.
      </div>

      <div class="ac-thm">
        <span class="ac-tag ac-tag-thm">Teorema 3.1 — Galiley almashtirishlari va tezliklarni qo'shish qonuni</span><br>
        Qo'zg'almas $K$ sanoq sistemasiga nisbatan $\vec{v}_0 = \text{const}$ tezlik bilan ilgarilanma harakatlanayotgan $K'$ sanoq sistemasida moddiy nuqtaning tezligi $\vec{v}'$ bo'lsa, uning $K$ sistemaga nisbatan tezligi $\vec{v} = \vec{v}' + \vec{v}_0$ ga, tezlanishi esa $\vec{a} = \vec{a}'$ ga teng.
      </div>

      <div class="ac-proof">
        <b>1. Koordinata, tezlik va tezlanish almashtirishlarini keltirib chiqarish:</b><br>
        $t = 0$ momentda $K$ va $K'$ sistemalarning koordinata boshlari ustma-ust tushsin ($O \equiv O'$). $t$ vaqt o'tgach, $O'$ nuqtaning $K$ sistemadagi radius-vektori $\vec{r}_{O'} = \vec{v}_0 t$ bo'ladi. Vektorlarni qo'shish uchburchak qoidasidan:
        $$\vec{r} = \vec{r}' + \vec{v}_0 t \quad \Rightarrow \quad x = x' + v_{0x}t, \quad y = y' + v_{0y}t, \quad z = z' + v_{0z}t$$
        Tenglikning ikkala tomonidan $t$ bo'yicha hosila olamiz:
        $$\vec{v} = \frac{d\vec{r}}{dt} = \frac{d\vec{r}'}{dt} + \vec{v}_0 \quad \Rightarrow \quad \vec{v} = \vec{v}' + \vec{v}_0, \qquad \vec{v}' = \vec{v} - \vec{v}_0$$
        <b>Tezlanishning invariantligini isbotlash:</b> Tezlik tengligidan yana bir marta vaqt bo'yicha hosila olamiz ($\vec{v}_0 = \text{const} \Rightarrow \frac{d\vec{v}_0}{dt} = 0$):
        $$\vec{a} = \frac{d\vec{v}}{dt} = \frac{d\vec{v}'}{dt} + \frac{d\vec{v}_0}{dt} = \vec{a}' + 0 \quad \Rightarrow \quad \vec{a} = \vec{a}'$$
      </div>

      <div class="ac-proof">
        <b>2. Ikki o'lchovli ($XOY$) tekislikda $\varphi$ burchak ostida tezliklarni qo'shish:</b><br>
        $OX$ o'qini $\vec{v}_1$ bo'ylab yo'naltirib, unga $\varphi$ burchak ostidagi $\vec{v}_2$ tezlikni proyeksiyalaymiz:
        $$v_x = v_1 + v_2\cos\varphi, \qquad v_y = v_2\sin\varphi$$
        Natijaviy tezlik moduli va $OX$ o'qidan og'ish burchagi ($\theta$):
        $$v = \sqrt{v_x^2 + v_y^2} = \sqrt{(v_1 + v_2\cos\varphi)^2 + (v_2\sin\varphi)^2} = \sqrt{v_1^2 + v_2^2 + 2v_1v_2\cos\varphi}$$
        $$\tan\theta = \frac{v_y}{v_x} = \frac{v_2\sin\varphi}{v_1 + v_2\cos\varphi}$$
      </div>

      <div class="ac-model">
        <div class="ac-mtitle">Model 2. Sanoq sistemalari ($K$ va $K'$) va nisbiy tezliklar (1D)</div>
        <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:6px;" id="relObsBtns">
          <button class="ac-btn active" data-obs="earth">Sanoq sistemasi: Yer ($K$)</button>
          <button class="ac-btn" data-obs="train">Sanoq sistemasi: Vagon ($K'$)</button>
          <button class="ac-btn" data-obs="pass">Sanoq sistemasi: Moddiy nuqta</button>
        </div>
        <canvas id="relCanvas" class="ac-cnv" width="600" height="175"></canvas>
        <div style="margin:6px 0;">
          <label style="display:flex; justify-content:space-between; font-size:0.87rem;">
            <span>$K'$ sistema tezligi ($v_0$):</span> <b id="v1Val">+12 m/s</b>
          </label>
          <input type="range" id="v1Slider" min="-20" max="20" value="12" style="width:100%;">
        </div>
        <div style="margin:6px 0;">
          <label style="display:flex; justify-content:space-between; font-size:0.87rem;">
            <span>Nuqtaning $K'$ ga nisbatan tezligi ($v'$):</span> <b id="v2Val">+5 m/s</b>
          </label>
          <input type="range" id="v2Slider" min="-10" max="10" value="5" style="width:100%;">
        </div>
        <div id="relInfo" class="ac-stat"></div>
      </div>

      <div class="ac-model">
        <div class="ac-mtitle">Model 3. Daryoni kechib o'tish: 2D tezlik vektorlarini qo'shish (d = 100 m)</div>
        <div style="display:flex; gap:10px; flex-wrap:wrap; font-size:0.82rem; margin-bottom:6px;">
          <span style="color:#38bdf8;">■ $\vec{v}_1$ — oqim tezligi</span>
          <span style="color:#10b981;">■ $\vec{v}_2$ — qayiq tezligi (suvga nisbatan)</span>
          <span style="color:#f59e0b;">■ $\vec{v} = \vec{v}_1 + \vec{v}_2$ — natijaviy tezlik</span>
        </div>
        <div style="display:flex; gap:6px; margin-bottom:6px;">
          <button class="ac-btn ac-btn-p" id="rivStartBtn">▶ Qayta suzish</button>
          <button class="ac-btn" id="rivPerpBtn">Eng qisqa yo'l ($\theta = 90^\circ$)</button>
        </div>
        <canvas id="riverCanvas" class="ac-cnv" width="600" height="250"></canvas>
        <div style="margin:6px 0;">
          <label style="display:flex; justify-content:space-between; font-size:0.87rem;">
            <span>Oqim tezligi ($v_1$):</span> <b id="rv1Val">3.0 m/s</b>
          </label>
          <input type="range" id="rv1Slider" min="0" max="6" step="0.5" value="3" style="width:100%;">
        </div>
        <div style="margin:6px 0;">
          <label style="display:flex; justify-content:space-between; font-size:0.87rem;">
            <span>Qayiq tezligi ($v_2$):</span> <b id="rv2Val">5.0 m/s</b>
          </label>
          <input type="range" id="rv2Slider" min="2" max="8" step="0.5" value="5" style="width:100%;">
        </div>
        <div style="margin:6px 0;">
          <label style="display:flex; justify-content:space-between; font-size:0.87rem;">
            <span>Qayiq yo'nalishi burchagi ($\varphi$, oqimga nisbatan):</span> <b id="rAngVal">90°</b>
          </label>
          <input type="range" id="rAngSlider" min="20" max="160" step="1" value="90" style="width:100%;">
        </div>
        <div class="ac-grid" id="riverInfo"></div>
      </div>
    </div>
    <div class="ac-sec">
      <div class="ac-h">§ 4. Masalalar (osondan qiyinga qarab)</div>

      <div style="margin-bottom:14px;">
        <span class="ac-tag ac-tag-def">1-daraja (Boshlang'ich)</span><br>
        Moddiy nuqta tekislikda $A(-3; 2)\text{ m}$ nuqtadan $B(5; 8)\text{ m}$ nuqtaga to'g'ri chiziq bo'ylab ko'chdi. Ko'chish proyeksiyalarini ($s_x, s_y$), modulini ($s$) va $OX$ o'qi bilan tashkil etgan burchagini ($\alpha$) aniqlang.<br>
        <button class="ac-btn" style="margin-top:6px;" data-sol="sol1">Yechimni ko'rish</button>
        <div class="ac-sol" id="sol1">
          <b>1) Ko'chish proyeksiyalari:</b><br>
          $s_x = x_B - x_A = 5 - (-3) = 8\text{ m}$, $\qquad s_y = y_B - y_A = 8 - 2 = 6\text{ m}$.<br>
          <b>2) Ko'chish moduli:</b><br>
          $s = \sqrt{s_x^2 + s_y^2} = \sqrt{8^2 + 6^2} = \sqrt{64 + 36} = 10\text{ m}$.<br>
          <b>3) Yo'nalish burchagi:</b><br>
          $\tan\alpha = \frac{s_y}{s_x} = \frac{6}{8} = 0.75 \quad \Rightarrow \quad \alpha = \arctan(0.75) \approx 36.9^\circ$.
        </div>
      </div>

      <div style="margin-bottom:14px;">
        <span class="ac-tag ac-tag-def">2-daraja (O'rta)</span><br>
        Kengligi $d = 120\text{ m}$ bo'lgan daryoda oqim tezligi $v_1 = 3\text{ m/s}$. Qayiqning tinch suvdagi tezligi $v_2 = 5\text{ m/s}$ bo'lsa: a) qayiq eng qisqa masofa bo'ylab narigi qirg'oqqa o'tishi uchun oqimga nisbatan qanday $\varphi$ burchak ostida yo'nalishi kerak; b) kechib o'tish vaqti ($t$) qanchaga teng?<br>
        <button class="ac-btn" style="margin-top:6px;" data-sol="sol2">Yechimni ko'rish</button>
        <div class="ac-sol" id="sol2">
          <b>1) Eng qisqa yo'l sharti ($v_x = 0$):</b><br>
          Natijaviy tezlik $\vec{v} = \vec{v}_1 + \vec{v}_2$ qirg'oqqa perpendikulyar ($OY$ bo'ylab) bo'lishi uchun $OX$ o'qidagi proyeksiya nolga teng bo'lishi shart:
          $$v_x = v_1 + v_2\cos\varphi = 0 \quad \Rightarrow \quad \cos\varphi = -\frac{v_1}{v_2} = -\frac{3}{5} = -0.6 \quad \Rightarrow \quad \varphi = 126.9^\circ$$
          <b>2) Perpendikulyar tezlik va vaqt:</b><br>
          $v_y = \sqrt{v_2^2 - v_1^2} = \sqrt{5^2 - 3^2} = 4\text{ m/s}$, $\qquad t = \frac{d}{v_y} = \frac{120}{4} = 30\text{ s}$.
        </div>
      </div>

      <div style="margin-bottom:14px;">
        <span class="ac-tag ac-tag-thm">3-daraja (Murakkab)</span><br>
        Moddiy nuqtaning $XOY$ tekislikdagi harakat tenglamalari $x(t) = 4\cos(\omega t)$ va $y(t) = 3\sin(\omega t)$ ko'rinishida berilgan (bu yerda $\omega = \frac{\pi}{6}\text{ rad/s}$, uzunliklar metrda). a) Trayektoriya tenglamasini keltirib chiqaring; b) $t_1 = 0$ dan $t_2 = 3\text{ s}$ gacha bo'lgan vaqtda nuqta ko'chishining modulini toping.<br>
        <button class="ac-btn" style="margin-top:6px;" data-sol="sol3">Yechimni ko'rish</button>
        <div class="ac-sol" id="sol3">
          <b>1) Trayektoriya tenglamasi ($t$ parametrni yo'qotish):</b><br>
          Tenglamalardan $\cos(\omega t) = \frac{x}{4}$ va $\sin(\omega t) = \frac{y}{3}$ ni topib, $\cos^2(\omega t) + \sin^2(\omega t) = 1$ trigonometrik ayniyatga qo'yamiz:
          $$\frac{x^2}{4^2} + \frac{y^2}{3^2} = 1 \quad \Rightarrow \quad \frac{x^2}{16} + \frac{y^2}{9} = 1$$
          Trayektoriya yarim o'qlari $a = 4\text{ m}$ va $b = 3\text{ m}$ bo'lgan ellipsdir.<br>
          <b>2) Ko'chish moduli:</b><br>
          $t_1 = 0$ da: $x_1 = 4\cos 0 = 4\text{ m}$, $y_1 = 3\sin 0 = 0$.<br>
          $t_2 = 3\text{ s}$ da ($\omega t_2 = \frac{\pi}{6}\cdot 3 = \frac{\pi}{2}$): $x_2 = 4\cos\frac{\pi}{2} = 0$, $y_2 = 3\sin\frac{\pi}{2} = 3\text{ m}$.<br>
          $s = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2} = \sqrt{(0 - 4)^2 + (3 - 0)^2} = 5\text{ m}$.
        </div>
      </div>

      <div>
        <span class="ac-tag ac-tag-thm">4-daraja (Olimpiada / Irodov)</span><br>
        Ikki moddiy nuqta $t = 0$ momentda koordinata boshidan o'zaro $\varphi = 60^\circ$ burchak ostida $v_1 = 3\text{ m/s}$ va $v_2 = 8\text{ m/s}$ o'zgarmas tezliklar bilan harakatlana boshladi. Birinchi nuqtaning ikkinchi nuqtaga nisbatan tezligi modulini ($v_{12}$) va $t = 5\text{ s}$ momentda ular orasidagi masofani ($r_{12}$) aniqlang.<br>
        <button class="ac-btn" style="margin-top:6px;" data-sol="sol4">Yechimni ko'rish</button>
        <div class="ac-sol" id="sol4">
          <b>1) Nisbiy tezlik vektorini keltirib chiqarish:</b><br>
          Ikkinchi nuqtaga bog'langan $K'$ sanoq sistemasida birinchi nuqtaning tezligi:
          $$\vec{v}_{12} = \vec{v}_1 - \vec{v}_2$$
          Kosinuslar teoremasiga ko'ra ($\cos 60^\circ = 0.5$):
          $$v_{12} = \sqrt{v_1^2 + v_2^2 - 2v_1v_2\cos\varphi} = \sqrt{3^2 + 8^2 - 2\cdot 3\cdot 8\cdot 0.5} = \sqrt{9 + 64 - 24} = \sqrt{49} = 7\text{ m/s}$$
          <b>2) $t = 5\text{ s}$ momentdagi masofa:</b><br>
          Nisbiy harakat tekis bo'lgani uchun:
          $$r_{12} = v_{12} \cdot t = 7 \cdot 5 = 35\text{ m}$$
        </div>
      </div>
    </div>

    <div class="ac-sec">
      <div class="ac-h">§ 5. Nazorat savollari (Test)</div>
      <div id="quizBox"></div>
      <div id="mex-visuals-root"></div>
    </div>
  `,
  onRender(root) {
    root.querySelectorAll("[data-sol]").forEach(btn => {
      btn.addEventListener("click", () => {
        const box = root.querySelector("#" + btn.getAttribute("data-sol"));
        box.classList.toggle("open");
        btn.textContent = box.classList.contains("open") ? "Yechimni yashirish" : "Yechimni ko'rish";
      });
    });
    const mexVis = root.querySelector('#mex-visuals-root');
    if (mexVis) {
      function el(tag, attrs = {}, children = []) {
        const node = document.createElement(tag);
        for (const [k, v] of Object.entries(attrs)) {
          if (k === 'text') node.textContent = v;
          else if (k === 'style') node.style.cssText = v;
          else node.setAttribute(k, v);
        }
        children.forEach(c => node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c));
        return node;
      }

      function svgEl(tag, attrs = {}, children = []) {
        const node = document.createElementNS('http://w3.org', tag);
        for (const [k, v] of Object.entries(attrs)) {
          if (k === 'text') node.textContent = v;
          else node.setAttribute(k, v);
        }
        children.forEach(c => node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c));
        return node;
      }

      // 1-VIZUAL: Radius-vektor va ko'chish vektorining SVG chizmasi
      const cardSvg = el('div', { style: 'border:1px solid rgba(148,163,184,0.3);border-radius:12px;padding:16px;margin:16px 0;background:rgba(148,163,184,0.06);' });
      cardSvg.appendChild(el('h3', { style: 'margin-top:0;', text: '1-chizma. Radius-vektorlar va ko‘chish vektori geometriyasi' }));

      const svg = svgEl('svg', { viewBox: '0 0 680 250', style: 'width:100%;height:auto;display:block;' }, [
        // O'qlar
        svgEl('line', { x1: '60', y1: '210', x2: '630', y2: '210', stroke: '#64748b', 'stroke-width': '2' }),
        svgEl('line', { x1: '60', y1: '210', x2: '60', y2: '20', stroke: '#64748b', 'stroke-width': '2' }),
        svgEl('text', { x: '638', y: '214', 'font-size': '14', 'font-weight': 'bold', fill: 'currentColor', text: 'X' }),
        svgEl('text', { x: '55', y: '14', 'font-size': '14', 'font-weight': 'bold', fill: 'currentColor', text: 'Y' }),
        svgEl('text', { x: '42', y: '225', 'font-size': '13', 'font-weight': 'bold', fill: 'currentColor', text: 'O' }),
        // Egri trayektoriya
        svgEl('path', { d: 'M 180 150 Q 320 30 500 95', fill: 'none', stroke: '#94a3b8', 'stroke-width': '2.2', 'stroke-dasharray': '6 4' }),
        // r0 vektori
        svgEl('line', { x1: '60', y1: '210', x2: '180', y2: '150', stroke: '#0284c7', 'stroke-width': '2.5' }),
        svgEl('circle', { cx: '180', cy: '150', r: '4.5', fill: '#0284c7' }),
        svgEl('text', { x: '105', y: '172', 'font-size': '14', 'font-weight': 'bold', fill: '#0284c7', text: 'r₀' }),
        svgEl('text', { x: '165', y: '138', 'font-size': '13', 'font-weight': 'bold', fill: 'currentColor', text: 'M₀(x₀, y₀)' }),
        // r vektori
        svgEl('line', { x1: '60', y1: '210', x2: '500', y2: '95', stroke: '#16a34a', 'stroke-width': '2.5' }),
        svgEl('circle', { cx: '500', cy: '95', r: '4.5', fill: '#16a34a' }),
        svgEl('text', { x: '295', y: '165', 'font-size': '14', 'font-weight': 'bold', fill: '#16a34a', text: 'r' }),
        svgEl('text', { x: '508', y: '92', 'font-size': '13', 'font-weight': 'bold', fill: 'currentColor', text: 'M(x, y)' }),
        // Ko'chish vektori delta r
        svgEl('line', { x1: '180', y1: '150', x2: '500', y2: '95', stroke: '#dc2626', 'stroke-width': '3' }),
        svgEl('text', { x: '330', y: '112', 'font-size': '14', 'font-weight': 'bold', fill: '#dc2626', text: 'Δr = r − r₀' }),
        svgEl('text', { x: '345', y: '56', 'font-size': '12', fill: '#64748b', text: 'Trayektoriya (yo‘l s)' })
      ]);
      cardSvg.appendChild(svg);
      mexVis.appendChild(cardSvg);
      // 2-VIZUAL: Harakatning nisbiyligi jonli animatsiyasi (Canvas)
      const cardAnim = el('div', { style: 'border:1px solid rgba(148,163,184,0.3);border-radius:12px;padding:16px;margin:16px 0;background:rgba(148,163,184,0.06);' });
      cardAnim.appendChild(el('h3', { style: 'margin-top:0;', text: '2-animatsiya. Harakatning nisbiyligi (Vagon va Yer sanoq sistemalari)' }));

      const cAnim = el('canvas', { width: '660', height: '240', style: 'width:100%;height:auto;border-radius:8px;background:#ffffff;border:1px solid #cbd5e1;display:block;' });
      const btnFrame = el('button', { type: 'button', style: 'padding:6px 14px;border-radius:7px;border:1px solid #0284c7;background:#0284c7;color:#fff;cursor:pointer;font-weight:600;', text: 'Sanoq sistemasi: Yer (Parabola)' });
      const btnReplay = el('button', { type: 'button', style: 'padding:6px 14px;border-radius:7px;border:1px solid #64748b;background:transparent;color:inherit;cursor:pointer;font-weight:600;', text: 'Qayta boshlash' });

      cardAnim.appendChild(cAnim);
      cardAnim.appendChild(el('div', { style: 'display:flex;gap:10px;margin-top:10px;' }, [btnFrame, btnReplay]));
      mexVis.appendChild(cardAnim);

      const ctxA = cAnim.getContext('2d');
      let groundFrame = true;
      let tAnim = 0;
      let trail = [];

      btnFrame.onclick = () => {
        groundFrame = !groundFrame;
        btnFrame.textContent = groundFrame ? 'Sanoq sistemasi: Yer (Parabola)' : "Sanoq sistemasi: Vagon (To'g'ri chiziq)";
        tAnim = 0;
        trail = [];
      };
      btnReplay.onclick = () => { tAnim = 0; trail = []; };

      function stepRelativity() {
        if (!document.body.contains(cAnim)) return;
        const w = cAnim.width, h = cAnim.height, groundY = h - 35;
        ctxA.clearRect(0, 0, w, h);

        // Yer chizig'i
        ctxA.strokeStyle = '#64748b'; ctxA.lineWidth = 2;
        ctxA.beginPath(); ctxA.moveTo(0, groundY); ctxA.lineTo(w, groundY); ctxA.stroke();

        const vx = 140, vy0 = 260, g = 260;
        const T = (2 * vy0) / g;
        tAnim += 0.016;
        if (tAnim > T) { tAnim = 0; trail = []; }

        const cartX = groundFrame ? 80 + vx * tAnim : 280;
        // Aravacha
        ctxA.fillStyle = 'rgba(2,132,199,0.18)'; ctxA.strokeStyle = '#0284c7'; ctxA.lineWidth = 2;
        ctxA.fillRect(cartX - 45, groundY - 40, 90, 32);
        ctxA.strokeRect(cartX - 45, groundY - 40, 90, 32);
        [cartX - 28, cartX + 28].forEach(wx => {
          ctxA.beginPath(); ctxA.arc(wx, groundY - 6, 6, 0, 6.28); ctxA.stroke();
        });

        // Sharcha koordinatasi
        const ballX = cartX;
        const ballY = (groundY - 46) - (vy0 * tAnim - 0.5 * g * tAnim * tAnim);
        trail.push({ x: ballX, y: ballY });

        // Trayektoriya izi
        ctxA.strokeStyle = '#dc2626'; ctxA.lineWidth = 2;
        ctxA.beginPath();
        trail.forEach((p, i) => i === 0 ? ctxA.moveTo(p.x, p.y) : ctxA.lineTo(p.x, p.y));
        ctxA.stroke();

        // Sharcha
        ctxA.fillStyle = '#dc2626';
        ctxA.beginPath(); ctxA.arc(ballX, ballY, 7, 0, 6.28); ctxA.fill();

        requestAnimationFrame(stepRelativity);
      }
      requestAnimationFrame(stepRelativity);
      // 3-VIZUAL: Yo'l s(t) va ko'chish moduli |Δr(t)| dinamik grafigi
      const cardGraph = el('div', { style: 'border:1px solid rgba(148,163,184,0.3);border-radius:12px;padding:16px;margin:16px 0;background:rgba(148,163,184,0.06);' });
      cardGraph.appendChild(el('h3', { style: 'margin-top:0;', text: '3-grafik. Aylana bo‘ylab harakatda yo‘l s(t) va ko‘chish moduli |Δr(t)| farqi' }));

      const cGraph = el('canvas', { width: '660', height: '240', style: 'width:100%;height:auto;border-radius:8px;background:#ffffff;border:1px solid #cbd5e1;display:block;' });
      const phiSpan = el('span', { text: '180° (π rad)' });
      const inpPhi = el('input', { type: 'range', min: '0', max: '360', value: '180', style: 'width:100%;margin-top:6px;' });
      const gInfo = el('div', { style: 'font-size:0.9em;margin-top:8px;font-weight:600;' });

      cardGraph.appendChild(cGraph);
      cardGraph.appendChild(el('div', { style: 'margin-top:10px;display:flex;justify-content:space-between;font-weight:600;' }, [
        el('span', { text: 'Burilish burchagi (φ):' }), phiSpan
      ]));
      cardGraph.appendChild(inpPhi);
      cardGraph.appendChild(gInfo);
      mexVis.appendChild(cardGraph);

      const ctxG = cGraph.getContext('2d');
      function renderPathGraph() {
        const w = cGraph.width, h = cGraph.height, R = 68, cx = 115, cy = h / 2;
        const deg = Number(inpPhi.value);
        const rad = (deg * Math.PI) / 180;
        phiSpan.textContent = `${deg}° (${(deg / 180).toFixed(2)}π rad)`;
        ctxG.clearRect(0, 0, w, h);

        // Chapda: Aylana trayektoriya, yo'l yoyi (ko'k) va ko'chish vatari (qizil)
        ctxG.strokeStyle = '#cbd5e1'; ctxG.lineWidth = 2;
        ctxG.beginPath(); ctxG.arc(cx, cy, R, 0, 6.28); ctxG.stroke();

        ctxG.strokeStyle = '#0284c7'; ctxG.lineWidth = 3.5;
        ctxG.beginPath(); ctxG.arc(cx, cy, R, 0, rad); ctxG.stroke();

        const x0 = cx + R, y0 = cy;
        const x1 = cx + R * Math.cos(rad), y1 = cy + R * Math.sin(rad);
        ctxG.strokeStyle = '#dc2626'; ctxG.lineWidth = 2.5;
        ctxG.beginPath(); ctxG.moveTo(x0, y0); ctxG.lineTo(x1, y1); ctxG.stroke();

        // O'ngda: s(φ) = R·φ (chiziqli) va |Δr(φ)| = 2R·sin(φ/2) grafigi
        const gx = 250, gy = h - 35, gw = 380, gh = 175;
        ctxG.strokeStyle = '#64748b'; ctxG.lineWidth = 1.5;
        ctxG.beginPath(); ctxG.moveTo(gx, 20); ctxG.lineTo(gx, gy); ctxG.lineTo(gx + gw, gy); ctxG.stroke();

        const maxS = 2 * Math.PI;
        // s(φ) chizig'i (ko'k)
        ctxG.strokeStyle = '#0284c7'; ctxG.lineWidth = 2.2;
        ctxG.beginPath();
        for (let a = 0; a <= maxS; a += 0.05) {
          const px = gx + (a / maxS) * gw, py = gy - (a / maxS) * gh;
          a === 0 ? ctxG.moveTo(px, py) : ctxG.lineTo(px, py);
        }
        ctxG.stroke();

        // |Δr(φ)| egri chizig'i (qizil)
        ctxG.strokeStyle = '#dc2626'; ctxG.lineWidth = 2.2;
        ctxG.beginPath();
        for (let a = 0; a <= maxS; a += 0.05) {
          const disp = 2 * Math.sin(a / 2);
          const px = gx + (a / maxS) * gw, py = gy - (disp / maxS) * gh;
          a === 0 ? ctxG.moveTo(px, py) : ctxG.lineTo(px, py);
        }
        ctxG.stroke();

        // Joriy nuqtalar
        const curX = gx + (rad / maxS) * gw;
        const curSY = gy - (rad / maxS) * gh;
        const curDY = gy - ((2 * Math.sin(rad / 2)) / maxS) * gh;
        ctxG.fillStyle = '#0284c7'; ctxG.beginPath(); ctxG.arc(curX, curSY, 4.5, 0, 6.28); ctxG.fill();
        ctxG.fillStyle = '#dc2626'; ctxG.beginPath(); ctxG.arc(curX, curDY, 4.5, 0, 6.28); ctxG.fill();

        const sVal = rad.toFixed(2);
        const dVal = (2 * Math.sin(rad / 2)).toFixed(2);
        gInfo.textContent = `Ko'k: Yo'l s = ${sVal}·R  |  Qizil: Ko'chish moduli |Δr| = ${dVal}·R (har doim s ≥ |Δr|)`;
      }
      inpPhi.oninput = renderPathGraph;
      renderPathGraph();
    } // <-- if (mexVis) yopilishi

    // MODEL 1: 2D Tekislikda erkin trayektoriya konstruktori (XOY)
    const pCnv = root.querySelector("#pathCanvas");
    const pCtx = pCnv.getContext("2d");
    const pStats = root.querySelector("#pathStats");
    let pts = [];
    let drawing = false;
    let animProg = -1;
    const GRID = 30;

    function getPos(e) {
      const rect = pCnv.getBoundingClientRect();
      const touch = e.touches ? e.touches[0] : e;
      return {
        x: (touch.clientX - rect.left) * (pCnv.width / rect.width),
        y: (touch.clientY - rect.top) * (pCnv.height / rect.height)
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
        sy = -(pn.y - p0.y) / GRID;
        s = Math.hypot(sx, sy);
        ang = s > 0.01 ? (Math.atan2(sy, sx) * 180 / Math.PI) : 0;
      }
      pStats.innerHTML = `
        <div class="ac-stat">Yo'l: <b>l = ${l.toFixed(2)} m</b></div>
        <div class="ac-stat">Ko'chish: <b>s = ${s.toFixed(2)} m</b></div>
        <div class="ac-stat">Proyeksiyalar: <b>sₓ = ${sx.toFixed(2)} m, sᵧ = ${sy.toFixed(2)} m</b></div>
        <div class="ac-stat">Burchak (OX): <b>α = ${ang.toFixed(1)}°</b></div>
      `;
    }

    function drawPath() {
      const w = pCnv.width, h = pCnv.height;
      const ox = Math.floor(w / (2 * GRID)) * GRID;
      const oy = Math.floor(h / (2 * GRID)) * GRID;
      pCtx.clearRect(0, 0, w, h);

      pCtx.strokeStyle = "rgba(148,163,184,0.14)";
      pCtx.lineWidth = 1;
      for (let x = 0; x <= w; x += GRID) { pCtx.beginPath(); pCtx.moveTo(x, 0); pCtx.lineTo(x, h); pCtx.stroke(); }
      for (let y = 0; y <= h; y += GRID) { pCtx.beginPath(); pCtx.moveTo(0, y); pCtx.lineTo(w, y); pCtx.stroke(); }

      pCtx.strokeStyle = "rgba(148,163,184,0.55)";
      pCtx.lineWidth = 1.6;
      pCtx.beginPath(); pCtx.moveTo(0, oy); pCtx.lineTo(w, oy); pCtx.stroke();
      pCtx.beginPath(); pCtx.moveTo(ox, 0); pCtx.lineTo(ox, h); pCtx.stroke();
      pCtx.fillStyle = "#94a3b8"; pCtx.font = "12px sans-serif";
      pCtx.fillText("X", w - 14, oy - 6); pCtx.fillText("Y", ox + 6, 14); pCtx.fillText("O", ox - 13, oy + 14);

      if (pts.length === 0) return;

      pCtx.strokeStyle = "#38bdf8";
      pCtx.lineWidth = 3;
      pCtx.beginPath();
      pCtx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) pCtx.lineTo(pts[i].x, pts[i].y);
      pCtx.stroke();

      if (pts.length >= 2) {
        const p0 = pts[0], pn = pts[pts.length - 1];
        pCtx.setLineDash([5, 5]);
        pCtx.strokeStyle = "rgba(245,158,11,0.55)";
        pCtx.lineWidth = 1.5;
        pCtx.beginPath(); pCtx.moveTo(p0.x, p0.y); pCtx.lineTo(pn.x, p0.y); pCtx.lineTo(pn.x, pn.y); pCtx.stroke();
        pCtx.setLineDash([]);

        const dx = pn.x - p0.x, dy = pn.y - p0.y;
        if (Math.hypot(dx, dy) > 3) {
          pCtx.strokeStyle = "#f59e0b"; pCtx.fillStyle = "#f59e0b"; pCtx.lineWidth = 2.6;
          pCtx.beginPath(); pCtx.moveTo(p0.x, p0.y); pCtx.lineTo(pn.x, pn.y); pCtx.stroke();
          const a = Math.atan2(dy, dx);
          pCtx.beginPath(); pCtx.moveTo(pn.x, pn.y);
          pCtx.lineTo(pn.x - 10 * Math.cos(a - 0.35), pn.y - 10 * Math.sin(a - 0.35));
          pCtx.lineTo(pn.x - 10 * Math.cos(a + 0.35), pn.y - 10 * Math.sin(a + 0.35));
          pCtx.fill();
        }
      }

      pCtx.fillStyle = "#10b981";
      pCtx.beginPath(); pCtx.arc(pts[0].x, pts[0].y, 5, 0, Math.PI * 2); pCtx.fill();
      if (pts.length >= 2) {
        const pn = pts[pts.length - 1];
        pCtx.fillStyle = "#ef4444";
        pCtx.beginPath(); pCtx.arc(pn.x, pn.y, 5, 0, Math.PI * 2); pCtx.fill();
      }

      if (animProg >= 0 && animProg < pts.length) {
        const cur = pts[Math.floor(animProg)];
        pCtx.fillStyle = "#ffffff";
        pCtx.beginPath(); pCtx.arc(cur.x, cur.y, 6.5, 0, Math.PI * 2); pCtx.fill();
      }
    }

    function startDraw(e) {
      e.preventDefault(); drawing = true; animProg = -1;
      pts = [getPos(e)]; calcPath(); drawPath();
    }
    function moveDraw(e) {
      if (!drawing) return;
      e.preventDefault();
      const p = getPos(e);
      const last = pts[pts.length - 1];
      if (Math.hypot(p.x - last.x, p.y - last.y) >= 4) {
        pts.push(p); calcPath(); drawPath();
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
      if (pts.length >= 2) { pts.push({ x: pts[0].x, y: pts[0].y }); calcPath(); drawPath(); }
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
    // MODEL 2: Sanoq sistemalari (K va K') simulyatori
    const relCnv = root.querySelector("#relCanvas");
    const rCtx = relCnv.getContext("2d");
    let obs = "earth";
    let v0 = 12, vp = 5;
    let xTrain = 180, xPass = 70, xGround = 0;

    const v1S = root.querySelector("#v1Slider");
    const v2S = root.querySelector("#v2Slider");
    const v1Val = root.querySelector("#v1Val");
    const v2Val = root.querySelector("#v2Val");
    const relInfo = root.querySelector("#relInfo");

    function updateRelInfo() {
      v1Val.textContent = (v0 >= 0 ? "+" : "") + v0 + " m/s";
      v2Val.textContent = (vp >= 0 ? "+" : "") + vp + " m/s";
      const vK = v0 + vp;
      if (obs === "earth") {
        relInfo.innerHTML = `Sanoq sistemasi <b>K (Yer)</b>: v<sub>K</sub> = 0, &nbsp; v<sub>K'</sub> = ${v0} m/s, &nbsp; v = v' + v<sub>0</sub> = <b>${vK} m/s</b>`;
      } else if (obs === "train") {
        relInfo.innerHTML = `Sanoq sistemasi <b>K' (Vagon)</b>: v<sub>K</sub> = ${-v0} m/s, &nbsp; v<sub>K'</sub> = 0, &nbsp; v' = <b>${vp} m/s</b>`;
      } else {
        relInfo.innerHTML = `Sanoq sistemasi <b>Moddiy nuqta</b>: v<sub>K</sub> = ${-vK} m/s, &nbsp; v<sub>K'</sub> = ${-vp} m/s, &nbsp; v<sub>nuqta</sub> = <b>0 m/s</b>`;
      }
    }

    root.querySelectorAll("#relObsBtns .ac-btn").forEach(b => {
      b.addEventListener("click", () => {
        root.querySelectorAll("#relObsBtns .ac-btn").forEach(x => x.classList.remove("active"));
        b.classList.add("active");
        obs = b.getAttribute("data-obs");
        updateRelInfo();
      });
    });

    v1S.addEventListener("input", () => { v0 = Number(v1S.value); updateRelInfo(); });
    v2S.addEventListener("input", () => { vp = Number(v2S.value); updateRelInfo(); });
    updateRelInfo();

    function drawVec(ctx, x, y, dx, color, label) {
      if (Math.abs(dx) < 3) return;
      ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + dx, y); ctx.stroke();
      const s = dx > 0 ? 1 : -1;
      ctx.beginPath(); ctx.moveTo(x + dx, y);
      ctx.lineTo(x + dx - 8 * s, y - 4); ctx.lineTo(x + dx - 8 * s, y + 4); ctx.fill();
      if (label) {
        ctx.font = "bold 11px sans-serif";
        ctx.fillText(label, x + dx / 2 - 10, y - 6);
      }
    }

    function loopRel() {
      if (!document.body.contains(relCnv)) return;
      const w = relCnv.width, h = relCnv.height;
      rCtx.clearRect(0, 0, w, h);

      const vK = v0 + vp;
      const dt = 0.03;
      if (obs === "earth") {
        xTrain = (xTrain + v0 * dt * 14 + w) % w;
        xPass = (xPass + vp * dt * 14 + 190) % 190;
      } else if (obs === "train") {
        xGround = (xGround - v0 * dt * 14 + w) % w;
        xPass = (xPass + vp * dt * 14 + 190) % 190;
      } else {
        xGround = (xGround - vK * dt * 14 + w) % w;
        xTrain = (xTrain - vp * dt * 14 + w) % w;
      }

      rCtx.strokeStyle = "#64748b"; rCtx.lineWidth = 2.5;
      rCtx.beginPath(); rCtx.moveTo(0, 142); rCtx.lineTo(w, 142); rCtx.stroke();
      for (let i = -1; i < 16; i++) {
        const sx = ((xGround + i * 42) % w + w) % w;
        rCtx.fillStyle = "#475569";
        rCtx.fillRect(sx, 142, 18, 5);
      }

      const kx = ((xGround + 40) % w + w) % w;
      rCtx.strokeStyle = "#10b981"; rCtx.lineWidth = 1.5;
      rCtx.beginPath(); rCtx.moveTo(kx, 142); rCtx.lineTo(kx, 105); rCtx.moveTo(kx, 142); rCtx.lineTo(kx + 45, 142); rCtx.stroke();
      rCtx.fillStyle = "#10b981"; rCtx.font = "bold 11px sans-serif";
      rCtx.fillText("O (K)", kx - 12, 162);

      const tx = obs === "train" ? 190 : xTrain;
      rCtx.fillStyle = "rgba(56,189,248,0.14)";
      rCtx.strokeStyle = "#38bdf8"; rCtx.lineWidth = 2.2;
      rCtx.beginPath(); rCtx.roundRect(tx, 58, 220, 72, 8); rCtx.fill(); rCtx.stroke();

      rCtx.fillStyle = "rgba(56,189,248,0.22)";
      for (let j = 0; j < 3; j++) rCtx.fillRect(tx + 22 + j * 64, 70, 46, 26);
      rCtx.fillStyle = "#94a3b8";
      rCtx.beginPath(); rCtx.arc(tx + 40, 135, 7, 0, Math.PI * 2); rCtx.arc(tx + 180, 135, 7, 0, Math.PI * 2); rCtx.fill();
      rCtx.fillStyle = "#38bdf8"; rCtx.fillText("O' (K')", tx + 6, 52);

      const relTrainV = obs === "earth" ? v0 : (obs === "train" ? 0 : -vp);
      drawVec(rCtx, tx + 110, 38, relTrainV * 3.2, "#38bdf8", "v₀");

      const px = tx + 15 + xPass;
      rCtx.fillStyle = "#f59e0b";
      rCtx.beginPath(); rCtx.arc(px, 112, 7, 0, Math.PI * 2); rCtx.fill();
      const relPassV = obs === "earth" ? vK : (obs === "train" ? vp : 0);
      drawVec(rCtx, px, 95, relPassV * 3.2, "#f59e0b", "v");

      requestAnimationFrame(loopRel);
    }
    loopRel();
    // MODEL 3: Daryoni kechib o'tish (2D vektorlarni qo'shish)
    const rivCnv = root.querySelector("#riverCanvas");
    const rivCtx = rivCnv.getContext("2d");
    const rv1S = root.querySelector("#rv1Slider");
    const rv2S = root.querySelector("#rv2Slider");
    const rAngS = root.querySelector("#rAngSlider");
    const rv1Val = root.querySelector("#rv1Val");
    const rv2Val = root.querySelector("#rv2Val");
    const rAngVal = root.querySelector("#rAngVal");
    const riverInfo = root.querySelector("#riverInfo");

    let waveOff = 0;
    let boatX = 180, boatY = 212;
    let boatTrail = [];
    const RIVER_TOP = 36, RIVER_BOT = 214, START_X = 180, RIVER_W_M = 100;

    function resetBoat() {
      boatX = START_X;
      boatY = RIVER_BOT;
      boatTrail = [{ x: boatX, y: boatY }];
    }
    resetBoat();

    root.querySelector("#rivStartBtn").addEventListener("click", resetBoat);
    root.querySelector("#rivPerpBtn").addEventListener("click", () => {
      const v1 = Number(rv1S.value), v2 = Number(rv2S.value);
      if (v1 < v2) {
        const deg = Math.round(Math.acos(-v1 / v2) * 180 / Math.PI);
        rAngS.value = deg;
        resetBoat();
      }
    });

    function drawArrow2D(ctx, x1, y1, x2, y2, color, label) {
      if (Math.hypot(x2 - x1, y2 - y1) < 3) return;
      ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      const a = Math.atan2(y2 - y1, x2 - x1);
      ctx.beginPath(); ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - 9 * Math.cos(a - 0.35), y2 - 9 * Math.sin(a - 0.35));
      ctx.lineTo(x2 - 9 * Math.cos(a + 0.35), y2 - 9 * Math.sin(a + 0.35));
      ctx.fill();
      if (label) {
        ctx.font = "bold 12px sans-serif";
        ctx.fillText(label, x2 + 6, y2 - 4);
      }
    }

    function getRiverData() {
      const v1 = Number(rv1S.value);
      const v2 = Number(rv2S.value);
      const phiDeg = Number(rAngS.value);
      const phi = phiDeg * Math.PI / 180;

      rv1Val.textContent = v1.toFixed(1) + " m/s";
      rv2Val.textContent = v2.toFixed(1) + " m/s";
      rAngVal.textContent = phiDeg + "°";

      const vx = v1 + v2 * Math.cos(phi);
      const vy = v2 * Math.sin(phi);
      const vRes = Math.hypot(vx, vy);
      const theta = Math.atan2(vy, vx) * 180 / Math.PI;
      const tCross = vy > 0.05 ? (RIVER_W_M / vy) : Infinity;
      const drift = isFinite(tCross) ? (vx * tCross) : 0;

      riverInfo.innerHTML = `
        <div class="ac-stat">Natijaviy tezlik: <b>v = ${vRes.toFixed(2)} m/s</b> (θ = ${theta.toFixed(1)}°)</div>
        <div class="ac-stat">Proyeksiyalar: <b>vₓ = ${vx.toFixed(2)}, vᵧ = ${vy.toFixed(2)} m/s</b></div>
        <div class="ac-stat">Kechib o'tish vaqti: <b>t = ${isFinite(tCross) ? tCross.toFixed(1) + " s" : "∞"}</b></div>
        <div class="ac-stat">Oqim bo'ylab surilish: <b>Δx = ${drift.toFixed(1)} m</b></div>
      `;
      return { v1, v2, phi, vx, vy };
    }

    rv1S.addEventListener("input", resetBoat);
    rv2S.addEventListener("input", resetBoat);
    rAngS.addEventListener("input", resetBoat);

    function loopRiver() {
      if (!document.body.contains(rivCnv)) return;
      const { v1, v2, phi, vx, vy } = getRiverData();
      const w = rivCnv.width, h = rivCnv.height;
      rivCtx.clearRect(0, 0, w, h);

      rivCtx.fillStyle = "rgba(16,185,129,0.22)";
      rivCtx.fillRect(0, 0, w, RIVER_TOP);
      rivCtx.fillRect(0, RIVER_BOT, w, h - RIVER_BOT);
      rivCtx.fillStyle = "#94a3b8"; rivCtx.font = "11px sans-serif";
      rivCtx.fillText("Narigi qirg'oq (d = 100 m)", 12, 22);
      rivCtx.fillText("Boshlang'ich qirg'oq", 12, h - 12);

      rivCtx.fillStyle = "rgba(56,189,248,0.07)";
      rivCtx.fillRect(0, RIVER_TOP, w, RIVER_BOT - RIVER_TOP);
      waveOff = (waveOff + v1 * 0.5) % 60;
      rivCtx.strokeStyle = "rgba(56,189,248,0.22)"; rivCtx.lineWidth = 1.3;
      for (let y = RIVER_TOP + 24; y < RIVER_BOT - 12; y += 28) {
        for (let x = -60 + waveOff; x < w; x += 60) {
          rivCtx.beginPath(); rivCtx.moveTo(x, y); rivCtx.lineTo(x + 26, y); rivCtx.stroke();
        }
      }

      rivCtx.setLineDash([4, 4]);
      rivCtx.strokeStyle = "rgba(148,163,184,0.45)";
      rivCtx.beginPath(); rivCtx.moveTo(START_X, RIVER_BOT); rivCtx.lineTo(START_X, RIVER_TOP); rivCtx.stroke();
      rivCtx.setLineDash([]);
      rivCtx.fillStyle = "#94a3b8"; rivCtx.fillText("A", START_X - 14, RIVER_BOT + 14);

      if (boatY > RIVER_TOP && boatX > 10 && boatX < w - 10) {
        boatX += vx * 0.38;
        boatY -= vy * 0.38;
        if (boatY < RIVER_TOP) boatY = RIVER_TOP;
        boatTrail.push({ x: boatX, y: boatY });
      }

      if (boatTrail.length > 1) {
        rivCtx.strokeStyle = "rgba(245,158,11,0.75)"; rivCtx.lineWidth = 2.2;
        rivCtx.beginPath();
        rivCtx.moveTo(boatTrail[0].x, boatTrail[0].y);
        for (let i = 1; i < boatTrail.length; i++) rivCtx.lineTo(boatTrail[i].x, boatTrail[i].y);
        rivCtx.stroke();
      }

      const sc = 11;
      const v1x = boatX + v1 * sc, v1y = boatY;
      const v2x = boatX + v2 * Math.cos(phi) * sc, v2y = boatY - v2 * Math.sin(phi) * sc;
      const vrx = boatX + vx * sc, vry = boatY - vy * sc;

      rivCtx.setLineDash([3, 3]);
      rivCtx.strokeStyle = "rgba(148,163,184,0.4)";
      rivCtx.beginPath();
      rivCtx.moveTo(v1x, v1y); rivCtx.lineTo(vrx, vry);
      rivCtx.moveTo(v2x, v2y); rivCtx.lineTo(vrx, vry);
      rivCtx.stroke();
      rivCtx.setLineDash([]);

      drawArrow2D(rivCtx, boatX, boatY, v1x, v1y, "#38bdf8", "v₁");
      drawArrow2D(rivCtx, boatX, boatY, v2x, v2y, "#10b981", "v₂");
      drawArrow2D(rivCtx, boatX, boatY, vrx, vry, "#f59e0b", "v");

      rivCtx.fillStyle = "#ffffff";
      rivCtx.beginPath(); rivCtx.arc(boatX, boatY, 5.5, 0, Math.PI * 2); rivCtx.fill();

      requestAnimationFrame(loopRiver);
    }
    loopRiver();

    // § 5. Izohli nazorat savollari
    const questions = [
      {
        q: "1. Moddiy nuqtaning harakat tenglamalari x(t) = 2t va y(t) = 4t² ko'rinishida berilgan (SI birliklarida). Nuqtaning trayektoriya tenglamasi qanday?",
        opts: ["y = 2x²", "y = x²", "y = 4x²", "y = 0.5x²"],
        ans: 1,
        exp: "Birinchi tenglamadan t = x / 2 ni topib, ikkinchi tenglamaga qo'yamiz: y = 4 · (x / 2)² = 4 · (x² / 4) = x²."
      },
      {
        q: "2. Moddiy nuqta radiusi R bo'lgan aylana bo'ylab to'liq aylananing uchdan bir qismini (φ = 120°) bosib o'tdi. Bosib o'tilgan yo'lning ko'chish moduliga nisbati (l / s) nimaga teng?",
        opts: ["2π / (3√3)", "π / 3", "2π / 3", "√3 / π"],
        ans: 0,
        exp: "Yo'l l = R · (2π/3) = 2πR/3. Ko'chish s = 2R·sin(60°) = R√3. Nisbat: l / s = (2πR/3) / (R√3) = 2π / (3√3)."
      },
      {
        q: "3. K sanoq sistemasiga nisbatan v₀ = const o'zgarmas tezlik bilan ilgarilanma harakatlanayotgan K' inersial sanoq sistemasida moddiy nuqtaning tezlanishi a' ga teng. K sistemada uning tezlanishi nimaga teng?",
        opts: ["a = a' + v₀", "a = a' - v₀", "a = a'", "a = 0"],
        ans: 2,
        exp: "Galiley almashtirishlariga ko'ra v⃗ = v⃗' + v⃗₀. Vaqt bo'yicha hosila olganda v⃗₀ = const bo'lgani uchun dv⃗₀/dt = 0 va a⃗ = a⃗' (tezlanish invariantdir)."
      },
      {
        q: "4. Oqim tezligi v₁ = 6 m/s bo'lgan daryoda qayiq suvga nisbatan v₂ = 10 m/s tezlik bilan eng qisqa yo'l bo'ylab (qirg'oqqa tik) suzib o'tmoqda. Qayiqning qirg'oqqa nisbatan tezligi nechaga teng?",
        opts: ["16 m/s", "8 m/s", "4 m/s", "√136 m/s"],
        ans: 1,
        exp: "Eng qisqa yo'l uchun natijaviy tezlik v⃗ oqimga perpendikulyar bo'lishi kerak: v = √(v₂² - v₁²) = √(10² - 6²) = √64 = 8 m/s."
      }
    ];

    const qBox = root.querySelector("#quizBox");
    qBox.innerHTML = questions.map((item, qi) => `
      <div class="ac-qcard" data-qcard="${qi}">
        <p style="font-weight:600; margin-bottom:6px;">${item.q}</p>
        ${item.opts.map((o, oi) => `<button class="ac-opt" data-q="${qi}" data-o="${oi}">${o}</button>`).join("")}
        <div class="ac-qexp" id="qexp_${qi}"></div>
      </div>
    `).join("");

    qBox.querySelectorAll(".ac-opt").forEach(btn => {
      btn.addEventListener("click", () => {
        const qi = Number(btn.getAttribute("data-q"));
        const oi = Number(btn.getAttribute("data-o"));
        const siblings = qBox.querySelectorAll(`.ac-opt[data-q="${qi}"]`);
        const expBox = root.querySelector(`#qexp_${qi}`);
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
