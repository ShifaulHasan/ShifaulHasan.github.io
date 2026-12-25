const W = "http://www.banglasoftcomputer.com";
const CERTS = [
  { cat:"work", file:"internship-bangla-soft-computer-redacted", title:"Web development internship certificate", issuer:"Bangla Soft Computer",
    meta:"1 October 2025 – 13 January 2026 · issued 13 January 2026",
    desc:"Completed a web development internship as a Web Developer, building an inventory management and smart billing system. Performance and conduct rated excellent, with good communication skills and the ability to work independently and in a team.",
    links:[[W,"Company website ↗"]] },
  { cat:"event", file:"conference_certificate", title:"Paper presentation, BIM 2025 international conference", issuer:"BIM 2025 · Dhaka International University",
    meta:"25–27 September 2025 · Certificate of appreciation",
    desc:"Presented the paper \"Emotion Recognition from Speech Using LSTM-Based Deep Learning Model\" (Paper ID 453) with my co-authors at the 3rd International Conference on Big Data, IoT and Machine Learning, held at Dhaka International University. The conference was organised by Dhaka International University, the Bangladesh Computer Society and CIC, with Springer as publication partner, and the paper is now published by Springer.",
    links:[["https://link.springer.com/chapter/10.1007/978-3-032-15346-3_32","Read the paper on Springer ↗"]] },
  { cat:"course", file:"python-django-edge", title:"Python (Django) training", issuer:"Jagannath University CSE · EDGE Project, Bangladesh Computer Council (ICT Division)",
    meta:"Nov 2024 – Jun 2025 · 80 hours · issued 22 July 2025",
    desc:"Completed an 80-hour training on web development with Python and Django, conducted by the Department of CSE, Jagannath University under the EDGE Project.",
    serial:["Serial no.","EDGE-DSTS-106-2630-00016"], links:[["https://training.edge.gov.bd/certificate-validation","Verify online ↗"]] },
  { cat:"course", file:"machine-learning-simplilearn", title:"Machine Learning course completion", issuer:"Simplilearn SkillUp", meta:"7 April 2025",
    desc:"Foundational training in machine learning algorithms and concepts.",
    serial:["Certificate code","8153159"], links:[["https://www.simplilearn.com/contact-us","Contact Simplilearn to verify ↗"]] },
  { cat:"event", title:"Project showcase, IUBAT IGNITRON 25.1", issuer:"Department of EEE and IUBAT Robotics Club, IUBAT",
    meta:"1 August 2025 · Certificate of participation",
    desc:"Presented the group project Automatic Railway Gate Control System in the Project Showcasing segment of IUBAT IGNITRON 25.1.",
    img:"IUBAT_IGNITRON_Certificate.jpeg", pdf:"IUBAT_IGNITRON_Certificate.pdf", links:[],
    demo:{ title:"Automatic Railway Gate Control System", image:"projects/railway-gate-control.jpg", video:"projects/railway-gate-control-demo.mp4" } },
  { cat:"course", file:"python-coder-kaggle", title:"Python Coder badge", issuer:"Kaggle", meta:"15 April 2025",
    desc:"Badge for proficiency in core Python programming concepts.", pdf:false,
    links:[["https://www.kaggle.com/certification/badges/mdshifaulhasan/30","Verify on Kaggle ↗"]] },
  { cat:"course", file:"Generative AI Essentials Using LLMs to Work with Data", title:"Generative AI Essentials: Using LLMs to Work with Data", issuer:"IBM SkillsBuild",
    meta:"17 December 2026 · Certificate of completion",
    desc:"Completed the IBM SkillsBuild course Generative AI Essentials: Using LLMs to Work with Data.",
    links:[["https://www.credly.com/go/aQ8ouAR8","Verify on Credly ↗"]] },
  { cat:"course", file:"ai-for-beginners-hp-life", title:"AI for Beginners", issuer:"HP LIFE (HP Foundation)", meta:"20 March 2025",
    desc:"Key AI concepts and applications, why data matters for AI, how businesses use it, and its ethical implications.",
    serial:["Serial no.","2fb18610-49d1-444d-ac22-1fa7f68e7610"], links:[["https://www.life-global.org/certificate/2fb18610-49d1-444d-ac22-1fa7f68e7610","Verify online ↗"]] },
  { cat:"course", file:"ostad-data-science-fundamentals", title:"Data Science Fundamentals", issuer:"Ostad", meta:"Certificate of completion",
    desc:"Course completion certificate in data science fundamentals.", serial:["Certificate ID","C23947"], links:[] },
  { cat:"course", file:"data-analysis-excel-futurenation", title:"Data Analysis with Excel", issuer:"FutureNation (Grameenphone and UNDP initiative)", meta:"17 March 2025",
    desc:"Data analysis, data manipulation and reporting using Microsoft Excel.", links:[] },
  { cat:"course", file:"structuring-article-correctly-certificate", title:"Structuring your article correctly", issuer:"Elsevier Researcher Academy",
    meta:"15 December 2026 · Online module",
    desc:"Certificate of completion for the online module on structuring a research article correctly.",
    links:[] },
  { cat:"course", file:"using-generative-ai-manuscript-preparation-certificate", title:"Using Generative AI in Manuscript Preparation", issuer:"Elsevier Researcher Academy",
    meta:"2 November 2026 · Online module",
    desc:"Certificate of completion for the online module on using generative AI in manuscript preparation, presented by Dr. Inez van Korlaar.", links:[] },
  { cat:"course", title:"How to write an abstract and improve your article", issuer:"Elsevier Researcher Academy", meta:"18 March 2025 · 40-minute online module",
    desc:"Certificate of completion for the online module on writing an abstract and improving an article, presented by Hannah Foreman.",
    img:"Researcher Academy_Certificate.jpeg", pdf:"Researcher Academy_Certificate.pdf", links:[] },
  { cat:"course", file:"ostad-product-management-basics", title:"Basics of Product Management", issuer:"Ostad", meta:"Certificate of completion",
    desc:"Course completion certificate in the basics of product management.", serial:["Certificate ID","C23948"], links:[] },
  { cat:"award", file:"best-student-certificate", title:"Best Student Performance Award 2018", issuer:"BSB-Cambrian Education Group",
    meta:"2018 · Certificate of Merit",
    desc:"Awarded a Certificate of Merit for outstanding performance with GPA 5.00 in the SSC Examination 2018. Signed by the Vice Chairman and the Chairman of the BSB-Cambrian Education Group.",
    links:[] },
  { cat:"award", file:"school sports", title:"SCHOOL AND MADRASA SUMMER SPORTS COMPETITION, FOOTBALL", issuer:"National School and Madrasa Sports Committee · Nawabganj Upazila, Dinajpur",
    meta:"Upazila level · Football (boys) · Second position · Team captain",
    desc:"Led the Daudpur High School football team as captain and secured second position in the upazila-level national school and madrasa summer sports competition, held in Nawabganj, Dinajpur. The certificate recognises the team's achievement in the boys' football event.",
    links:[] },
  { cat:"event", file:"southeast award", title:"Online Meritorious Student Felicitation 2020", issuer:"Southeast University, Dhaka",
    meta:"26 June 2021 · Certificate of participation",
    desc:"Took part in the online felicitation programme for meritorious students (Kriti Shikkharthi Sangbardhana 2020) organised by Southeast University. The certificate is signed by the Director of Branding, Communication and Public Relations, the Adviser of the Southeast University Trust and the Vice Chancellor.",
    links:[] }
];
const CAT_NAMES = { all:"All", work:"Work", course:"Courses", event:"Events", award:"Awards" };
const certPath = f => encodeURI("certificates/" + f);
CERTS.forEach(c => {
  c.imgUrl = certPath(c.img || c.file + ".jpg");
  c.pdfUrl = c.pdf === false ? "" : certPath(c.pdf || c.file + ".pdf");
});

const grid = document.getElementById("cert-grid");
const box = document.getElementById("lightbox");
function openBox(c) {
  box.querySelector("h3").textContent = c.title;
  const im = box.querySelector("img"); im.src = c.imgUrl; im.alt = "Certificate: " + c.title;
  const links = [];
  if (c.pdfUrl) links.push(`<a class="verify" href="${c.pdfUrl}" target="_blank" rel="noopener">Open PDF</a>`);
  (c.links || []).forEach(([u, l]) => links.push(`<a class="verify" href="${u}" target="_blank" rel="noopener">${l}</a>`));
  box.querySelector(".lb-links").innerHTML = links.join("");
  box.showModal();
}
box.addEventListener("click", e => { if (e.target === box) box.close(); });
box.querySelector(".lb-close").addEventListener("click", () => box.close());

const demoBox = document.getElementById("demo-box");
const demoVideo = demoBox.querySelector("video");
function openDemo(d) {
  demoBox.querySelector("h3").textContent = d.title;
  const im = demoBox.querySelector("img");
  im.src = d.image; im.alt = d.title + " project photo";
  demoVideo.src = d.video;
  demoBox.showModal();
}
demoBox.addEventListener("click", e => { if (e.target === demoBox) demoBox.close(); });
demoBox.querySelector(".lb-close").addEventListener("click", () => demoBox.close());
demoBox.addEventListener("close", () => { demoVideo.pause(); demoVideo.removeAttribute("src"); demoVideo.load(); });

const zoomBox = document.getElementById("zoom-box");
const zoomImg = zoomBox.querySelector("img");
function openZoom(img) {
  zoomImg.src = img.src;
  zoomImg.alt = img.alt;
  zoomBox.showModal();
}
zoomBox.addEventListener("click", () => zoomBox.close());
demoBox.querySelector("img").addEventListener("click", e => openZoom(e.currentTarget));
box.querySelector("img").addEventListener("click", e => openZoom(e.currentTarget));

function renderCerts(cat) {
  grid.innerHTML = "";
  CERTS.filter(c => cat === "all" || c.cat === cat).forEach(c => {
    const el = document.createElement("article");
    el.className = "edu-card cert";
    el.innerHTML = `
      <button class="thumb" type="button" aria-label="Preview certificate: ${c.title}"><img src="${c.imgUrl}" alt="Certificate image: ${c.title}" loading="lazy"></button>
      <h3>${c.title}</h3>
      ${c.issuer ? `<p class="school">${c.issuer}</p>` : ""}
      ${c.meta ? `<p class="meta">${c.meta}</p>` : ""}
      ${c.desc ? `<p class="desc">${c.desc}</p>` : ""}
      ${c.serial ? `<p class="serial"><span>${c.serial[0]}</span> <code>${c.serial[1]}</code> <button type="button" class="chip copy-serial" data-copy="${c.serial[1]}">Copy</button></p>` : ""}
      <div class="cert-links">
        ${c.pdfUrl ? `<a class="verify" href="${c.pdfUrl}" target="_blank" rel="noopener">View certificate (PDF)</a>` : ""}
        ${(c.links || []).map(([u, l]) => `<a class="verify" href="${u}" target="_blank" rel="noopener">${l}</a>`).join("")}
      </div>
      ${c.demo ? `<div class="cert-links"><button type="button" class="verify demo-btn">Project demo ▶</button></div>` : ""}`;
    const t = el.querySelector(".thumb");
    t.querySelector("img").addEventListener("error", () => { t.classList.add("noimg"); t.querySelector("img").remove(); });
    t.addEventListener("click", () => openBox(c));
    if (c.demo) el.querySelector(".demo-btn").addEventListener("click", () => openDemo(c.demo));
    grid.appendChild(el);
  });
}
const certFilters = document.getElementById("cert-filters");
Object.keys(CAT_NAMES).forEach((k, i) => {
  const b = document.createElement("button");
  b.className = "chip" + (i === 0 ? " active" : ""); b.type = "button"; b.textContent = CAT_NAMES[k];
  b.addEventListener("click", () => {
    certFilters.querySelectorAll(".chip").forEach(x => x.classList.toggle("active", x === b));
    renderCerts(k);
    grid.querySelectorAll(".edu-card").forEach(el => el.classList.add("reveal", "in"));
  });
  certFilters.appendChild(b);
});
renderCerts("all");

const root = document.documentElement;
document.getElementById("theme").addEventListener("click", () => {
  const dark = getComputedStyle(root).getPropertyValue("--paper").trim() === "#0D1B20";
  const next = dark ? "light" : "dark";
  root.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) {}
});

const burger = document.getElementById("burger");
const menu = document.getElementById("menu");
burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
menu.addEventListener("click", e => {
  if (e.target.tagName === "A") { menu.classList.remove("open"); burger.setAttribute("aria-expanded", false); }
});

const links = [...menu.querySelectorAll("a")];
const spy = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("main section[id]").forEach(s => spy.observe(s));

const chips = document.querySelectorAll(".filters .chip");
const projects = document.querySelectorAll(".project");
chips.forEach(chip => chip.addEventListener("click", () => {
  chips.forEach(c => c.classList.toggle("active", c === chip));
  projects.forEach(p => { p.hidden = chip.dataset.filter !== "all" && p.dataset.cat !== chip.dataset.filter; });
}));

const copy = document.getElementById("copy");
copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(document.getElementById("email").textContent);
    copy.textContent = "Copied";
  } catch (e) { copy.textContent = "Press Ctrl+C"; }
  setTimeout(() => (copy.textContent = "Copy email"), 1800);
});

document.getElementById("year").textContent = new Date().getFullYear();

const typed = document.getElementById("typed");
const words = ["medical image classification", "speech emotion recognition", "deep learning research", "full-stack web development"];
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!still) {
  let w = 0, c = words[0].length, del = true;
  (function tick() {
    const word = words[w];
    typed.textContent = word.slice(0, c);
    if (del) { c--; if (c < 0) { del = false; w = (w + 1) % words.length; c = 0; } }
    else { c++; if (c > words[w].length) { del = true; c = words[w].length; return setTimeout(tick, 1600); } }
    setTimeout(tick, del ? 35 : 70);
  })();
}

const counters = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  counters.unobserve(e.target);
  const el = e.target, end = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0);
  if (still) return;
  const t0 = performance.now();
  (function step(t) {
    const p = Math.min((t - t0) / 1200, 1), ease = 1 - Math.pow(1 - p, 3);
    el.textContent = (end * ease).toFixed(dec);
    if (p < 1) requestAnimationFrame(step);
  })(t0);
}), { threshold: .6 });
document.querySelectorAll("[data-count]").forEach(el => counters.observe(el));

const reveal = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); reveal.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll(".pub, .project, .timeline .item, .edu-card, .cv-card, .about-copy, .about-photo, .intro, section h2").forEach(el => {
  el.classList.add("reveal"); reveal.observe(el);
});

const hero = document.getElementById("hero");
if (!still) hero.addEventListener("mousemove", e => {
  const r = hero.getBoundingClientRect();
  hero.style.setProperty("--mx", (e.clientX - r.left) + "px");
  hero.style.setProperty("--my", (e.clientY - r.top) + "px");
});

const bar = document.getElementById("progress");
const topBtn = document.getElementById("top-btn");
addEventListener("scroll", () => {
  const h = document.documentElement;
  bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%";
  topBtn.classList.toggle("show", h.scrollTop > 600);
}, { passive: true });
topBtn.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");
const MY_EMAIL = "shifaulhasantaship@gmail.com";
form.addEventListener("submit", async e => {
  e.preventDefault();
  const fields = [...form.querySelectorAll("input[required], textarea[required]")];
  let ok = true;
  fields.forEach(f => { const bad = !f.value.trim() || (f.type === "email" && !f.checkValidity()); f.classList.toggle("invalid", bad); if (bad) ok = false; });
  if (!ok) { status.className = "status err"; status.textContent = "Please fill in every field with a valid email."; return; }
  const d = Object.fromEntries(new FormData(form));
  if (d._gotcha) return;
  const btn = form.querySelector("button");
  if (form.action.includes("YOUR_FORM_ID")) {
    const body = `${d.message}\n\nFrom: ${d.name} (${d.email})`;
    location.href = `mailto:${MY_EMAIL}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(body)}`;
    status.className = "status ok"; status.textContent = "Opening your email app...";
    return;
  }
  btn.disabled = true; status.className = "status"; status.textContent = "Sending...";
  try {
    const r = await fetch(form.action, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
    if (!r.ok) throw new Error();
    form.reset(); status.className = "status ok"; status.textContent = "Thank you! Your message has been sent.";
  } catch (err) {
    status.className = "status err"; status.textContent = "Could not send. Please email me directly at " + MY_EMAIL;
  }
  btn.disabled = false;
});
form.addEventListener("input", e => e.target.classList.remove("invalid"));

document.addEventListener("click", async e => {
  const btn = e.target.closest(".copy-serial");
  if (!btn) return;
  try { await navigator.clipboard.writeText(btn.dataset.copy); btn.textContent = "Copied"; }
  catch (err) { btn.textContent = "Select and copy"; }
  setTimeout(() => (btn.textContent = "Copy"), 1800);
});

(function () {
  const cv = document.getElementById("neural");
  if (!cv) return;
  /* the canvas is hidden by the current theme, so skip the animation and save CPU */
  if (getComputedStyle(cv).display === "none") return;
  const ctx = cv.getContext("2d");
  let w, h, nodes = [], mouse = { x: -999, y: -999 }, color = [43, 108, 176], running = true;
  const hexToRgb = s => { s = s.trim().replace("#", ""); if (s.length === 3) s = s.replace(/./g, "$&$&"); const n = parseInt(s, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
  const readColor = () => { try { color = hexToRgb(getComputedStyle(document.documentElement).getPropertyValue("--cool")); } catch (e) {} };
  function size() {
    const r = hero.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    w = r.width; h = r.height; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(70, Math.floor(w / 16));
    nodes = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.6 + .8 }));
  }
  function frame() {
    ctx.clearRect(0, 0, w, h);
    const [r, g, b] = color;
    nodes.forEach(p => {
      if (!still) {
        const dx = mouse.x - p.x, dy = mouse.y - p.y, d = Math.hypot(dx, dy);
        if (d < 160) { p.vx += dx / d * .004; p.vy += dy / d * .004; }
        p.vx *= .995; p.vy *= .995; p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1;
      }
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fillStyle = `rgba(${r},${g},${b},.55)`; ctx.fill();
    });
    for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
      const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
      if (d < 120) { ctx.strokeStyle = `rgba(${r},${g},${b},${(1 - d / 120) * .28})`; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(nodes[j].x, nodes[j].y); ctx.stroke(); }
    }
    if (running && !still) requestAnimationFrame(frame);
  }
  hero.addEventListener("mousemove", e => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  hero.addEventListener("mouseleave", () => { mouse.x = mouse.y = -999; });
  new IntersectionObserver(es => { const on = es[0].isIntersecting; if (on && !running) { running = true; requestAnimationFrame(frame); } running = on; }).observe(hero);
  addEventListener("resize", size);
  document.getElementById("theme").addEventListener("click", () => setTimeout(() => { readColor(); if (still) frame(); }, 30));
  readColor(); size(); frame();
})();

(function () {
  const term = document.getElementById("term");
  if (!term) return;
  const rows = [
    ["$", "python tase_pipeline.py", true],
    ["load", "HAM10000 · 10,015 dermoscopic images"],
    ["classes", "7"],
    ["backbones", "7 × EfficientNetV2, fine-tuned"],
    ["attention", "triplet (soft, channel, squeeze-excitation)"],
    ["fusion", "Cohen's Kappa proportioned averaging"],
    ["explain", "Grad-CAM"]
  ];
  const line = r => r[2] ? `<div class="ln"><span class="p">${r[0]}</span> <span class="c">${r[1]}</span></div>` : `<div class="ln"><span class="k">${r[0].padEnd(11, " ")}</span><span class="v">${r[1]}</span></div>`;
  const label = t => `<span class="k">${t.padEnd(11, " ")}</span>`;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  let on = false, busy = false;
  if (still) {
    term.innerHTML = rows.map(line).join("") + `<div class="ln">${label("accuracy")}<span class="ok">94.44% ✓</span></div>`;
    return;
  }
  async function play() {
    busy = true;
    term.innerHTML = "";
    for (const r of rows) {
      if (!on) { busy = false; return; }
      term.insertAdjacentHTML("beforeend", line(r));
      await sleep(r[2] ? 700 : 420);
    }
    term.insertAdjacentHTML("beforeend", `<div class="ln">${label("evaluate")}<span class="meter"><i></i></span></div>`);
    const fill = term.querySelector(".meter i");
    await sleep(60);
    fill.style.width = "100%";
    await sleep(1500);
    term.insertAdjacentHTML("beforeend", `<div class="ln">${label("accuracy")}<span class="ok"><b id="acc">0.00</b>% ✓</span></div>`);
    const acc = term.querySelector("#acc"), t0 = performance.now();
    await new Promise(done => (function step(t) {
      const p = Math.min((t - t0) / 1200, 1);
      acc.textContent = (94.44 * (1 - Math.pow(1 - p, 3))).toFixed(2);
      if (p < 1) requestAnimationFrame(step); else done();
    })(t0));
    busy = false;
  }
  async function loop() {
    while (on) {
      await play();
      if (!on) break;
      await sleep(6000);
    }
  }
  new IntersectionObserver(es => {
    const visible = es[0].isIntersecting;
    if (visible && !on) { on = true; if (!busy) loop(); }
    else if (!visible) on = false;
  }, { threshold: .3 }).observe(term);
})();

(function () {
  const cam = document.getElementById("cam");
  if (!cam) return;
  let hover = false, visible = false;
  const place = (x, y) => { cam.style.setProperty("--x", x + "px"); cam.style.setProperty("--y", y + "px"); };
  const rect = () => cam.getBoundingClientRect();
  place(rect().width * .52, rect().height * .5);
  cam.addEventListener("pointermove", e => { hover = true; const r = rect(); place(e.clientX - r.left, e.clientY - r.top); });
  cam.addEventListener("pointerleave", () => { hover = false; });
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(cam);
  if (still) return;
  (function drift(t) {
    if (visible && !hover) {
      const r = rect();
      place(r.width * (.5 + .3 * Math.sin(t / 1700)), r.height * (.5 + .26 * Math.sin(t / 1100 + 1)));
    }
    requestAnimationFrame(drift);
  })(0);
})();

const palette = document.getElementById("palette");
const palInput = document.getElementById("pal-input");
const palList = document.getElementById("pal-list");
const sectionNames = { about: "About", research: "Research", projects: "Projects", experience: "Experience", education: "Education", certificates: "Certificates", skills: "Skills", cv: "CV", contact: "Contact" };
const commands = [
  ...Object.keys(sectionNames).map(id => ({ label: "Go to " + sectionNames[id], hint: "Section", run: () => { location.hash = "#" + id; } })),
  { label: "Switch light or dark theme", hint: "Action", run: () => document.getElementById("theme").click() },
  { label: "Download Academic CV", hint: "Action", run: () => window.open("Academic_CV_Shifaul.pdf", "_blank") },
  { label: "Copy email address", hint: "Action", run: () => document.getElementById("copy").click() },
  { label: "Save my contact", hint: "Action", run: () => document.getElementById("save-contact").click() },
  { label: "Open GitHub", hint: "Link", run: () => window.open("https://github.com/ShifaulHasan", "_blank") },
  { label: "Open LinkedIn", hint: "Link", run: () => window.open("https://www.linkedin.com/in/md-shifaul-hasan-3a4095203/", "_blank") },
  { label: "Open Google Scholar", hint: "Link", run: () => window.open("https://scholar.google.com/citations?user=xDYj4gUAAAAJ", "_blank") },
  { label: "Open ORCID", hint: "Link", run: () => window.open("https://orcid.org/0009-0006-8828-4272", "_blank") },
  { label: "Open ResearchGate", hint: "Link", run: () => window.open("https://researchgate.net/profile/Md-Shifaul-Hasan", "_blank") }
];
let shown = [], active = 0;
function renderPalette() {
  const q = palInput.value.trim().toLowerCase();
  shown = commands.filter(c => c.label.toLowerCase().includes(q));
  active = Math.min(active, Math.max(shown.length - 1, 0));
  palList.innerHTML = "";
  shown.forEach((c, i) => {
    const li = document.createElement("li");
    li.setAttribute("role", "option");
    li.setAttribute("aria-selected", i === active);
    li.innerHTML = `${c.label}<span>${c.hint}</span>`;
    li.addEventListener("click", () => runCommand(c));
    palList.appendChild(li);
  });
}
function runCommand(c) { palette.close(); c.run(); }
function openPalette() { palInput.value = ""; active = 0; renderPalette(); palette.showModal(); palInput.focus(); }
palInput.addEventListener("input", () => { active = 0; renderPalette(); });
palInput.addEventListener("keydown", e => {
  if (e.key === "ArrowDown") { e.preventDefault(); active = Math.min(active + 1, shown.length - 1); renderPalette(); }
  else if (e.key === "ArrowUp") { e.preventDefault(); active = Math.max(active - 1, 0); renderPalette(); }
  else if (e.key === "Enter" && shown[active]) { e.preventDefault(); runCommand(shown[active]); }
});
palette.addEventListener("click", e => { if (e.target === palette) palette.close(); });
document.getElementById("open-palette").addEventListener("click", openPalette);
document.addEventListener("keydown", e => {
  const typing = /^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName);
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); palette.open ? palette.close() : openPalette(); }
  else if (e.key === "/" && !typing && !document.querySelector("dialog[open]")) { e.preventDefault(); openPalette(); }
});

document.getElementById("save-contact").addEventListener("click", () => {
  const card = ["BEGIN:VCARD", "VERSION:3.0", "FN:Md. Shifaul Hasan", "N:Hasan;Md. Shifaul;;;", "TITLE:Machine learning researcher and full-stack developer", "EMAIL;TYPE=INTERNET,PREF:" + MY_EMAIL, "EMAIL;TYPE=INTERNET:22103114@iubat.edu", "TEL;TYPE=CELL:+8801710037283", "URL:https://shifaulhasan.github.io/", "END:VCARD"].join("\r\n");
  const url = URL.createObjectURL(new Blob([card], { type: "text/vcard" }));
  const a = document.createElement("a");
  a.href = url; a.download = "Shifaul_Hasan.vcf"; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

const shareBtn = document.getElementById("share");
const shareLabel = shareBtn.innerHTML;
shareBtn.addEventListener("click", async () => {
  try {
    if (navigator.share) await navigator.share({ title: document.title, url: location.href });
    else { await navigator.clipboard.writeText(location.href); shareBtn.textContent = "Link copied"; setTimeout(() => { shareBtn.innerHTML = shareLabel; }, 1800); }
  } catch (err) {}
});

document.addEventListener("click", async e => {
  const b = e.target.closest(".cite");
  if (!b) return;
  try { await navigator.clipboard.writeText(b.dataset.cite); b.textContent = "Copied"; }
  catch (err) { b.textContent = "Select and copy"; }
  setTimeout(() => { b.textContent = "Copy citation"; }, 1800);
});


/* card spotlight follows the pointer */
document.addEventListener("pointermove", e => {
  const card = e.target.closest(".pub, .project, .edu-card, .cv-card, .about-facts li, .explain, .stat, .conf, .fig-card");
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty("--sx", (e.clientX - r.left) + "px");
  card.style.setProperty("--sy", (e.clientY - r.top) + "px");
});

/* tickers */
(function () {
  const track = document.getElementById("track");
  if (!track) return;
  const list = ["Medical AI", "Computer vision", "Explainable AI", "Deep learning", "Ensemble learning", "Speech emotion recognition", "PyTorch", "TensorFlow", "Laravel", "Django", "Grad-CAM", "HAM10000"];
  for (let k = 0; k < 2; k++) list.forEach(w => { const s = document.createElement("span"); s.textContent = w; track.appendChild(s); });
})();

/* hero code card: types itself once, then waits */
(function () {
  const pre = document.getElementById("code");
  if (!pre) return;
  const S = [
    ["kw", "class "], ["cl", "Shifaul"], ["tx", "(Researcher, Developer):\n    "],
    ["tx", "focus = ["], ["st", '"Medical AI"'], ["tx", ", "], ["st", '"Computer Vision"'], ["tx", ", "], ["st", '"Speech AI"'], ["tx", "]\n    "],
    ["tx", "stack = ["], ["st", '"TensorFlow"'], ["tx", ", "], ["st", '"PyTorch"'], ["tx", ", "], ["st", '"Laravel"'], ["tx", ", "], ["st", '"Django"'], ["tx", "]\n    "],
    ["tx", "publications = "], ["nm", "3"], ["tx", "\n    "],
    ["tx", "status = "], ["st", '"Seeking a Master\'s in AI for healthcare"'], ["tx", "\n\n    "],
    ["kw", "def "], ["fn", "work"], ["tx", "(self):\n        "],
    ["kw", "while "], ["tx", "self.curious:\n            "],
    ["tx", "self."], ["fn", "train"], ["tx", "()."], ["fn", "explain"], ["tx", "()  "], ["cm", "# Grad-CAM"], ["tx", "\n            "],
    ["tx", "self."], ["fn", "build_web_app"], ["tx", "()"]
  ];
  const total = S.reduce((a, p) => a + p[1].length, 0);
  const esc = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  function render(n, caret) {
    let left = n, out = "";
    for (const [cls, text] of S) {
      if (left <= 0) break;
      const part = text.slice(0, left); left -= part.length;
      out += `<span class="${cls}">${esc(part)}</span>`;
    }
    pre.innerHTML = out + (caret ? '<span class="tcaret"></span>' : "");
  }
  if (still) { render(total, false); return; }
  let started = false;
  new IntersectionObserver((es, o) => {
    if (!es[0].isIntersecting || started) return;
    started = true; o.disconnect();
    let n = 0;
    (function step() {
      n = Math.min(n + 2, total);
      render(n, true);
      if (n < total) setTimeout(step, 22);
    })();
  }, { threshold: .3 }).observe(pre);
})();

/* accuracy ring fills when it scrolls into view */
(function () {
  const card = document.querySelector(".statcard");
  if (!card) return;
  if (still) { card.classList.add("in"); return; }
  new IntersectionObserver((es, o) => {
    if (es[0].isIntersecting) { card.classList.add("in"); o.disconnect(); }
  }, { threshold: .5 }).observe(card);
})();


/* research: reveal new blocks, before/after slider, accuracy bars */
document.querySelectorAll(".r-stats .stat, .explain, .fig-card, .conf").forEach(el => { el.classList.add("reveal"); reveal.observe(el); });

(function () {
  const wrap = document.getElementById("cmp");
  if (!wrap) return;
  const input = wrap.querySelector("input");
  const set = v => wrap.style.setProperty("--pos", v + "%");
  let touched = false;
  input.addEventListener("input", () => { touched = true; set(input.value); });
  if (still) return;
  new IntersectionObserver((es, o) => {
    if (!es[0].isIntersecting) return;
    o.disconnect();
    const t0 = performance.now();
    (function demo(t) {
      if (touched) return;
      const p = Math.min((t - t0) / 2800, 1);
      const v = Math.round(50 + 32 * Math.sin(p * Math.PI * 2));
      input.value = v; set(v);
      if (p < 1) requestAnimationFrame(demo);
    })(t0);
  }, { threshold: .6 }).observe(wrap);
})();

(function () {
  const chart = document.getElementById("acc-chart");
  if (!chart) return;
  new IntersectionObserver((es, o) => {
    if (es[0].isIntersecting) { chart.classList.add("in"); o.disconnect(); }
  }, { threshold: .5 }).observe(chart);
})();


/* skill network: languages -> tools -> methods -> work */
(function () {
  const svg = document.getElementById("sg");
  const info = document.getElementById("sg-info");
  if (!svg || !info) return;
  const NS = "http://www.w3.org/2000/svg";

  const layers = [
    { name: "Languages", x: 85, w: 124, color: "#F2B134", nodes: [
      ["py", "Python", "My main language for deep learning, data handling and scripting."],
      ["php", "PHP", "Backend language behind my Laravel apps and the expense tracker."],
      ["js", "JavaScript", "Interactive front ends, such as the task tracker and this portfolio."]
    ]},
    { name: "Frameworks and tools", x: 300, w: 150, color: "#2B9BD6", nodes: [
      ["tf", "TensorFlow", "Used to train the skin lesion models in my thesis work."],
      ["keras", "Keras", "Fine-tuning EfficientNet backbones and building LSTM models."],
      ["torch", "PyTorch", "Deep learning framework I work with alongside TensorFlow."],
      ["np", "NumPy / Pandas", "Data loading, cleaning and feature preparation."],
      ["django", "Django", "Completed an 80-hour Python (Django) training under the EDGE Project."],
      ["laravel", "Laravel", "Built the inventory and smart billing system during my internship."],
      ["mysql", "MySQL", "Database for the billing system, library system and expense tracker."]
    ]},
    { name: "Methods", x: 545, w: 190, color: "#3FD0A5", nodes: [
      ["cnn", "CNN and transfer learning", "Fine-tuned EfficientNet backbones on HAM10000."],
      ["att", "Attention mechanisms", "Triplet attention (soft, channel and squeeze-excitation) in TASE and HASE."],
      ["ens", "Ensemble learning", "Stacked ensembles fused by Cohen's Kappa and MCC weighted averaging."],
      ["gc", "Grad-CAM", "Shows which part of the lesion drives each prediction."],
      ["lstm", "LSTM", "Sequence model for speech emotion recognition."],
      ["sp", "Speech processing", "MFCC feature extraction from the RAVDESS recordings."],
      ["mvc", "MVC architecture", "The structure behind my Laravel and Django apps."],
      ["db", "Database design", "Schemas for the billing, library and expense systems."]
    ]},
    { name: "What I built", x: 855, w: 200, color: "#FF7A52", nodes: [
      ["skin", "Skin lesion classification", "TASE reached 94.44% and HASE 93.96% on HAM10000. Two papers in Digital Health (SAGE)."],
      ["speech", "Speech emotion recognition", "LSTM on RAVDESS with about 82% validation accuracy, published by Springer (BIM 2025)."],
      ["web", "Web applications", "Inventory and smart billing, library management, expense tracker and task apps."]
    ]}
  ];
  const links = [
    ["py","tf"],["py","keras"],["py","torch"],["py","np"],["py","django"],["php","laravel"],["php","mysql"],["js","laravel"],["js","django"],
    ["tf","cnn"],["tf","att"],["tf","ens"],["tf","gc"],["keras","cnn"],["keras","att"],["keras","ens"],["keras","lstm"],
    ["torch","cnn"],["torch","lstm"],["torch","att"],["np","sp"],["np","ens"],
    ["django","mvc"],["django","db"],["laravel","mvc"],["laravel","db"],["mysql","db"],
    ["cnn","skin"],["att","skin"],["ens","skin"],["gc","skin"],["lstm","speech"],["sp","speech"],["mvc","web"],["db","web"]
  ];

  const el = (name, attrs, parent) => {
    const n = document.createElementNS(NS, name);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  };

  const defs = el("defs", {}, svg);
  const grad = el("linearGradient", { id: "sg-grad", gradientUnits: "userSpaceOnUse", x1: 0, y1: 0, x2: 980, y2: 0 }, defs);
  [["0", "#F2B134"], [".35", "#2B9BD6"], [".7", "#3FD0A5"], ["1", "#FF7A52"]].forEach(([o, c]) => el("stop", { offset: o, "stop-color": c }, grad));

  const top = 58, avail = 404, H = 32;
  const nodes = {}, layerOf = {}, edges = [], out = {}, inn = {};
  const gEdges = el("g", {}, svg), gNodes = el("g", {}, svg);

  layers.forEach(L => {
    el("text", { class: "layer-name", x: L.x, y: 26 }, svg).textContent = L.name;
    L.nodes.forEach(([id, label, desc], i) => {
      const y = top + avail * (i + .5) / L.nodes.length;
      const g = el("g", { class: "node", tabindex: 0, role: "button", "aria-label": label + ". " + L.name }, gNodes);
      el("rect", { x: L.x - L.w / 2, y: y - H / 2, width: L.w, height: H, rx: 16 }, g);
      el("circle", { cx: L.x - L.w / 2 + 15, cy: y, r: 4, fill: L.color }, g);
      el("text", { x: L.x + 7, y: y }, g).textContent = label;
      nodes[id] = { id, label, desc, layer: L.name, x: L.x, y, w: L.w, g };
      layerOf[id] = L.name; out[id] = []; inn[id] = [];
    });
  });
  links.forEach(([a, b]) => {
    const A = nodes[a], B = nodes[b];
    const x1 = A.x + A.w / 2, x2 = B.x - B.w / 2, dx = (x2 - x1) / 2;
    const p = el("path", { class: "edge", d: `M${x1} ${A.y} C${x1 + dx} ${A.y} ${x2 - dx} ${B.y} ${x2} ${B.y}` }, gEdges);
    edges.push({ a, b, p }); out[a].push(b); inn[b].push(a);
  });

  function walk(start, map) {
    const seen = new Set([start]), q = [start];
    while (q.length) for (const n of map[q.shift()]) if (!seen.has(n)) { seen.add(n); q.push(n); }
    return seen;
  }
  const defaultInfo = `<div class="sg-title"><b>Hover a skill</b></div><p>Pick a skill, or one of the paths above, to light up what it connects to. Each line is something I have actually used on a project or paper.</p>`;
  function show(id) {
    if (!id) {
      svg.classList.remove("focus");
      Object.values(nodes).forEach(n => n.g.classList.remove("on", "sel"));
      edges.forEach(e => e.p.classList.remove("on"));
      info.innerHTML = defaultInfo;
      return;
    }
    const anc = walk(id, inn), desc = walk(id, out);
    svg.classList.add("focus");
    Object.values(nodes).forEach(n => {
      n.g.classList.toggle("on", anc.has(n.id) || desc.has(n.id));
      n.g.classList.toggle("sel", n.id === id);
    });
    edges.forEach(e => e.p.classList.toggle("on", (anc.has(e.a) && anc.has(e.b)) || (desc.has(e.a) && desc.has(e.b))));
    const rel = [...anc, ...desc].filter((v, i, a) => v !== id && a.indexOf(v) === i).map(v => `<span>${nodes[v].label}</span>`).join("");
    const N = nodes[id];
    info.innerHTML = `<div class="sg-title"><b>${N.label}</b><span>${N.layer}</span></div><p>${N.desc}</p>${rel ? `<div class="sg-rel" aria-label="Connected skills">${rel}</div>` : ""}`;
  }

  let hovering = false, sticky = "", autoIdx = 0, visible = false;
  const tabs = [...document.querySelectorAll(".sg-tabs button")];
  const setTabs = () => tabs.forEach(b => b.classList.toggle("active", b.dataset.path === sticky));
  const render = () => show(sticky || null);
  Object.values(nodes).forEach(n => {
    n.g.addEventListener("pointerenter", () => { hovering = true; show(n.id); });
    n.g.addEventListener("pointerleave", () => { hovering = false; render(); });
    n.g.addEventListener("focus", () => show(n.id));
    n.g.addEventListener("blur", render);
    n.g.addEventListener("click", () => { sticky = sticky === n.id ? "" : n.id; setTabs(); render(); });
    n.g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); n.g.dispatchEvent(new Event("click")); } });
  });
  tabs.forEach(b => b.addEventListener("click", () => { sticky = b.dataset.path; setTabs(); render(); }));

  render();
  const tour = ["skin", "py", "speech", "laravel", "web", "tf"];
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(svg);
  if (!still) setInterval(() => {
    if (!visible || hovering || sticky || svg.contains(document.activeElement)) return;
    show(tour[autoIdx++ % tour.length]);
  }, 3200);
})();