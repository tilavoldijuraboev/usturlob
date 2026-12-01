document.addEventListener("DOMContentLoaded", () => {
  const htmlEl = document.documentElement;
  const homeView = document.getElementById("homeView");
  const subView = document.getElementById("subView");
  const searchView = document.getElementById("searchView");
  const sectionsGrid = document.getElementById("sectionsGrid");
  const themeDropdown = document.getElementById("themeDropdown");
  const modeToggleBtn = document.getElementById("modeToggleBtn");

  if (typeof initOwl === "function") initOwl();

  let navStack = [];
  let currentTheme = localStorage.getItem("usturlob_theme") || "blue";
  let currentMode = localStorage.getItem("usturlob_mode") || "dark";

  function applyThemeAndMode() {
    htmlEl.setAttribute("data-theme", currentTheme);
    htmlEl.setAttribute("data-mode", currentMode);
    modeToggleBtn.textContent = currentMode === "dark" ? "☀️" : "🌙";
    localStorage.setItem("usturlob_theme", currentTheme);
    localStorage.setItem("usturlob_mode", currentMode);
    renderThemeMenu();
  }

  function renderThemeMenu() {
    themeDropdown.innerHTML = SITE_DATA.themes.map(t => `
      <button class="theme-option ${t.id === currentTheme ? "active" : ""}" data-id="${t.id}">
        <span class="theme-dot" style="background-color: ${t.color}"></span>
        <span>${t.name}</span>
      </button>
    `).join("");

    themeDropdown.querySelectorAll(".theme-option").forEach(btn => {
      btn.addEventListener("click", () => {
        currentTheme = btn.getAttribute("data-id");
        applyThemeAndMode();
        themeDropdown.classList.add("hidden");
      });
    });
  }

  document.getElementById("themeToggleBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    themeDropdown.classList.toggle("hidden");
  });

  modeToggleBtn.addEventListener("click", () => {
    currentMode = currentMode === "dark" ? "light" : "dark";
    applyThemeAndMode();
  });

  document.addEventListener("click", (e) => {
    if (!themeDropdown.contains(e.target)) {
      themeDropdown.classList.add("hidden");
    }
  });
  function renderHomeSections() {
    sectionsGrid.innerHTML = SITE_DATA.sections.map(sec => `
      <div class="section-card" data-sec-id="${sec.id}">
        <div class="card-icon">${sec.icon}</div>
        <div class="card-info">
          <h3>${sec.title}</h3>
          ${sec.desc ? `<p>${sec.desc}</p>` : ""}
        </div>
      </div>
    `).join("");

    sectionsGrid.querySelectorAll(".section-card").forEach(card => {
      card.addEventListener("click", () => {
        const sec = SITE_DATA.sections.find(s => s.id === card.getAttribute("data-sec-id"));
        if (sec) {
          navStack = [sec];
          renderNode(sec);
        }
      });
    });
  }

   function showHome() {
    navStack = [];
    history.replaceState(null, "", location.pathname);
    subView.classList.add("hidden");
    searchView.classList.add("hidden");
    homeView.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }


  function goBack() {
    navStack.pop();
    if (navStack.length === 0) {
      showHome();
    } else {
      renderNode(navStack[navStack.length - 1]);
    }
  }
  function renderMath(el) {
    const symbols = {
      "\\alpha": "α", "\\beta": "β", "\\gamma": "γ", "\\delta": "δ", "\\Delta": "Δ",
      "\\varepsilon": "ε", "\\epsilon": "ε", "\\theta": "θ", "\\lambda": "λ",
      "\\mu": "μ", "\\nu": "ν", "\\pi": "π", "\\rho": "ρ", "\\sigma": "σ",
      "\\tau": "τ", "\\varphi": "φ", "\\phi": "φ", "\\omega": "ω", "\\Omega": "Ω",
      "\\cdot": "·", "\\times": "×", "\\div": "÷", "\\circ": "°", "\\infty": "∞",
      "\\approx": "≈", "\\equiv": "≡", "\\pm": "±", "\\mp": "∓",
      "\\le": "≤", "\\ge": "≥", "\\neq": "≠", "\\in": "∈",
      "\\Rightarrow": "⇒", "\\Leftrightarrow": "⇔", "\\rightarrow": "→", "\\to": "→",
      "\\sum": "∑", "\\int": "∫", "\\partial": "∂", "\\nabla": "∇",
      "\\sin": "sin", "\\cos": "cos", "\\tan": "tg", "\\cot": "ctg",
      "\\arcsin": "arcsin", "\\arccos": "arccos", "\\arctan": "arctg",
      "\\ln": "ln", "\\lg": "lg", "\\lim": "lim", "\\quad": "&nbsp;&nbsp;", "\\qquad": "&nbsp;&nbsp;&nbsp;&nbsp;"
    };

    function readGroup(str, idx) {
      while (idx < str.length && str[idx] === " ") idx++;
      if (idx >= str.length) return ["", idx];
      if (str[idx] === "{") {
        let depth = 1, i = idx + 1;
        while (i < str.length && depth > 0) {
          if (str[i] === "{") depth++;
          else if (str[i] === "}") depth--;
          i++;
        }
        return [str.slice(idx + 1, i - 1), i];
      }
      if (str[idx] === "\\") {
        const m = str.slice(idx).match(/^\\[a-zA-Z]+/);
        if (m) return [m[0], idx + m[0].length];
      }
      return [str[idx], idx + 1];
    }

    function parseTex(tex) {
      let out = "", i = 0;
      while (i < tex.length) {
        if (tex.startsWith("\\frac", i)) {
          const [num, i1] = readGroup(tex, i + 5);
          const [den, i2] = readGroup(tex, i1);
          out += `<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 3px;font-size:0.9em;line-height:1.15;"><span style="border-bottom:1px solid currentColor;padding:0 4px;">${parseTex(num)}</span><span style="padding:0 4px;">${parseTex(den)}</span></span>`;
          i = i2;
        } else if (tex.startsWith("\\sqrt", i)) {
          const [body, i1] = readGroup(tex, i + 5);
          out += `<span style="display:inline-flex;align-items:center;vertical-align:baseline;"><span style="font-size:1.15em;margin-right:1px;">√</span><span style="border-top:1px solid currentColor;padding:1px 3px 0 2px;">${parseTex(body)}</span></span>`;
          i = i1;
        } else if (tex.startsWith("\\vec", i)) {
          const [body, i1] = readGroup(tex, i + 4);
          out += `<span style="display:inline-block;position:relative;padding-top:0.2em;"><span style="position:absolute;top:-0.45em;left:0;right:0;text-align:center;font-size:0.75em;line-height:1;">→</span>${parseTex(body)}</span>`;
          i = i1;
        } else if (tex.startsWith("\\text", i)) {
          const [body, i1] = readGroup(tex, i + 5);
          out += `<span style="font-family:inherit;font-style:normal;font-size:0.95em;">${body}</span>`;
          i = i1;
        } else if (tex[i] === "^") {
          const [sup, i1] = readGroup(tex, i + 1);
          out += `<sup>${parseTex(sup)}</sup>`;
          i = i1;
        } else if (tex[i] === "_") {
          const [sub, i1] = readGroup(tex, i + 1);
          out += `<sub>${parseTex(sub)}</sub>`;
          i = i1;
        } else if (tex[i] === "{") {
          const [grp, i1] = readGroup(tex, i);
          out += parseTex(grp);
          i = i1;
        } else if (tex[i] === "\\") {
          if (tex[i + 1] === "," || tex[i + 1] === " ") { out += " "; i += 2; continue; }
          if (tex[i + 1] === "{" || tex[i + 1] === "}") { out += tex[i + 1]; i += 2; continue; }
                  if (tex.startsWith("\\left", i)) { out += tex[i + 5] || ""; i += 6; continue; }
          if (tex.startsWith("\\right", i)) { out += tex[i + 6] || ""; i += 7; continue; }

          const m = tex.slice(i).match(/^\\[a-zA-Z]+/);
          if (m && symbols[m[0]] !== undefined) {
            out += symbols[m[0]];
            i += m[0].length;
          } else {
            out += tex[i];
            i++;
          }
        } else {
          out += tex[i];
          i++;
        }
      }
      return out;
    }

    function formatTex(tex) {
      return `<span style="font-family:'Cambria Math','Times New Roman',serif;font-size:1.08em;">${parseTex(tex)}</span>`;
    }

    el.innerHTML = el.innerHTML
      .replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => `<div style="text-align:center;margin:10px 0;overflow-x:auto;">${formatTex(tex)}</div>`)
      .replace(/\$([^$\n]+?)\$/g, (_, tex) => formatTex(tex));
  }
  function loadTopicScript(filePath) {
    return new Promise((resolve, reject) => {
      if (window.LOADED_TOPICS && window.LOADED_TOPICS[filePath]) {
        resolve(window.LOADED_TOPICS[filePath]);
        return;
      }
      const script = document.createElement("script");
      script.src = filePath;
      script.onload = () => {
        if (window.CURRENT_TOPIC) {
          window.LOADED_TOPICS = window.LOADED_TOPICS || {};
          window.LOADED_TOPICS[filePath] = window.CURRENT_TOPIC;
          const topicData = window.CURRENT_TOPIC;
          window.CURRENT_TOPIC = null;
          resolve(topicData);
        } else {
          reject(new Error("Mavzu ma'lumoti topilmadi"));
        }
      };
      script.onerror = () => reject(new Error("Fayl yuklanmadi: " + filePath));
      document.body.appendChild(script);
    });
  }

  async function renderNode(node) {
    homeView.classList.add("hidden");
    searchView.classList.add("hidden");
    subView.classList.remove("hidden");

    const breadcrumbEl = document.getElementById("breadcrumb");
    if (breadcrumbEl) {
      breadcrumbEl.textContent = navStack.map(n => n.title).join(" / ");
    }

    document.getElementById("subTitle").textContent = `${node.icon || ""} ${node.title}`;
    const subContent = document.getElementById("subContent");

    let activeNode = node;
    if (node.file) {
      subContent.innerHTML = `<div class="empty-box"><h3>Yuklanmoqda...</h3></div>`;
      try {
        const loaded = await loadTopicScript(node.file);
        activeNode = { ...node, ...loaded };
      } catch (err) {
        subContent.innerHTML = `<div class="empty-box"><h3>${node.title} — tez orada tayyor bo'ladi</h3></div>`;
        return;
      }
    }

    if (activeNode.content) {
      let navFooterHtml = "";
      const parentNode = navStack.length >= 2 ? navStack[navStack.length - 2] : null;
      let prevTopic = null;
      let nextTopic = null;

      if (parentNode && Array.isArray(parentNode.items)) {
        const currentIdx = parentNode.items.findIndex(i => i.id === node.id);
        if (currentIdx > 0) prevTopic = parentNode.items[currentIdx - 1];
        if (currentIdx !== -1 && currentIdx < parentNode.items.length - 1) {
          nextTopic = parentNode.items[currentIdx + 1];
        }
      }

      if (prevTopic || nextTopic) {
        navFooterHtml = `
          <div style="display:flex; justify-content:space-between; gap:10px; margin-top:24px; padding-top:16px; border-top:1px solid var(--border); flex-wrap:wrap;">
            ${prevTopic ? `<button class="back-btn" id="prevTopicBtn">← ${prevTopic.title}</button>` : `<span></span>`}
            ${nextTopic ? `<button class="back-btn" id="nextTopicBtn">${nextTopic.title} →</button>` : `<span></span>`}
          </div>
        `;
      }

      subContent.innerHTML = `
        <div class="detail-card">
          <div class="detail-card-header">
            <span class="detail-card-title">${activeNode.headerTitle || activeNode.title}</span>
            <button class="detail-close-btn" id="detailCloseBtn" title="Yopish">✕</button>
          </div>
          <div class="detail-card-body">
            ${activeNode.content}
            ${navFooterHtml}
          </div>
        </div>
      `;

      document.getElementById("detailCloseBtn").addEventListener("click", goBack);
      renderMath(subContent);

      if (prevTopic) {
        document.getElementById("prevTopicBtn").addEventListener("click", () => {
          navStack[navStack.length - 1] = prevTopic;
          renderNode(prevTopic);
        });
      }

      if (nextTopic) {
        document.getElementById("nextTopicBtn").addEventListener("click", () => {
          navStack[navStack.length - 1] = nextTopic;
          renderNode(nextTopic);
        });
      }
      const tblSearch = subContent.querySelector(".table-search");
      const tblRows = subContent.querySelectorAll("tbody tr");
      if (tblSearch && tblRows.length > 0) {
        tblSearch.addEventListener("input", (e) => {
          const q = e.target.value.trim().toLowerCase();
          tblRows.forEach(tr => {
            tr.style.display = tr.textContent.toLowerCase().includes(q) ? "" : "none";
          });
        });
      }

      subContent.querySelectorAll(".copy-val").forEach(el => {
        el.addEventListener("click", () => {
          const val = el.getAttribute("data-copy") || el.textContent.trim();
          navigator.clipboard?.writeText(val);
          const orig = el.innerHTML;
          el.textContent = "✓";
          setTimeout(() => (el.innerHTML = orig), 700);
        });
      });

      if (typeof activeNode.onRender === "function") {
        activeNode.onRender(subContent);
      }
    } else if (!activeNode.items || activeNode.items.length === 0) {
      subContent.innerHTML = `<div class="empty-box"><h3>${activeNode.title} — tez orada ma'lumotlar qo'shiladi</h3></div>`;
    } else if (activeNode.viewType === "list") {
      subContent.innerHTML = `<div class="list-stack">` + activeNode.items.map((item, idx) => `
        <div class="list-row" data-idx="${idx}">
          <div class="list-row-left">
            <span>${item.icon || "📄"}</span>
            <span>${item.title}</span>
          </div>
          <span class="list-row-arrow">→</span>
        </div>
      `).join("") + `</div>`;

      subContent.querySelectorAll(".list-row").forEach(row => {
        row.addEventListener("click", () => {
          const nextNode = activeNode.items[Number(row.getAttribute("data-idx"))];
          if (nextNode) {
            navStack.push(nextNode);
            renderNode(nextNode);
          }
        });
      });
    } else {
      subContent.innerHTML = `<div class="sections-grid">` + activeNode.items.map((item, idx) => `
        <div class="section-card" data-idx="${idx}">
          <div class="card-icon">${item.icon || "📘"}</div>
          <div class="card-info">
            <h3>${item.title}</h3>
            ${item.desc ? `<p>${item.desc}</p>` : ""}
          </div>
        </div>
      `).join("") + `</div>`;

      subContent.querySelectorAll(".section-card").forEach(card => {
        card.addEventListener("click", () => {
          const nextNode = activeNode.items[Number(card.getAttribute("data-idx"))];
          if (nextNode) {
            navStack.push(nextNode);
            renderNode(nextNode);
          }
        });
      });
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.getElementById("homeBtn").addEventListener("click", showHome);
  document.getElementById("subHomeBtn").addEventListener("click", showHome);
  document.getElementById("searchBackBtn").addEventListener("click", showHome);
  document.getElementById("backBtn").addEventListener("click", goBack);

  const searchBar = document.getElementById("searchBar");
  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");

  document.getElementById("searchToggleBtn").addEventListener("click", () => {
    searchBar.classList.toggle("hidden");
    if (!searchBar.classList.contains("hidden")) {
      searchInput.focus();
    }
  });

  document.getElementById("searchCloseBtn").addEventListener("click", () => {
    searchBar.classList.add("hidden");
    searchInput.value = "";
    showHome();
  });

  function collectMatches(nodes, query, path, results) {
    nodes.forEach(item => {
      const currentPath = [...path, item];
      if (item.title.toLowerCase().includes(query)) {
        results.push({ item, path: currentPath });
      }
      if (item.items && item.items.length > 0) {
        collectMatches(item.items, query, currentPath, results);
      }
    });
  }

  searchInput.addEventListener("input", (e) => {
    const query = e.target.value.trim().toLowerCase();
    if (!query) {
      showHome();
      return;
    }

    homeView.classList.add("hidden");
    subView.classList.add("hidden");
    searchView.classList.remove("hidden");

    const matches = [];
    collectMatches(SITE_DATA.sections, query, [], matches);

    if (matches.length === 0) {
      searchResults.innerHTML = `<div class="empty-box" style="grid-column: 1 / -1;">Topilmadi</div>`;
    } else {
      searchResults.innerHTML = matches.map((m, i) => `
        <div class="section-card" data-match-idx="${i}">
          <div class="card-icon">${m.item.icon || "📘"}</div>
          <div class="card-info">
            <h3>${m.item.title}</h3>
          </div>
        </div>
      `).join("");

      searchResults.querySelectorAll(".section-card").forEach(card => {
        card.addEventListener("click", () => {
          const chosen = matches[Number(card.getAttribute("data-match-idx"))];
          navStack = [...chosen.path];
          renderNode(chosen.item);
        });
      });
    }
  });

  applyThemeAndMode();
  renderHomeSections();
});
