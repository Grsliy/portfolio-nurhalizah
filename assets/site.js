/*
  Perilaku halaman: mengisi teks dari content/en.js atau content/ko.js, menggambar
  papan PCB di bagian atas, dan menyalakan jalur bus di kiri saat halaman di-scroll.
  Untuk mengubah isi situs, edit berkas di folder content/, bukan berkas ini.
*/
(() => {
  "use strict";
  const S = window.SITE;
  const doc = document.documentElement;
  const root = doc.dataset.root || "";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const filled = v => typeof v === "string" && v.trim() !== "";
  const list = v => Array.isArray(v) ? v : [];
  // Path relatif di content ditulis dari folder utama; halaman /ko/ perlu awalan "../".
  const href = u => /^([a-z][a-z0-9+.-]*:|#|\/)/i.test(u) ? u : root + u;
  const newTab = u => /^https?:/i.test(u) || /\.pdf($|[?#])/i.test(u);
  const link = (u, inner, cls) => {
    const h = href(u);
    return `<a class="${cls}" href="${esc(h)}"${newTab(h) ? ' target="_blank" rel="noopener"' : ""}>${inner}</a>`;
  };
  const range = (p, n) => n > 1 ? `${p}1–${p}${n}` : `${p}1`;
  const f1 = v => v.toFixed(1);
  doc.classList.add("js");
  if (!S) return;

  const ui = Object.assign({ skip: "Skip to content", menu: "Menu", factHead: ["REF", "ITEM", "VALUE"], skillHead: ["NO.", "CATEGORY", "PARTS", "QTY"], openFull: "Open full size", email: "Email", cvShort: "CV" }, S.ui);
  const hasCv = S.cv && filled(S.cv.url);

  /* ---------- isi halaman ---------- */
  const SECTIONS = {
    about: { des: () => "U2", ok: () => S.about },
    experience: { des: () => range("Q", list(S.experience && S.experience.items).length), ok: () => list(S.experience && S.experience.items).length },
    projects: { des: () => range("J", list(S.projects && S.projects.items).length), ok: () => list(S.projects && S.projects.items).length },
    training: { des: () => range("M", list(S.training && S.training.items).length), ok: () => list(S.training && S.training.items).length },
    skills: { des: () => "BOM", ok: () => list(S.skills && S.skills.items).length },
    contact: { des: () => "P1", ok: () => S.contact }
  };

  function renderHeads() {
    Object.entries(SECTIONS).forEach(([id, sec]) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (!sec.ok()) { el.hidden = true; return; }
      $(".des", el).textContent = sec.des();
      $("h2", el).textContent = S[id].title || "";
    });
  }

  function renderNav() {
    const items = Object.entries(S.nav || {}).filter(([id]) => SECTIONS[id] && SECTIONS[id].ok());
    $("#nav").innerHTML = items.map(([id, label]) => `<a href="#${id}" data-sec="${id}">${esc(label)}</a>`).join("");
    $("#menuNav").innerHTML = items.map(([id, label]) => `<a href="#${id}"><span>${esc(SECTIONS[id].des())}</span>${esc(label)}</a>`).join("");
  }

  function renderHero() {
    $("#name").innerHTML = list(S.name).map(l => `<span class="ln">${esc(l)}</span>`).join("");
    $("#role").textContent = S.role || "";
    $("#focus").innerHTML = list(S.focus).map(f => `<span class="fi">${esc(f)}</span>`).join('<span class="dot" aria-hidden="true">·</span> ');
    $("#tagline").textContent = S.tagline || "";
    let cta = `<a class="sw primary" href="#projects"><i aria-hidden="true"></i><span>${esc(S.seeProjects)}</span></a>`;
    if (hasCv) cta += link(S.cv.url, `<i aria-hidden="true"></i><span>${esc(S.cv.label)}</span>`, "sw");
    $("#cta").innerHTML = cta;
  }

  function factTable(rows, head, ref) {
    return `<table class="bom"><thead><tr>${head.map(h => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>` +
      rows.map((f, i) => `<tr><td>${ref}.${i + 1}</td><td>${esc(f.k)}</td><td>${esc(f.v)}</td></tr>`).join("") + "</tbody></table>";
  }

  function renderAbout() {
    const a = S.about;
    if (!a) return;
    const photo = filled(a.photo)
      ? `<figure class="photo"><img src="${esc(href(a.photo))}" alt="${esc(a.photoAlt)}" width="720" height="900" loading="lazy" decoding="async"></figure>`
      : "";
    $("#aboutBody").classList.toggle("no-photo", !photo);
    $("#aboutBody").innerHTML = photo + `<div>
        <div class="lead">${list(a.text).map(p => `<p>${esc(p)}</p>`).join("")}</div>
        ${list(a.facts).length ? factTable(a.facts, ui.factHead, "U2") : ""}
      </div>`;
  }

  function renderExperience() {
    $("#xps").innerHTML = list(S.experience && S.experience.items).map((x, i) => `
      <li class="xp rv">
        <span class="tap" aria-hidden="true"></span>
        <div class="xp-side"><span class="des" aria-hidden="true">Q${i + 1}</span><span>${esc(x.period)}</span></div>
        <div class="xp-main">
          <h3>${esc(x.role)}</h3>
          <p class="xp-org">${esc(x.org)}</p>
          ${filled(x.desc) ? `<p class="xp-desc">${esc(x.desc)}</p>` : ""}
        </div>
      </li>`).join("");
  }

  // Modul pertama yang featured tampil selebar halaman. Sisanya dua kolom;
  // jika jumlahnya ganjil, modul terakhir dibuat lebar supaya tidak ada kolom kosong.
  function modules(items, prefix) {
    const normal = items.filter(p => !p.featured);
    const wide = normal.length % 2 === 1 ? normal[normal.length - 1] : null;
    const pins = Array.from({ length: 8 }, (_, k) => `<i style="--n:${k}"></i>`).join("");
    return items.map((p, i) => {
      const cls = p.featured ? "feature" : p === wide ? "wide" : "";
      const img = filled(p.image)
        ? `<div class="img"><img src="${esc(href(p.image))}" alt="${esc(p.alt)}" loading="lazy" decoding="async"></div>` : "";
      const fig = p.figure && filled(p.figure.image)
        ? `<figure class="fig"><div class="paper"><img src="${esc(href(p.figure.image))}" alt="${esc(p.figure.alt)}" loading="lazy" decoding="async"></div>
            <figcaption><span>${esc(p.figure.caption)}</span>${link(p.figure.image, esc(ui.openFull), "full")}</figcaption></figure>` : "";
      return `<article class="mod court rv ${cls}">
        <div class="hpins" aria-hidden="true">${pins}</div>
        <span class="des" aria-hidden="true">${prefix}${i + 1}</span>
        ${img}
        <div class="txt">
          <h3>${esc(p.title)}</h3>
          <div class="meta"><span>${esc(p.org)}</span><span>${esc(p.period)}</span></div>
          ${filled(p.desc) ? `<p>${esc(p.desc)}</p>` : ""}
          ${list(p.points).length ? `<ul class="points">${p.points.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
          ${filled(p.note) ? `<p class="note">${esc(p.note)}</p>` : ""}
          ${list(p.tags).length ? `<ul class="tags">${p.tags.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        </div>
        ${fig}
        ${filled(p.year) ? `<span class="val" aria-hidden="true">${esc(p.year)}</span>` : ""}
      </article>`;
    }).join("");
  }

  function renderSkills() {
    const h = ui.skillHead;
    $("#skillsTable").innerHTML = `<thead><tr>${h.map((t, i) => `<th scope="col"${i === 3 ? ' class="qty"' : ""}>${esc(t)}</th>`).join("")}</tr></thead><tbody>` +
      list(S.skills && S.skills.items).map((s, i) => `<tr><td>${String(i + 1).padStart(2, "0")}</td><td>${esc(s.category)}</td><td>${list(s.items).map(esc).join(", ")}</td><td class="qty">${list(s.items).length}</td></tr>`).join("") +
      "</tbody>";
  }

  function renderContact() {
    const c = S.contact;
    if (!c) return;
    const pins = [];
    if (filled(c.email)) pins.push({ label: ui.email, url: "mailto:" + c.email.trim() });
    list(c.links).forEach(l => filled(l.url) && pins.push(l));
    if (hasCv) pins.push({ label: ui.cvShort, url: S.cv.url });
    $("#conn").innerHTML = `
      <p class="contact-head">${esc(c.heading)}</p>
      ${filled(c.text) ? `<p class="contact-text">${esc(c.text)}</p>` : ""}
      ${filled(c.email) ? `<a class="mail" href="mailto:${esc(c.email.trim())}">${esc(c.email.trim())}</a>` : ""}
      ${pins.length ? `<div class="header-pins">${pins.map(l => link(l.url, `<span class="sq" aria-hidden="true"></span><span class="lb">${esc(l.label)}</span>`, "hp")).join("")}</div>` : ""}`;
  }

  function render() {
    $(".skip").textContent = ui.skip;
    $("#menuBtn .sr").textContent = ui.menu;
    renderHeads();
    renderNav();
    renderHero();
    renderAbout();
    renderExperience();
    $("#mods").innerHTML = modules(list(S.projects && S.projects.items), "J");
    $("#trainings").innerHTML = modules(list(S.training && S.training.items), "M");
    renderSkills();
    renderContact();
    $("#foot").innerHTML = list(S.footer).map(t => `<span>${esc(t)}</span>`).join("");
  }

  /* ---------- muncul saat di-scroll ---------- */
  function observeReveal() {
    const els = $$(".rv:not(.in)");
    if (RM || !("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: .08, rootMargin: "0px 0px -6% 0px" });
    els.forEach(e => io.observe(e));
  }

  /* ---------- menu HP ---------- */
  const bar = $("#bar"), menuBtn = $("#menuBtn"), menu = $("#menu");
  function setMenu(open) {
    menuBtn.setAttribute("aria-expanded", String(open));
    menu.hidden = !open;
    bar.classList.toggle("solid", open || scrollY > 24);
  }
  menuBtn.addEventListener("click", () => setMenu(menu.hidden));
  menu.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
  addEventListener("keydown", e => { if (e.key === "Escape" && !menu.hidden) { setMenu(false); menuBtn.focus(); } });
  const wideMq = matchMedia("(min-width: 960px)");
  const onWide = e => { if (e.matches) setMenu(false); };
  if (wideMq.addEventListener) wideMq.addEventListener("change", onWide); else wideMq.addListener(onWide);

  /* ---------- papan PCB di hero ---------- */
  const hero = $(".hero"), wrap = $("#chipwrap"), board = $("#board");
  let boardReady = false, lastSize = "";

  function rng(seed) {
    return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }

  // dua pad SMD dengan kotak silkscreen dan label komponen (R1, C1)
  function footprint(x, y, label, w = 26) {
    return `<rect class="pad" x="${f1(x)}" y="${f1(y - 6)}" width="9" height="12" rx="1.5"/>
      <rect class="pad" x="${f1(x + w - 9)}" y="${f1(y - 6)}" width="9" height="12" rx="1.5"/>
      <rect class="silk" x="${f1(x - 4)}" y="${f1(y - 10)}" width="${w + 8}" height="20" rx="2"/>
      <text class="silk-t" x="${f1(x - 4)}" y="${f1(y - 16)}">${label}</text>`;
  }

  // Label navigasi di ujung jalur (hanya layar lebar). L = kiri, R = kanan, angka = nomor pin.
  function pinLabels() {
    const order = ["about", "experience", "projects", "training", "contact"].filter(k => S.nav && S.nav[k] && SECTIONS[k].ok());
    const slots = ["L1", "L3", "L5", "R1", "R3"], m = {};
    order.forEach((k, i) => { if (slots[i]) m[slots[i]] = { href: "#" + k, text: S.nav[k] }; });
    if (hasCv) m.R5 = { href: href(S.cv.url), text: ui.cvShort };
    return m;
  }

  function buildBoard(force) {
    const W = hero.clientWidth, H = hero.clientHeight;
    const size = W + "x" + H;
    if (!force && size === lastSize) return;
    lastSize = size;
    const vertical = getComputedStyle($("#pinsT")).display !== "none";
    // Kotak chip diambil dari pembungkusnya, yang tidak ikut animasi masuk chip.
    const hr = hero.getBoundingClientRect(), wr = wrap.getBoundingClientRect();
    const cL = wr.left - hr.left, cT = wr.top - hr.top, cw = wr.width, ch = wr.height;
    const cR = cL + cw, cB = cT + ch, cx = cL + cw / 2, cy = cT + ch / 2;
    const n = vertical ? (W < 600 ? 6 : 8) : 7;
    (vertical ? ["T", "B"] : ["L", "R"]).forEach(id => {
      const el = $("#pins" + id);
      if (el.children.length !== n) el.innerHTML = "<i></i>".repeat(n);
    });
    const rnd = rng(11);
    let copper = "", pulses = "", pads = "", labels = "", deco = "";
    const addTrace = (key, d, i) => {
      const dur = 2.6 + rnd() * 3;
      copper += `<path class="trace" data-k="${key}" d="${d}" pathLength="100" style="--i:${i}"/>`;
      pulses += `<path class="pulse${rnd() < .45 ? " rev" : ""}" data-k="${key}" d="${d}" pathLength="100" style="--d:${dur.toFixed(2)}s;--delay:-${(rnd() * dur).toFixed(2)}s"/>`;
    };

    if (!vertical) {
      const labelAt = pinLabels();
      let lowest = 0;
      [["L", -1], ["R", 1]].forEach(([id, dir]) => {
        const box = $("#pins" + id), pins = [...box.children], mid = (n - 1) / 2;
        const ys = pins.map(p => cT + box.offsetTop + p.offsetTop + p.offsetHeight / 2);
        const pitch = (ys[n - 1] - ys[0]) / (n - 1);
        const x0 = dir < 0 ? cL + box.offsetLeft : cL + box.offsetLeft + box.offsetWidth;
        pins.forEach((p, i) => {
          // Fan-out tanpa persilangan: pin terluar berbelok paling dekat chip,
          // pin tengah paling jauh, semua belokan diagonal 45 derajat.
          const y = ys[i], c = i - mid, rank = mid - Math.abs(c);
          const x1 = x0 + dir * (20 + rank * 18);
          const yf = Math.min(H - 30, Math.max(30, cy + c * pitch * 2.2));
          lowest = Math.max(lowest, yf);
          const x2 = x1 + dir * Math.abs(yf - y);
          const via = rnd() < .3;
          const xe = via ? x2 + dir * (50 + rnd() * 140) : (dir < 0 ? -20 : W + 20);
          const key = id + i;
          addTrace(key, `M${f1(x0)} ${f1(y)} H${f1(x1)} L${f1(x2)} ${f1(yf)} H${f1(xe)}`, Math.abs(c));
          pads += `<rect class="pad" x="${f1(dir < 0 ? x0 - 4 : x0 - 12)}" y="${f1(y - 6)}" width="16" height="12" rx="2"/>`;
          if (via) pads += `<circle class="via" cx="${f1(xe)}" cy="${f1(yf)}" r="6"/>`;
          const lab = labelAt[key];
          if (lab) {
            // label diletakkan di atas ruas horizontal terakhir, yang selalu bebas dari jalur lain
            const wEst = lab.text.length * 9 + 14;
            const room = dir < 0 ? x2 - 8 - wEst : W - (x2 + 8 + wEst);
            if (room > 8) {
              const pos = dir < 0 ? `right:${f1(W - (x2 - 8))}px` : `left:${f1(x2 + 8)}px`;
              const ext = newTab(lab.href) ? ' target="_blank" rel="noopener"' : "";
              labels += `<a class="pinlabel" data-k="${key}" href="${esc(lab.href)}"${ext} tabindex="-1" aria-hidden="true" style="top:${f1(yf - 28)}px;${pos}">${esc(lab.text)}</a>`;
            }
          }
        });
      });
      [[30, 96], [W - 30, 96], [30, H - 30], [W - 30, H - 30]].forEach(([x, y]) => deco += `<circle class="hole" cx="${x}" cy="${y}" r="11"/>`);
      // fiducial di antara jalur terbawah dan baris lubang bawah, supaya tidak menimpa jalur
      const fy = (lowest + H - 30) / 2;
      [[72, fy], [W - 72, fy]].forEach(([x, y]) => deco += `<circle class="fid-ring" cx="${x}" cy="${f1(y)}" r="9"/><circle class="fid" cx="${x}" cy="${f1(y)}" r="3.5"/>`);
      for (let x = 70; x < W - 60; x += 28) deco += `<circle class="stitch" cx="${x}" cy="${H - 14}" r="3.2"/>`;
      deco += footprint(cL - 58, cB + 26, "R1") + footprint(cR + 22, cB + 26, "C1");
      deco += `<rect class="pad" x="${f1(cR + 8)}" y="${f1(cT - 30)}" width="8" height="10" rx="1.5"/>
        <rect class="pad" x="${f1(cR + 26)}" y="${f1(cT - 30)}" width="8" height="10" rx="1.5"/>
        <rect class="led" x="${f1(cR + 14)}" y="${f1(cT - 31)}" width="14" height="12" rx="2"/>
        <text class="silk-t" x="${f1(cR + 8)}" y="${f1(cT - 40)}">D1 PWR</text>`;
      deco += `<text class="silk-t" x="56" y="${H - 38}">NST-PORTFOLIO  REV B</text>
        <text class="silk-t" x="${W - 56}" y="${H - 38}" text-anchor="end">U1 · 2026</text>`;
    } else {
      // Layar sempit: pin di sisi atas dan bawah chip. Jalur bawah berakhir di via
      // tepat di atas blok tagline, jalur atas keluar melalui tepi atas.
      const underTop = $(".under").getBoundingClientRect().top - hr.top;
      const barH = $("#bar").offsetHeight;
      [["T", -1], ["B", 1]].forEach(([id, dir]) => {
        const box = $("#pins" + id), pins = [...box.children], mid = (n - 1) / 2;
        const xs = pins.map(p => cL + box.offsetLeft + p.offsetLeft + p.offsetWidth / 2);
        const pitch = (xs[n - 1] - xs[0]) / (n - 1);
        const y0 = dir < 0 ? cT + box.offsetTop : cT + box.offsetTop + box.offsetHeight;
        let span = Math.min(pitch * 1.6, (W - 40) / (n - 1)), base = 16, step = 14;
        const room = dir < 0 ? y0 - barH - 6 : underTop - 22 - y0;
        const need = base + mid * step + mid * (span - pitch) + 24;
        if (need > room) {
          const k = Math.max(.2, room / need);
          base *= k; step *= k; span = pitch + (span - pitch) * k;
        }
        pins.forEach((p, i) => {
          const x = xs[i], c = i - mid, rank = mid - Math.abs(c);
          const y1 = y0 + dir * (base + rank * step);
          const xf = cx + c * span;
          const yd = y1 + dir * Math.abs(xf - x);
          let via, ye;
          if (dir < 0) { via = rnd() < .35; ye = via ? yd - (28 + rnd() * 50) : -20; }
          else { via = true; ye = Math.max(yd + 6, Math.min(underTop - 22, yd + 26 + rnd() * 70)); }
          const key = id + i;
          addTrace(key, `M${f1(x)} ${f1(y0)} V${f1(y1)} L${f1(xf)} ${f1(yd)} V${f1(ye)}`, Math.abs(c));
          pads += `<rect class="pad" x="${f1(x - 6)}" y="${f1(dir < 0 ? y0 - 4 : y0 - 12)}" width="12" height="16" rx="2"/>`;
          if (via) pads += `<circle class="via" cx="${f1(xf)}" cy="${f1(ye)}" r="6"/>`;
        });
      });
      if (cL >= 40) [[cL / 2, cy], [W - cL / 2, cy]].forEach(([x, y]) => deco += `<circle class="fid-ring" cx="${f1(x)}" cy="${f1(y)}" r="9"/><circle class="fid" cx="${f1(x)}" cy="${f1(y)}" r="3.5"/>`);
    }

    board.setAttribute("viewBox", `0 0 ${W} ${H}`);
    board.classList.toggle("nointro", boardReady);
    boardReady = true;
    board.innerHTML = `<defs>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <filter id="ledglow" x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <g>${deco}</g><g>${copper}</g><g>${pads}</g><g class="pulses">${pulses}</g>`;
    $("#pinLabels").innerHTML = labels;
    $$(".pinlabel").forEach(a => {
      const set = on => $$(`#board [data-k="${a.dataset.k}"]`).forEach(el => el.classList.toggle("hot", on));
      a.addEventListener("mouseenter", () => set(true));
      a.addEventListener("mouseleave", () => set(false));
    });
  }

  hero.addEventListener("pointermove", e => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty("--mx", (e.clientX - r.left) + "px");
    hero.style.setProperty("--my", (e.clientY - r.top) + "px");
  });
  // pulsa berhenti saat hero tidak terlihat
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => board.classList.toggle("paused", !e.isIntersecting)).observe(hero);
  }

  /* ---------- bus di kiri section ---------- */
  const secs = $("#secs");
  let busNodes = [], busLive = null, busLen = 0, busMap = [];
  // posisi dari offset* supaya tidak terpengaruh transform animasi .rv
  function offsetIn(el, anc) {
    let x = 0, y = 0, e = el;
    while (e && e !== anc) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; }
    return { x, y };
  }
  function layoutBus() {
    const h = secs.offsetHeight;
    const nodes = $$(".tp, .tap", secs).filter(el => el.offsetParent).map(el => {
      const o = offsetIn(el, secs);
      return { el, x: o.x + el.offsetWidth / 2, y: o.y + el.offsetHeight / 2 };
    }).sort((a, b) => a.y - b.y);
    const first = nodes.find(nd => nd.el.classList.contains("tp"));
    if (!first) return;
    const x = first.x;
    let d = `M${f1(x)} 0`;
    nodes.forEach((nd, i) => {
      d += ` V${f1(nd.y)}`;
      const next = nodes[i + 1] ? nodes[i + 1].y : h - 40;
      const gap = next - nd.y;
      if (gap > 160) {
        const a = nd.y + gap * .3, b = next - gap * .3;
        d += ` V${f1(a)} L${f1(x + 14)} ${f1(a + 14)} V${f1(b - 14)} L${f1(x)} ${f1(b)}`;
      }
    });
    d += ` V${f1(Math.max(h - 40, nodes[nodes.length - 1].y))}`;
    const svg = $("#bus");
    svg.setAttribute("viewBox", `0 0 ${Math.round(svg.getBoundingClientRect().width) || 100} ${h}`);
    svg.style.height = h + "px";
    svg.innerHTML = `<defs><filter id="busglow" x="-200%" y="-5%" width="500%" height="110%"><feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
      <path class="bus-base" d="${d}"/><path class="bus-live" id="busLive" d="${d}"/>`;
    busLive = $("#busLive");
    busLen = busLive.getTotalLength();
    busLive.style.strokeDasharray = busLen;
    // tabel posisi y terhadap panjang jalur, karena belokan membuat keduanya tidak sebanding
    busMap = [];
    for (let i = 0; i <= 240; i++) { const l = busLen * i / 240; busMap.push([busLive.getPointAtLength(l).y, l]); }
    busNodes = nodes;
    updateBus();
  }
  function lenAt(y) {
    if (y <= 0) return 0;
    for (let i = 1; i < busMap.length; i++) {
      if (busMap[i][0] >= y) {
        const [y0, l0] = busMap[i - 1], [y1, l1] = busMap[i];
        return l0 + (l1 - l0) * (y1 > y0 ? (y - y0) / (y1 - y0) : 1);
      }
    }
    return busLen;
  }

  const navSecs = () => $$("#nav a").map(a => [a, document.getElementById(a.dataset.sec)]);
  function updateBus() {
    bar.classList.toggle("solid", !menu.hidden || scrollY > 24);
    navSecs().forEach(([a, sec]) => {
      const r = sec.getBoundingClientRect();
      a.classList.toggle("on", r.top < innerHeight * .4 && r.bottom > innerHeight * .4);
    });
    if (!busLive) return;
    const top = secs.getBoundingClientRect().top, h = secs.offsetHeight;
    const atEnd = innerHeight + scrollY >= doc.scrollHeight - 4;
    const yLive = RM || atEnd ? h : Math.max(0, innerHeight * .62 - top);
    busLive.style.strokeDashoffset = busLen - lenAt(yLive);
    busNodes.forEach(nd => nd.el.classList.toggle("lit", nd.y < yLive));
  }

  let ticking = false;
  addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { updateBus(); ticking = false; });
  }, { passive: true });

  let rt;
  addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { buildBoard(); layoutBus(); }, 150); });
  if ("ResizeObserver" in window) new ResizeObserver(() => layoutBus()).observe(secs);

  render();
  observeReveal();
  updateBus();
  // Papan digambar setelah font termuat (ukuran chip bergantung font), paling lama 1,2 detik.
  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  Promise.race([fontsReady, new Promise(r => setTimeout(r, 1200))]).then(() => { buildBoard(true); layoutBus(); });
})();
