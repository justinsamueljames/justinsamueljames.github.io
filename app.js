const $ = id => document.getElementById(id);
const all = (q, el = document) => [...el.querySelectorAll(q)];
const calm = matchMedia("(prefers-reduced-motion: reduce)"), wide = matchMedia("(min-width: 901px)");
const make = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
/* Phones get lighter copies of the clips, named with -s */
const file = name => `assets/${name}${wide.matches ? "" : "-s"}.mp4`;
all("video[data-src]").forEach(v => {
  const tall = v.dataset.tall && matchMedia("(orientation:portrait)").matches && v.dataset.tall;
  if (tall) { v.poster = `assets/${tall}.jpg`; v.classList.add("tall"); }
  v.src = tall ? `assets/${tall}.mp4` : file(v.dataset.src);
});
const still = f => f.pic ? `assets/${f.pic}.jpg` : f.clip ? `assets/${f.clip}.jpg` : f.tall ? `https://i.ytimg.com/vi/${f.id}/oardefault.jpg` : `https://i.ytimg.com/vi/${f.id}/${f.res === "hq" ? "hqdefault" : "maxresdefault"}.jpg`;

/* Menu */
const burger = $("burger"), sheet = $("sheet"), nav = $("nav");
function menu(open) { sheet.classList.toggle("open", open); sheet.inert = !open; burger.setAttribute("aria-expanded", open); burger.setAttribute("aria-label", open ? "Close menu" : "Open menu"); document.body.classList.toggle("locked", open); }
burger.onclick = () => menu(!sheet.classList.contains("open"));
sheet.onclick = e => { if (e.target.closest("a")) menu(false); };
addEventListener("keydown", e => { if (e.key === "Escape" && sheet.classList.contains("open")) { menu(false); burger.focus(); } });
const links = all(".nav-links a");
const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle("on", a.hash === "#" + e.target.id)); }), { rootMargin: "-45% 0px -50%" });
all("main > section, #about").forEach(s => spy.observe(s));

/* Cancel the blank space built into each first letter, so headings line up exactly with the text below */
const pen = make("canvas").getContext("2d");
const optical = () => all(".roles a, .big, .huge, .reel-text h2, .slab-text b, .statement p, h3, .item b, .sheet a").forEach(n => { const c = getComputedStyle(n); pen.font = `${c.fontWeight} 200px Antonio`; n.style.setProperty("--in", -pen.measureText(n.textContent.trim()[0].toUpperCase()).actualBoundingBoxLeft / 200); });

/* Opening: the name is measured so it always fills the width */
const hero = $("hero"), nameEl = $("name");
function fit() {
  nameEl.style.setProperty("--fit", "100px"); hero.style.setProperty("--fit", "100px");
  const box = t => { pen.font = "300 100px Antonio"; return pen.measureText(t); }, parts = all("b", nameEl).map(s => s.getBoundingClientRect().width), room = innerWidth - 2 * parseFloat(getComputedStyle(document.querySelector(".hero-foot")).paddingLeft);
  const w = wide.matches ? parts[0] + parts[1] + box(" ").width : Math.max(...parts);
  // Blank space either side of the outer letters, so the visible edges meet the page margins
  const s = box("S"), before = -box(wide.matches ? "J" : "S").actualBoundingBoxLeft, after = s.width - s.actualBoundingBoxRight;
  nameEl.style.setProperty("--shift", (after - before) / 200 + "em");
  const size = Math.min(room / (w - before - after) * 100, wide.matches ? innerHeight * .34 : innerHeight * .15) + "px";
  nameEl.style.setProperty("--fit", size); hero.style.setProperty("--fit", size);
}
fit(); document.fonts?.ready.then(() => { fit(); optical(); }); addEventListener("resize", fit);
hero.addEventListener("pointermove", e => {
  if (e.pointerType !== "mouse" || !moving) return;
  hero.style.setProperty("--x", e.clientX / innerWidth * 100 + "%"); hero.style.setProperty("--y", e.clientY / innerHeight * 100 + "%");
  hero.style.setProperty("--px", (.5 - e.clientX / innerWidth) * 16 + "px");
});
all(".roles a").forEach(a => { const on = () => { hero.dataset.role = a.dataset.role; loops(); }; a.addEventListener("pointerenter", e => e.pointerType === "mouse" && on()); a.addEventListener("focus", on); });

/* Every section has its own light, which follows the cursor and shifts between two colours. On phones it follows the scroll */
const tones = all("#film, #fifa-section, #music, #book, #companies"), light = { x: innerWidth * .7, y: innerHeight * .35, tx: innerWidth * .7, ty: innerHeight * .35, on: 0 };
function shine() {
  light.x += (light.tx - light.x) * .09; light.y += (light.ty - light.y) * .09;
  tones.map(t => [t, t.getBoundingClientRect()]).forEach(([t, r]) => { if (r.bottom < 0 || r.top > innerHeight) return; t.style.setProperty("--gx", light.x - r.left + "px"); t.style.setProperty("--gy", light.y - r.top + "px"); t.style.setProperty("--mix", clamp(light.x / innerWidth).toFixed(3)); });
  light.on = Math.abs(light.tx - light.x) + Math.abs(light.ty - light.y) > .5 ? requestAnimationFrame(shine) : 0;
}
const wake = () => { if (!light.on) light.on = requestAnimationFrame(shine); };
addEventListener("pointermove", e => { if (e.pointerType !== "mouse" || !moving) return; light.tx = e.clientX; light.ty = e.clientY; wake(); }, { passive: true });
addEventListener("scroll", () => { if (matchMedia("(hover: none)").matches && moving) { light.tx = innerWidth * (.5 + .45 * Math.sin(scrollY / 480)); light.ty = innerHeight * (.45 + .25 * Math.cos(scrollY / 620)); } wake(); }, { passive: true });
wake();

/* Silent film loops play only while visible */
let moving = true; const seen = new Set();
const loops = () => all("video[data-loop]").forEach(v => { const hidden = v.dataset.for && (v.dataset.for !== hero.dataset.role || !wide.matches); if (moving && seen.has(v) && !hidden && !cinema.open) v.play().catch(() => {}); else v.pause(); });
const eye = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)); loops(); }, { rootMargin: "120px" });
function setMotion(on, keep) { moving = on; $("motion").textContent = on ? "Pause motion" : "Play motion"; if (keep) try { localStorage.setItem("motion", on ? "on" : "off"); } catch {} loops(); }
$("motion").onclick = () => setMotion(!moving, true);

/* Headings ease in once */
const reveal = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); reveal.unobserve(e.target); } }), { rootMargin: "0px 0px -8%" });
all("[data-in]").forEach(n => reveal.observe(n));

/* Selected films */
const byId = id => FILMS.find(f => f.id === id);
const movie = name => { const m = make("video"); m.src = file(name); m.poster = `assets/${name}.jpg`; m.muted = m.loop = m.playsInline = true; m.preload = "none"; m.dataset.loop = ""; return m; };
const PICKS = ["POh0GsAT87A", "u1MAUhL6oMg", "CXql436FNtM", "YaT-5ZzW-0U", "imy1kKQ8e_A", "aHYQtN-nU3c"].map(byId);
PICKS.forEach((f, i) => {
  const s = make("div", "slab"), b = make("button"), t = make("span", "slab-text"), left = make("span"), m = movie(f.clip);
  const disc = make("span", "disc"); disc.append(make("i", "ic play"));
  left.append(make("b", "", f.title.replace(" (Kaadhangal Thaandi)", "")), make("span", "", f.client === f.type ? f.credit : `${f.client}. ${f.credit}`)); t.append(left, disc);
  b.append(m, t); b.setAttribute("aria-label", `Watch ${f.title}`); b.onclick = () => openCinema(PICKS, i);
  s.style.setProperty("--i", i); s.append(b); $("stack").append(s);
});
all("[data-film]").forEach(b => b.onclick = () => openCinema(FILMS, FILMS.findIndex(f => f.id === b.dataset.film)));

/* Every film, as a list with a preview that follows the mouse */
let type = "All", open = false; const peek = $("peek"), peekImg = peek.firstElementChild, peekClip = peek.lastElementChild;
["All", ...new Set([...FILMS, ...FIFA].map(f => f.type))].forEach(t => { const b = make("button", "", t === "All" ? t : t.replace(/y$/, "ie") + "s"); b.dataset.t = t; b.onclick = () => { type = t; open = false; renderIndex(); }; $("filters").append(b); });
function renderIndex() {
  all("#filters button").forEach(b => b.setAttribute("aria-pressed", b.dataset.t === type));
  const list = type === "All" ? FILMS : [...FILMS, ...FIFA].filter(f => f.type === type), shown = open || list.length <= 10 ? list : list.slice(0, 8);
  $("index").replaceChildren(...shown.map(f => {
    const b = make("button", "item"), i = make("img"); i.src = still(f); i.alt = ""; i.loading = "lazy";
    const th = make("i", f.clip || f.pic ? "thumb wide" : f.res === "hq" ? "thumb barred" : "thumb"); th.append(i); b.append(th, make("b", "", f.title), make("span", "", f.client), make("span", "", f.type));
    b.addEventListener("pointerenter", e => { if (e.pointerType === "mouse" && wide.matches) { peekImg.src = still(f); peekImg.hidden = !!f.clip; peekClip.hidden = !f.clip; peekClip.pause(); if (f.clip) { peekClip.poster = still(f); peekClip.src = `assets/${f.clip}-s.mp4`; if (moving) peekClip.play().catch(() => {}); } peek.classList.add("on"); } });
    b.onclick = () => openCinema(list, list.indexOf(f)); return b;
  }));
  optical();
  const m = $("moreFilms"); m.style.display = list.length <= 10 ? "none" : ""; m.textContent = open ? "Show fewer" : "Show more films"; m.setAttribute("aria-expanded", open);
}
$("moreFilms").onclick = () => { open = !open; renderIndex(); if (open) all(".item")[8].focus({ preventScroll: true }); else $("filters").scrollIntoView({ block: "center" }); };
renderIndex();
let px = 0, py = 0, tx = 0, ty = 0, pr = 0;
function glide() { px += (tx - px) * .16; py += (ty - py) * .16; peek.style.transform = `translate3d(${px}px,${py}px,0)`; pr = Math.abs(tx - px) + Math.abs(ty - py) > .3 ? requestAnimationFrame(glide) : 0; }
$("index").addEventListener("pointermove", e => { tx = Math.min(e.clientX + 30, innerWidth - peek.offsetWidth - 20); ty = clamp(e.clientY - peek.offsetHeight / 2, 80, innerHeight - peek.offsetHeight - 20); if (!peek.classList.contains("on") || calm.matches) { px = tx; py = ty; } if (!pr) pr = requestAnimationFrame(glide); });
$("index").addEventListener("pointerleave", () => { peek.classList.remove("on"); peekClip.pause(); });

/* FIFA: one screen moves through all ten films; pointing at a title brings up its picture */
let shot = 0, held = false, screenSeen = false;
const rows = FIFA.map((f, i) => {
  const li = make("li"), b = make("button", "", f.title), m = f.clip ? movie(f.clip) : make("img");
  if (!f.clip) { m.src = still(f); m.alt = ""; m.loading = "lazy"; }
  $("shots").append(m); li.append(b); $("fifa").append(li);
  b.onclick = () => openCinema(FIFA, i); b.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { held = true; show(i); } }); b.addEventListener("focus", () => { if (b.matches(":focus-visible")) { held = true; show(i); } }); b.addEventListener("blur", () => held = false);
  return [b, m];
});
function show(i) { shot = i; rows.forEach(([b, m], n) => { b.classList.toggle("on", n === i); m.classList.toggle("on", n === i); }); $("screen").setAttribute("aria-label", `Watch ${FIFA[i].title}`); }
$("screen").onclick = () => openCinema(FIFA, shot);
document.querySelector(".fifa").addEventListener("pointerleave", () => held = false);
new IntersectionObserver(es => screenSeen = es[0].isIntersecting, { threshold: .3 }).observe($("screen"));
setInterval(() => { if (moving && !held && screenSeen && !cinema.open && !document.hidden) show((shot + 1) % FIFA.length); }, 3800);
show(0);

/* Scroll: the reel opens up, slabs settle back, the book turns, the nav steps aside */
const reel = $("reel"), slabs = all(".slab"), cover = $("cover"); let lastY = scrollY, due = false;
function onScroll() {
  due = false; const vh = innerHeight, y = scrollY;
  nav.classList.toggle("away", y > lastY && y > 300 && !sheet.classList.contains("open")); if (Math.abs(y - lastY) > 4) lastY = y;
  const r = reel.getBoundingClientRect(), k = calm.matches ? 1 : clamp((vh * .15 - r.top) / ((r.height - vh) * .72)), e = 1 - (1 - k) ** 2;
  $("reelFrame").style.setProperty("--k", e); $("reelText").style.setProperty("--o", clamp((k - .7) / .3)); $("reelText").style.visibility = k > .7 ? "visible" : "hidden";
  if (!calm.matches) {
    slabs.forEach((s, i) => { const n = slabs[i + 1]; if (!n) return; const p = clamp(1 - (n.getBoundingClientRect().top - 30) / vh); s.firstChild.style.setProperty("--s", 1 - p * .06); });
    const c = cover.getBoundingClientRect(); cover.style.setProperty("--turn", clamp((vh - c.top) / (vh + c.height)) * 26);
  }
}
addEventListener("scroll", () => { if (!due) { due = true; requestAnimationFrame(onScroll); } }, { passive: true }); addEventListener("resize", onScroll);

/* Cinema view */
const cinema = $("cinema"); let list = [], at = 0;
function showFilm() {
  const f = list[at], fr = make("iframe");
  fr.src = `https://www.youtube-nocookie.com/embed/${f.id}?autoplay=1&rel=0&playsinline=1`; fr.title = f.title; fr.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; fr.allowFullscreen = true; fr.referrerPolicy = "strict-origin-when-cross-origin";
  $("cinFrame").classList.toggle("tall", !!f.tall); $("cinFrame").classList.toggle("square-film", !!f.square); $("cinFrame").replaceChildren(fr);
  $("cinTitle").textContent = f.title; $("cinClient").textContent = f.client; $("cinText").textContent = f.text || ""; $("cinCredit").textContent = f.credit;
  $("cinLinks").replaceChildren(...(f.links || []).map(([n, u], i) => { const a = make("a", i ? "btn line" : "btn light", n); a.href = u; a.target = "_blank"; a.rel = "noopener"; a.append(make("i", "ic out")); return a; }));
}
function openCinema(l, i) { list = l; at = i; player?.pauseVideo?.(); peek.classList.remove("on"); showFilm(); cinema.showModal(); document.body.classList.add("locked"); loops(); }
const step = d => { at = (at + d + list.length) % list.length; showFilm(); };
$("cinPrev").onclick = () => step(-1); $("cinNext").onclick = () => step(1); $("cinClose").onclick = () => cinema.close();
cinema.addEventListener("close", () => { $("cinFrame").replaceChildren(); document.body.classList.remove("locked"); loops(); });
cinema.addEventListener("keydown", e => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); });

/* Music */
const FEW = 4; let player = null, ready = false, queue = [], pos = 0, api = null;
MUSIC.forEach((g, i) => { const b = make("button", "", g.name); b.id = "tab" + i; b.setAttribute("role", "tab"); b.setAttribute("aria-controls", "tracks"); b.onclick = () => renderTracks(i); $("tabs").append(b); });
$("tabs").addEventListener("keydown", e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; const bs = [...$("tabs").children], n = (bs.indexOf(document.activeElement) + d + bs.length) % bs.length; renderTracks(n); bs[n].focus(); });
function renderTracks(g, full = false) {
  [...$("tabs").children].forEach((b, i) => { b.setAttribute("aria-selected", i === g); b.tabIndex = i === g ? 0 : -1; }); $("tracks").setAttribute("aria-labelledby", "tab" + g);
  const box = make("div", "tracks"), T = MUSIC[g].tracks;
  T.slice(0, full ? undefined : FEW).forEach((t, i) => { const b = make("button", "track"), s = make("span", "frame"), m = make("img"); b.dataset.id = t[0]; m.src = `https://i.ytimg.com/vi/${t[0]}/hqdefault.jpg`; m.alt = ""; m.loading = "lazy"; s.append(m); b.append(s, make("b", "", t[1]), make("span", "", t[2])); b.onclick = () => play(T, i); box.append(b); });
  $("tracks").replaceChildren(make("p", "note", MUSIC[g].note), box);
  if (T.length > FEW) { const m = make("button", "btn line more-tracks", full ? "Show fewer" : `View all ${T.length} songs`); m.setAttribute("aria-expanded", full); m.onclick = () => { renderTracks(g, !full); if (full) $("tabs").scrollIntoView({ block: "center" }); else all(".track")[FEW].focus({ preventScroll: true }); }; $("tracks").append(m); }
  mark();
}
const mark = () => all(".track").forEach(b => { const on = !$("dock").hidden && queue[pos]?.[0] === b.dataset.id; b.classList.toggle("on", on); on ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current"); });
const loadApi = () => api ??= new Promise((ok, no) => { window.onYouTubeIframeAPIReady = ok; const s = make("script"); s.src = "https://www.youtube.com/iframe_api"; s.onerror = () => { api = null; no(); }; document.head.append(s); });
async function play(l, i) {
  queue = l; pos = i; $("dock").hidden = false; $("dockTitle").textContent = l[i][1]; $("dockArtist").textContent = l[i][2]; mark();
  try { await loadApi(); } catch { $("dockArtist").textContent = "Couldn't reach YouTube. Try again."; return; }
  if (player) { if (ready) player.loadVideoById(queue[pos][0]); return; }
  player = new YT.Player("dockPlayer", { host: "https://www.youtube-nocookie.com", videoId: queue[pos][0], playerVars: { autoplay: 1, playsinline: 1, rel: 0 }, events: { onReady: e => { ready = true; if (queue[pos][0] !== l[i][0]) e.target.loadVideoById(queue[pos][0]); e.target.playVideo(); }, onStateChange: e => { if (e.data === 0 && queue.length > 1) next(); }, onError: () => queue.length > 1 && next() } });
}
const next = () => play(queue, (pos + 1) % queue.length);
$("dockNext").onclick = next; $("dockClose").onclick = () => { player?.stopVideo?.(); $("dock").hidden = true; mark(); };
$("latestPlay").onclick = () => play([["u1MAUhL6oMg", "Tere Liye", "Reshma Raghavendra, Asit Tripathy"], ...MUSIC[0].tracks], 0);
renderTracks(0);

/* Book and contact */
const flip = () => { const on = cover.getAttribute("aria-pressed") !== "true"; cover.setAttribute("aria-pressed", on); $("flip").textContent = on ? "See the front cover" : "Read the back cover"; };
cover.onclick = flip; $("flip").onclick = flip;
if (Date.now() >= Date.parse("2027-01-22T00:00:00+05:30")) { $("buy").textContent = "Buy on Amazon"; $("release").textContent = "Paperback and Kindle."; }
$("copy").onclick = async () => { try { await navigator.clipboard.writeText("77justinjames@gmail.com"); $("copy").textContent = "Copied"; } catch { $("copy").textContent = "Copy didn't work"; } setTimeout(() => $("copy").textContent = "Copy email", 2000); };

all("video[data-loop]").forEach(v => eye.observe(v));
let saved = null; try { saved = localStorage.getItem("motion"); } catch {}
setMotion(saved ? saved === "on" : !calm.matches); onScroll();
