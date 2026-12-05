const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = v => String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const waLink = msg => `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(msg)}`;
const params = new URLSearchParams(location.search);
const longDate = v => v ? new Date(v + "T00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) : "Not decided";

/* ---------- Header and footer (shared by all pages) ---------- */
const current = location.pathname.split("/").pop() || "index.html";
const links = [["index.html", "Home"], ["templates.html", "Demos"], ["features.html", "Features"], ["pricing.html", "Pricing"], ["how-it-works.html", "How it works"], ["faq.html", "FAQ"], ["contact.html", "Contact"]];
$("#site-header").innerHTML = `<div class="wrap bar">
  <a class="brand" href="index.html">DigiInvite</a>
  <button class="menu" aria-expanded="false" aria-controls="nav">Menu</button>
  <nav id="nav">${links.map(([h, t]) => `<a href="${h}"${h === current ? ' aria-current="page"' : ""}>${t}</a>`).join("")}<a class="btn gold nav-cta" href="order.html">Order now</a></nav>
</div>`;
$(".menu").addEventListener("click", e => {
  const open = $("#nav").classList.toggle("open");
  e.target.setAttribute("aria-expanded", open);
  e.target.textContent = open ? "Close" : "Menu";
});
$("#site-footer").innerHTML = `<div class="wrap foot">
  <div><span class="brand">DigiInvite</span><p>Wedding invitation websites in 20 styles.</p></div>
  <div><h4>Pages</h4>${[...links, ["about.html", "About"], ["order.html", "Order"]].map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}</div>
  <div><h4>Call or message</h4>${BUSINESS.phones.map(p => `<a href="tel:${p.number}">${p.person}: ${p.label}</a>`).join("")}</div>
  <div><h4>Online</h4><a href="mailto:${BUSINESS.email}">${BUSINESS.email}</a><a href="https://instagram.com/${BUSINESS.instagram}" target="_blank" rel="noopener">Instagram: ${BUSINESS.instagram}</a></div>
</div><p class="copy">© ${new Date().getFullYear()} DigiInvite. Superhero and pop designs are our own artwork and are not connected to any film or comic brand.</p>`;
$$("[data-wa]").forEach(a => { a.href = waLink(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });

/* ---------- Phone previews ---------- */
const phone = d => { const c = copyFor(d); return `<div class="phone"><div class="cover theme-${d.id}"><p>${c.kicker}</p><p class="script">${d.a}<small>&amp;</small>${d.b}</p><span class="seal">${c.open}</span></div></div>`; };
const byId = id => DEMOS.find(d => d.id === id);
const fonts = [];
$$("[data-cover]").forEach(el => { const d = byId(el.dataset.cover); fonts.push(...d.gf); el.innerHTML = phone(d); });

/* ---------- Style tiles on the home page ---------- */
$$("[data-cats]").forEach(el => el.innerHTML = CATS.map(([c, text, id]) => { fonts.push(...byId(id).gf); return `<a class="cat theme-${id}" href="templates.html?cat=${encodeURIComponent(c)}"><h3>${c}</h3><p>${text}</p><span>${DEMOS.filter(d => d.cat === c).length} designs</span></a>`; }).join(""));

/* ---------- Demo gallery with search and style filters ---------- */
const gallery = $("[data-gallery]");
if (gallery) {
  const featured = gallery.hasAttribute("data-featured");
  let cat = CATS.some(c => c[0] === params.get("cat")) ? params.get("cat") : "All";
  let query = "";
  const item = d => `<article class="item">
    <a href="demo.html?d=${d.id}" aria-label="View ${d.name} live demo">${phone(d)}</a>
    <h3>${d.name}</h3><p>${d.desc}</p>
    <div class="actions"><a class="btn dark" href="demo.html?d=${d.id}">View live demo</a>
    <a class="text-link" href="order.html?d=${d.id}">Order this</a></div>
  </article>`;
  const draw = () => {
    const list = featured ? FEATURED.map(byId) : DEMOS.filter(d => (cat === "All" || d.cat === cat) && (!query || `${d.name} ${d.desc} ${d.cat}`.toLowerCase().includes(query)));
    gallery.innerHTML = list.length ? list.map(item).join("") : `<p class="empty">No design matches "${esc(query)}". Clear the search or choose another style.</p>`;
    const n = $("#result"); if (n) n.textContent = `${list.length} design${list.length === 1 ? "" : "s"}`;
  };
  fonts.push(...(featured ? FEATURED.flatMap(id => byId(id).gf) : DEMOS.flatMap(d => d.gf)));
  const filters = $("[data-filters]");
  if (filters) {
    filters.innerHTML = ["All", ...CATS.map(c => c[0])].map(c => `<button data-cat="${c}" aria-pressed="${c === cat}">${c} (${c === "All" ? DEMOS.length : DEMOS.filter(d => d.cat === c).length})</button>`).join("");
    filters.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      cat = b.dataset.cat;
      $$("button", filters).forEach(x => x.setAttribute("aria-pressed", x === b));
      draw();
    });
  }
  const find = $("#find");
  if (find) find.addEventListener("input", () => { query = find.value.trim().toLowerCase(); draw(); });
  draw();
}
loadFonts(fonts);

/* ---------- Pricing ---------- */
$$("[data-plans]").forEach(el => el.innerHTML = PLANS.map(p => `<article class="plan${p.popular ? " popular" : ""}">
  <h3>${p.name}${p.popular ? " (recommended)" : ""}</h3><p class="price">${p.price}</p><p>${p.note}</p>
  <ul>${p.features.map(f => `<li>${f}</li>`).join("")}</ul>
  <a class="btn ${p.popular ? "gold" : "dark"}" href="order.html?p=${p.name}">Choose ${p.name}</a>
</article>`).join(""));
const mark = v => v === true ? '<span aria-hidden="true">✓</span><span class="sr">Included</span>' : v === false ? '<span aria-hidden="true">–</span><span class="sr">Not included</span>' : v;
$$("[data-compare]").forEach(el => el.innerHTML = `<table><thead><tr><th scope="col">What you get</th>${PLANS.map(p => `<th scope="col">${p.name}<span>${p.price}</span></th>`).join("")}</tr></thead><tbody>${COMPARE.map(r => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map(v => `<td>${mark(v)}</td>`).join("")}</tr>`).join("")}</tbody></table>`);

/* ---------- Message forms (no server needed: they open WhatsApp or email) ---------- */
const planOptions = (sel = "") => ["Not sure yet", ...PLANS.map(p => `${p.name} (${p.price})`)].map(n => `<option${sel && n.toLowerCase().startsWith(sel.toLowerCase()) ? " selected" : ""}>${n}</option>`).join("");
const send = (e, msg, subject) => {
  e.preventDefault();
  if (e.submitter && e.submitter.value === "mail") location.href = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`;
  else window.open(waLink(msg), "_blank", "noopener");
};
const enquiry = $("#enquiry");
if (enquiry) {
  $("[data-designs]").innerHTML = demoOptions();
  $("[data-plan-select]").innerHTML = planOptions();
  enquiry.addEventListener("submit", e => {
    const f = Object.fromEntries(new FormData(enquiry));
    send(e, `Hi DigiInvite,\nName: ${f.name}\nWedding date: ${longDate(f.date)}\nDesign: ${f.design}\nPackage: ${f.plan}\n${f.msg}`, "Wedding invitation enquiry");
  });
}
const order = $("#order");
if (order) {
  const wanted = byId(params.get("d"));
  $("[data-designs]").innerHTML = demoOptions(wanted ? wanted.name : "");
  $("[data-plan-select]").innerHTML = planOptions(params.get("p") || "");
  order.addEventListener("submit", e => {
    const f = Object.fromEntries(new FormData(order));
    const msg = `Hi DigiInvite, I would like to order a wedding invitation website.\nDesign: ${f.design}\nPackage: ${f.plan}\nBride: ${f.bride}\nGroom: ${f.groom}\nBride's family: ${f.bfam || "-"}\nGroom's family: ${f.gfam || "-"}\nWedding date: ${longDate(f.date)}\nEvents (name, date, time, venue, map link):\n${f.events || "-"}\nWhatsApp number for RSVPs: ${f.rsvp || "-"}\nLanguage: ${f.lang || "English"}\nNotes: ${f.notes || "-"}\nMy name: ${f.name}`;
    send(e, msg, "Wedding invitation website order");
  });
}
