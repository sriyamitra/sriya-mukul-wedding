(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = matchMedia("(hover:hover)").matches;
  const weddingOnly = new URLSearchParams(location.search).get("view") === "wedding";
  if (weddingOnly) document.documentElement.classList.add("wedding-only");
  // ?view=ahmedabad: the Ahmedabad-only site, with everything Kolkata hidden
  const ahdOnly = new URLSearchParams(location.search).get("view") === "ahmedabad";
  if (ahdOnly) {
    document.documentElement.classList.add("ahd-only");
    $$("[data-ahd]").forEach(el => el.innerHTML = el.dataset.ahd);
    $("#traditions").dataset.side = "punjabi";
    $("#explore").dataset.city = "ahmedabad";
    $("#cover .label").innerHTML = 'Sriya <em class="amp">&amp;</em> Mukul';

    /* watercolour forget-me-nots */
    const deco = (src, cls) => `<img class="deco ${cls}" src="assets/art/${src}" alt="" aria-hidden="true">`;
    $(".hero-text .names").insertAdjacentHTML("afterend", `<div class="hero-orn rise" aria-hidden="true"></div><p class="hero-date rise">19 &amp; 20 February 2027<span class="city">Ahmedabad</span></p>`);
    $(".invite-card .couple").insertAdjacentHTML("beforeend", deco("forget-me-not-sprig.webp", "card-l") + deco("forget-me-not-sprig.webp", "card-r"));

    /* each section becomes a cream card in a shaped frame on a patterned band, like the invitation cards */
    const SHAPES = { surprise: "scallop", events: "cusp", venues: "shoulder", traditions: "cusp", explore: "scallop", rsvp: "oval" };
    $$("main > section.sec").forEach(sec => {
      let card;
      if (sec.classList.contains("intro")) card = $(".invite-card", sec);
      else { card = document.createElement("div"); card.className = "fcard"; card.append(...sec.childNodes); sec.append(card); }
      sec.classList.add("band");
      card.classList.add("framed");
      card.dataset.shape = SHAPES[sec.id] || "cusp";
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("class", "fsvg"); svg.setAttribute("aria-hidden", "true");
      card.prepend(svg);
      new ResizeObserver(() => drawFrame(card, svg)).observe(card);
    });
  }

  // top (dir -1) or bottom (dir 1) edge of a frame, from (a, base) to (b, base)
  function cap(a, b, base, h, dir, shape, out) {
    const sx = Math.sign(b - a), f = n => n.toFixed(1);
    if (shape === "shoulder") {
      const s = Math.min(h * .3, 24) * sx, sy = dir * Math.abs(s), k = 1.3333 * (h - Math.abs(s)) * dir;
      out.push(`Q ${f(a + s)} ${f(base)} ${f(a + s)} ${f(base + sy)}`,
        `C ${f(a + s)} ${f(base + sy + k)} ${f(b - s)} ${f(base + sy + k)} ${f(b - s)} ${f(base + sy)}`,
        `Q ${f(b - s)} ${f(base)} ${f(b)} ${f(base)}`);
      return;
    }
    if (shape === "oval") { const k = 1.3333 * h * dir; out.push(`C ${f(a)} ${f(base + k)} ${f(b)} ${f(base + k)} ${f(b)} ${f(base)}`); return; }
    const cusp = shape === "cusp", m = (cusp ? .16 : .08) * h * sx;
    const A = a + m, B = b - m, N = cusp ? 8 : 10, bulge = cusp ? .3 : .42;
    const prof = cusp ? u => Math.pow(u, .62) : u => Math.sqrt(1 - (1 - u) ** 2);
    const cx = (a + b) / 2, cy = base - dir * h * 3;
    out.push(`L ${f(A)} ${f(base)}`);
    let px = A, py = base;
    for (let i = 1; i <= N; i++) {
      const t = i / N, u = 1 - Math.abs(1 - 2 * t);
      const qx = A + (B - A) * t, qy = base + dir * h * prof(u);
      const mx = (px + qx) / 2, my = (py + qy) / 2, dx = qx - px, dy = qy - py, L = Math.hypot(dx, dy);
      let nx = dy / L, ny = -dx / L;
      if (nx * (mx - cx) + ny * (my - cy) < 0) { nx = -nx; ny = -ny; }
      out.push(`Q ${f(mx + nx * L * bulge)} ${f(my + ny * L * bulge)} ${f(qx)} ${f(qy)}`);
      px = qx; py = qy;
    }
    out.push(`L ${f(b)} ${f(base)}`);
  }
  function framePath(shape, x0, y0, x1, y1, h, hb) {
    const lob = shape === "cusp" || shape === "scallop" ? .85 : 1, out = [`M ${x0} ${y1 - hb}`, `L ${x0} ${y0 + h}`];
    cap(x0, x1, y0 + h, h * lob, -1, shape, out);
    out.push(`L ${x1} ${y1 - hb}`);
    cap(x1, x0, y1 - hb, hb * lob, 1, shape, out);
    return out.join(" ") + " Z";
  }
  function drawFrame(card, svg) {
    const W = card.offsetWidth, H = card.offsetHeight; if (!W) return;
    const shape = card.dataset.shape;
    const h = Math.round(Math.max(56, Math.min(W * .2, 170))), hb = Math.round(h * .38);
    card.style.setProperty("--cap", h + "px"); card.style.setProperty("--capb", hb + "px");
    const P = d => framePath(shape, d, d, W - d, H - d, h - d * .4, hb - d * .4);
    const peak = shape === "cusp" ? h * .15 : null;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.innerHTML = `<path class="f0" d="${P(0)}"/><path class="f1" d="${P(7)}"/><path class="f2" d="${P(12)}"/><path class="f3" d="${P(21)}"/>` +
      (peak !== null ? `<g class="fin" transform="translate(${W / 2} ${peak.toFixed(1)})"><path d="M0 -1C-7 -7-5 -15 0 -21C5 -15 7 -7 0 -1Z"/><circle cy="-27" r="3.2"/><path d="M-4 -3C-12 -2-18 -7-20 -13M4 -3C12 -2 18 -7 20 -13" fill="none" stroke-width="1.6"/></g>` : "");
  }

  /* Ahmedabad view: every "&" uses the ornate ampersand (capitals stay plain) */
  function initials(root) {
    if (!ahdOnly) return;
    // the title font's ampersand is a scribble, so every "&" uses the ornate one
    const tw2 = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n =>
      n.nodeValue.includes("&") && !n.parentElement.closest(".amp,script,style,textarea,input,.toast,#thanks") ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
    const amps = []; while (tw2.nextNode()) amps.push(tw2.currentNode);
    amps.forEach(n => {
      const frag = document.createDocumentFragment();
      n.nodeValue.split("&").forEach((part, i) => {
        if (i) { const sp = document.createElement("span"); sp.className = "amp"; sp.textContent = "&"; frag.append(sp); }
        frag.append(part);
      });
      n.replaceWith(frag);
    });
  }

  /* toast */
  const toastEl = $("#toast"); let toastT;
  const toast = (msg) => { toastEl.textContent = msg; toastEl.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("show"), 2400); };

  /* hero entrance stagger */
  $$(".rise").forEach((el, i) => el.style.setProperty("--n", i));

  /* petals: a light, slow fall plus bursts on tap */
  const cv = $("#petals"), ctx = cv.getContext("2d");
  let W, H, DPR, petals = [];
  const COLORS = ahdOnly ? ["#8c2f39", "#c9827f", "#8aa56d", "#d9b56a"] : ["#e2792c", "#eea23f", "#c8452c", "#f3c6b8"];
  const resize = () => { DPR = Math.min(devicePixelRatio || 1, 2); W = cv.width = innerWidth * DPR; H = cv.height = innerHeight * DPR; };
  resize(); addEventListener("resize", resize);
  const mk = (x, y, b) => {
    const a = Math.random() * 6.28, sp = b ? 2 + Math.random() * 6 : 0;
    return { x: x ?? Math.random() * W, y: y ?? -20 * DPR, vx: Math.cos(a) * sp * DPR, vy: b ? Math.sin(a) * sp * DPR - 3 * DPR : (0.35 + Math.random() * 0.6) * DPR,
      s: (4 + Math.random() * 5) * DPR, r: Math.random() * 6.28, vr: (Math.random() - .5) * .04, ph: Math.random() * 6.28, c: COLORS[Math.random() * COLORS.length | 0], b, life: 1 };
  };
  function burst(cx, cy, n = 24) { if (reduced) return; for (let i = 0; i < n; i++) petals.push(mk(cx * DPR, cy * DPR, true)); }
  if (!reduced) for (let i = 0; i < (innerWidth < 700 ? 5 : 10); i++) { const p = mk(); p.y = Math.random() * H; petals.push(p); }
  let wind = 0;
  addEventListener("pointermove", e => { wind = (e.clientX / innerWidth - .5) * .9; }, { passive: true });
  function tick(t) {
    ctx.clearRect(0, 0, W, H);
    for (let i = petals.length - 1; i >= 0; i--) {
      const p = petals[i];
      if (p.b) { p.vy += .16 * DPR; p.vx *= .985; p.life -= .01; }
      p.x += p.vx + (p.b ? 0 : (Math.sin(t / 1600 + p.ph) * .5 + wind) * DPR);
      p.y += p.vy; p.r += p.vr;
      if (p.y > H + 30 || p.life <= 0) { if (p.b) petals.splice(i, 1); else Object.assign(p, mk()); continue; }
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.scale(1, .55 + .45 * Math.sin(t / 600 + p.ph));
      ctx.globalAlpha = p.b ? Math.min(1, p.life * 2) : .55; ctx.fillStyle = p.c;
      ctx.beginPath(); ctx.moveTo(0, -p.s); ctx.bezierCurveTo(p.s, -p.s * .6, p.s * .7, p.s * .8, 0, p.s); ctx.bezierCurveTo(-p.s * .7, p.s * .8, -p.s, -p.s * .6, 0, -p.s); ctx.fill();
      ctx.restore();
    }
    if (!document.hidden) requestAnimationFrame(tick); else setTimeout(() => requestAnimationFrame(tick), 500);
  }
  if (!reduced) requestAnimationFrame(tick);

  /* opening: tap the seal, the page parts and the hero animates in */
  const cover = $("#cover");
  $("#seal").addEventListener("click", e => {
    cover.classList.add("open");
    document.body.classList.remove("locked");
    burst(e.clientX || innerWidth / 2, e.clientY || innerHeight / 2, 50);
    setTimeout(() => cover.classList.add("gone"), reduced ? 0 : 1400);
  });

  /* scratch-off hearts */
  $$("[data-scratch]").forEach(box => {
    const c = $("canvas", box), x = c.getContext("2d");
    const paint = () => {
      const r = box.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
      if (!r.width) return;
      c.width = r.width * d; c.height = r.height * d;
      const g = x.createLinearGradient(0, 0, c.width, c.height);
      g.addColorStop(0, "#e9c46a"); g.addColorStop(.35, "#f6e2a8"); g.addColorStop(.6, "#d9a43a"); g.addColorStop(1, "#edc968");
      x.globalCompositeOperation = "source-over"; x.fillStyle = g; x.fillRect(0, 0, c.width, c.height);
      x.fillStyle = "rgba(255,255,255,.35)";
      for (let i = 0; i < 60; i++) x.fillRect(Math.random() * c.width, Math.random() * c.height, 2 * d, 2 * d);
      x.fillStyle = "rgba(120,80,10,.75)"; x.textAlign = "center"; x.font = `500 ${11 * d}px "DM Sans", sans-serif`;
      x.fillText("S C R A T C H", c.width / 2, c.height * .46);
    };
    paint();
    new ResizeObserver(() => { if (!box.dataset.touched) paint(); }).observe(box);
    let down = false, last = null, moves = 0;
    const pos = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) * c.width / r.width, (e.clientY - r.top) * c.height / r.height]; };
    const rub = e => {
      const [px, py] = pos(e);
      x.globalCompositeOperation = "destination-out"; x.lineWidth = c.width * .16; x.lineCap = x.lineJoin = "round";
      x.beginPath(); x.moveTo(...(last || [px, py])); x.lineTo(px + .01, py); x.stroke(); last = [px, py];
      box.dataset.touched = 1;
      if (++moves % 12 === 0) check(e);
    };
    const check = e => {
      const data = x.getImageData(0, 0, c.width, c.height).data; let clear = 0, n = 0;
      for (let i = 3; i < data.length; i += 64) { n++; if (data[i] < 40) clear++; }
      if (clear / n > .42 && !box.classList.contains("done")) box.classList.add("done");
    };
    c.addEventListener("pointerdown", e => { down = true; last = null; c.setPointerCapture(e.pointerId); rub(e); });
    c.addEventListener("pointermove", e => { if (down) rub(e); });
    const up = e => { if (down) { down = false; check(e); } };
    c.addEventListener("pointerup", up); c.addEventListener("pointercancel", up);
  });

  /* the plane flies from Kolkata to Ahmedabad as you scroll */
  const journey = $("#journey");
  const fly = () => {
    const r = journey.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, (innerHeight * .75 - r.top) / (r.height + innerHeight * .25)));
    journey.style.setProperty("--p", p.toFixed(3));
  };
  addEventListener("scroll", fly, { passive: true }); fly();

  /* countdown */
  const target = new Date(ahdOnly ? CONFIG.ahmedabadDate : CONFIG.weddingDate).getTime(), cd = $("#countdown");
  const tickCd = () => {
    const s = Math.max(0, Math.floor((target - Date.now()) / 1000));
    const v = { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
    for (const k in v) $(`[data-u=${k}]`, cd).textContent = k === "d" ? v[k] : String(v[k]).padStart(2, "0");
  };
  tickCd(); setInterval(tickCd, 1000);

  /* scroll: reveal, nav state, lazy maps, brochure unfold */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .1, rootMargin: "0px 0px -40px" });
  $$(".reveal").forEach(el => { const sibs = [...el.parentElement.children].filter(c => c.classList.contains("reveal")); el.style.setProperty("--d", Math.min(sibs.indexOf(el), 4) * .12 + "s"); io.observe(el); });

  const nav = $("#nav");
  addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 20), { passive: true });
  const links = $$("#nav nav a");
  const sio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.hash === "#" + e.target.id)); }), { rootMargin: "-45% 0px -50%" });
  $$("main section[id]").forEach(s => sio.observe(s));

  const mio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.src = e.target.dataset.src; mio.unobserve(e.target); } }), { rootMargin: "300px" });
  $$("iframe[data-src]").forEach(f => mio.observe(f));

  /* pictures tilt toward the pointer, and scatter petals when tapped */
  function wireArt(el) {
    if (canHover && !reduced) {
      const max = +el.dataset.tilt || 6;
      el.addEventListener("pointermove", e => { const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; el.style.transform = `perspective(900px) rotateY(${x * max}deg) rotateX(${-y * max}deg) scale(1.02)`; });
      el.addEventListener("pointerleave", () => el.style.transform = "");
    }
    if (el.hasAttribute("data-petals")) el.addEventListener("click", e => burst(e.clientX, e.clientY, 18));
  }
  $$("[data-icon]").forEach(el => el.innerHTML = ICONS[el.dataset.icon]);
  $$(".art.tilt").forEach(wireArt);

  /* calendar files */
  const EV = {
    aiburobhat: ["Aiburobhat: Sriya & Mukul", "20270210T123000Z", "20270210T163000Z", "Avani Oxford Phase I, Jessore Road, Bangur Avenue, Lake Town, Kolkata 700055"],
    haldi: ["Haldi: Sriya & Mukul", "20270211T043000Z", "20270211T073000Z", "Avani Oxford Phase I, Jessore Road, Bangur Avenue, Lake Town, Kolkata 700055"],
    wedding: ["Sriya & Mukul's Wedding", "20270211T123000Z", "20270211T183000Z", "Hotel Hindustan International, 235/1 A.J.C. Bose Road, Kolkata 700020"],
    sangeet: ["Sangeet & Engagement: Sriya & Mukul", "20270219", "20270220", "Club Babylon, S.P. Ring Road, near Science City, Ahmedabad 380060"],
    haldi2: ["Haldi: Sriya & Mukul", "20270220", "20270221", "Club Babylon, S.P. Ring Road, near Science City, Ahmedabad 380060"],
    wedding2: [ahdOnly ? "Sriya & Mukul's Wedding" : "Sriya & Mukul's Punjabi Wedding", "20270220", "20270221", "Club Babylon, S.P. Ring Road, near Science City, Ahmedabad 380060"],
  };
  $$("[data-ics]").forEach(b => b.addEventListener("click", () => {
    const [title, s, e, loc] = EV[b.dataset.ics]; const allDay = s.length === 8;
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Sriya and Mukul//Wedding//EN", "BEGIN:VEVENT", `UID:${b.dataset.ics}@sriya-mukul-wedding`, "DTSTAMP:20261116T000000Z",
      allDay ? `DTSTART;VALUE=DATE:${s}` : `DTSTART:${s}`, allDay ? `DTEND;VALUE=DATE:${e}` : `DTEND:${e}`, `SUMMARY:${title}`, `LOCATION:${loc.replace(/,/g, "\\,")}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" })); a.download = b.dataset.ics + ".ics"; a.click();
    toast("Calendar invite downloaded");
  }));
  $$("[data-copy]").forEach(b => b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); toast("Address copied"); } catch { toast(b.dataset.copy); }
  }));

  /* toggles */
  function wireToggle(section, attr, render) {
    const tg = $(".toggle", section), btns = $$("button", tg);
    btns.forEach((b, i) => b.addEventListener("click", () => {
      btns.forEach(x => x.setAttribute("aria-selected", x === b));
      tg.classList.toggle("right", i === 1);
      section.dataset[attr] = b.dataset[attr];
      render(b.dataset[attr], true);
    }));
    render(section.dataset[attr], false);
  }

  /* traditions: a four-panel brochure that unfolds */
  const brochure = $("#brochure");
  const ORN = `<div class="orn" aria-hidden="true"><svg viewBox="0 0 16 16"><g fill="currentColor"><ellipse cx="8" cy="3.6" rx="1.9" ry="3.4"/><ellipse cx="8" cy="3.6" rx="1.9" ry="3.4" transform="rotate(72 8 8)"/><ellipse cx="8" cy="3.6" rx="1.9" ry="3.4" transform="rotate(144 8 8)"/><ellipse cx="8" cy="3.6" rx="1.9" ry="3.4" transform="rotate(216 8 8)"/><ellipse cx="8" cy="3.6" rx="1.9" ry="3.4" transform="rotate(288 8 8)"/></g></svg></div>`;
  const ritualHTML = (r, k) => `<div class="ritual"><h4>${r.name}</h4><p class="sub">(${r.sub})</p>
    <button class="pic" style="--k:${k}" aria-label="${r.name}">${r.img ? `<img loading="lazy" src="${r.img}" alt="Illustration of ${r.name}">` : ICONS[r.icon]}</button>
    <p class="desc">${r.text}</p></div>`;
  let seen = false, side = $("#traditions").dataset.side;
  const stacked = matchMedia("(max-width:1000px)");
  // Desktop reads across (1 to 4 on top, 5 to 8 below); on phones each swiped panel holds the next two.
  const renderTraditions = replay => {
    const list = TRADITIONS[side], half = list.length / 2;
    const pairs = stacked.matches
      ? Array.from({ length: half }, (_, i) => [2 * i, 2 * i + 1])
      : Array.from({ length: half }, (_, i) => [i, i + half]);
    brochure.classList.remove("open");
    brochure.innerHTML = pairs.map((pr, i) => `<article class="panel" style="--i:${i}">${ritualHTML(list[pr[0]], pr[0])}${ORN}${ritualHTML(list[pr[1]], pr[1])}</article>`).join("");
    brochure.scrollLeft = 0;
    initials(brochure);
    if (replay || seen) requestAnimationFrame(() => brochure.classList.add("open"));
  };
  wireToggle($("#traditions"), "side", (sd, replay) => { side = sd; renderTraditions(replay); });
  stacked.addEventListener("change", () => renderTraditions(false));
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { seen = true; brochure.classList.add("open"); o.disconnect(); } }), { threshold: .08 }).observe(brochure);
  brochure.addEventListener("click", e => {
    const pic = e.target.closest(".pic"); if (!pic) return;
    pic.classList.remove("pop"); void pic.offsetWidth; pic.classList.add("pop");
  });

  /* places */
  const placesEl = $("#places"), credits = $("#creditList");
  credits.innerHTML = Object.values(PLACES).flat().filter(p => p.photo).map(p =>
    `<li><a href="${p.photo.page}" target="_blank" rel="noopener">${p.name}</a>: photo by ${p.photo.by}, ${p.photo.lic}, via Wikimedia Commons</li>`).join("");
  if (!credits.children.length) credits.closest("details").hidden = true;
  wireToggle($("#explore"), "city", city => {
    placesEl.innerHTML = PLACES[city].map((pl, i) => `<article class="place" style="--i:${i}">
      <div class="art tilt${pl.tall ? " tall" : ""}${pl.blend ? " blend" : ""}" style="--ar:${pl.ar}"><div class="drift" style="animation-delay:${-i * 4}s"><img loading="lazy" src="${pl.img || pl.photo.src}" alt="${pl.name}"></div>${pl.photo ? `<span class="credit">© ${pl.photo.by}</span>` : ""}</div>
      <div><span class="no">0${i + 1}</span><h4>${pl.name}</h4><p>${pl.text}</p>
      <div class="actions"><a class="link" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(pl.map)}">Open in Maps</a></div></div></article>`).join("");
    $$(".art.tilt", placesEl).forEach(wireArt);
    initials(placesEl);
  });

  /* RSVP */
  const form = $("#rsvpForm"), thanks = $("#thanks"), err = $("#formError");
  const counts = { kolkata: 1, ahmedabad: 1 };
  $$(".stepper").forEach(st => {
    const out = $("output", st), key = st.dataset.for;
    st.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return; e.preventDefault();
      counts[key] = Math.max(1, Math.min(12, counts[key] + +b.dataset.step));
      out.textContent = counts[key]; out.classList.remove("bump"); void out.offsetWidth; out.classList.add("bump");
    });
  });
  const f = form.elements;
  f.decline.addEventListener("change", () => { if (f.decline.checked) f.kolkata.checked = f.ahmedabad.checked = false; });
  [f.kolkata, f.ahmedabad].forEach(c => c.addEventListener("change", () => { if (c.checked) f.decline.checked = false; }));

  form.addEventListener("submit", e => {
    e.preventDefault(); err.textContent = "";
    const name = f.name.value.trim();
    if (!name) { err.textContent = "Please tell us your name."; f.name.focus(); return; }
    if (!f.kolkata.checked && !f.ahmedabad.checked && !f.decline.checked) { err.textContent = "Please choose at least one option above."; return; }
    const data = { name, phone: f.phone.value.trim(), kolkata: f.kolkata.checked ? counts.kolkata : 0, ahmedabad: f.ahmedabad.checked ? counts.ahmedabad : 0, note: f.note.value.trim(), at: new Date().toISOString() };
    const coming = data.kolkata || data.ahmedabad;
    const g = n => `${n} ${n === 1 ? "guest" : "guests"}`;
    const lines = ["RSVP for Sriya & Mukul's wedding", `Name: ${name}`];
    if (data.phone) lines.push(`Phone: ${data.phone}`);
    if (coming) {
      if (!ahdOnly) lines.push(`Kolkata (11 Feb): ${data.kolkata ? "Yes, " + g(data.kolkata) : "No"}`);
      lines.push(`Ahmedabad (19 & 20 Feb): ${data.ahmedabad ? "Yes, " + g(data.ahmedabad) : "No"}`);
    } else lines.push("Sadly, we won't be able to make it.");
    if (data.note) lines.push(`Note: ${data.note}`);
    const wa = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;

    try { localStorage.setItem("sm-rsvp", JSON.stringify(data)); } catch {}
    if (CONFIG.sheetEndpoint) fetch(CONFIG.sheetEndpoint, { method: "POST", mode: "no-cors", body: JSON.stringify(data) }).catch(() => {});

    const first = name.split(" ")[0];
    $("#thanksTitle").textContent = coming ? "See you there" : "We will miss you";
    $("#thanksText").textContent = coming
      ? `Thank you, ${first}.\n` + [data.kolkata && `Kolkata · ${g(data.kolkata)}`, data.ahmedabad && `Ahmedabad · ${g(data.ahmedabad)}`].filter(Boolean).join("\n") + "\n\nOne last step: tap below to send your reply on WhatsApp."
      : `Thank you for letting us know, ${first}.\nTap below to send your reply on WhatsApp.`;
    $("#waLink").href = wa;
    form.hidden = true; thanks.hidden = false;
    if (coming) burst(innerWidth / 2, innerHeight / 2, 70);
    thanks.scrollIntoView({ block: "center", behavior: "smooth" });
    window.open(wa, "_blank", "noopener");
  });
  $("#editRsvp").addEventListener("click", () => { thanks.hidden = true; form.hidden = false; });
  initials(document.body);
})();
