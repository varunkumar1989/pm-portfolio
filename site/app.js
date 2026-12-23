{
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const app = document.getElementById("app");
const P = PROFILE;
const ext = u => u.startsWith("#") ? "" : ' target="_blank" rel="noopener"';
const linkRow = ls => `<div class="links">${ls.map(([t,u]) => `<a href="${esc(u)}"${ext(u)}>${esc(t)} ↗</a>`).join("")}</div>`;
const scoreBadge = p => p.score != null
  ? `<span class="badge">${p.score}/5 mentor score</span>${p.top ? '<span class="badge top">Top submission</span>' : ""}`
  : `<span class="badge wait">${esc(p.status)}</span>`;

function home() {
  const scored = AIRTRIBE.filter(p => p.score != null);
  return `
  <header class="hero"><div class="wrap">
    <div>
      <h1>${esc(P.name)}<span>.</span></h1>
      <p class="role">${esc(P.role)}</p>
      <p class="line">${esc(P.line)}</p>
      <span class="open">${esc(P.status)}</span>
      <div class="cta"><a class="btn solid" href="#" data-go="work">See my case studies</a><a class="btn" href="${P.resume}" download>Download resume</a><a class="btn" href="${P.linkedin}" target="_blank" rel="noopener">LinkedIn</a><a class="btn" href="${P.repo}" target="_blank" rel="noopener">Case files on GitHub</a></div>
    </div>
    <div class="pic"><img src="assets/profile.png" alt="Portrait of Varun Kumar">
      <div class="chip a"><b>${scored.filter(p=>p.score===5).length}/${scored.length}</b>projects scored 5/5</div>
      <div class="chip b"><b>11+ yrs</b>American Express</div>
    </div>
  </div></header>
  <div class="wrap stats">${STATS.map(([n,t,go]) => `<a href="#" data-go="${go}"><b>${esc(n)}</b><span>${esc(t)}</span></a>`).join("")}</div>

  <section id="work"><div class="wrap">
    <div class="head"><h2>Product case studies</h2><p>Twelve projects from Airtribe's AI-First Product Management program, each reviewed by a mentor. Open any card for the full assignment brief, the rubric with my scores, what I did, feedback and every file.</p></div>
    <div class="grid">${AIRTRIBE.map(p => `
      <a class="card" href="#${p.id}">
        <div class="meta"><span>${esc(p.co)}</span><span>·</span><span>${esc(p.when)}</span></div>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.kind)}${p.team ? " · team project" : ""}</p>
        <div class="foot">${scoreBadge(p)}</div>
      </a>`).join("")}</div>
  </div></section>

  <section id="builds" class="band"><div class="wrap">
    <div class="head"><h2>AI builds</h2><p>Working products I designed and built with AI tools, from the idea and PRD to a live app.</p></div>
    <div class="grid">${BUILDS.map(b => `
      <div class="card click" data-href="${esc(b.links[0][1])}"><div class="meta"><span>${esc(b.tag)}</span></div><h3>${esc(b.name)}</h3><p>${esc(b.what)}</p><div class="foot">${linkRow(b.links)}</div></div>`).join("")}
      <div class="card soon"><div class="meta"><span>Coming January 2027</span></div><h3>More projects coming soon</h3><p>New AI products and tools I am building now. Check back in January.</p></div></div>
  </div></section>

  <section id="more"><div class="wrap">
    <div class="head"><h2>More case studies</h2><p>Independent product rescues and UX evaluations, not affiliated with the companies named.</p></div>
    <div class="grid">${MORE.map(b => `
      <div class="card click" data-href="${esc(b.links[0][1])}"><div class="meta"><span>${esc(b.tag)}</span></div><h3>${esc(b.name)}</h3><p>${esc(b.what)}</p><div class="foot">${linkRow(b.links)}</div></div>`).join("")}</div>
  </div></section>

  <section id="experience" class="band"><div class="wrap">
    <div class="head"><h2>Experience</h2><p>15+ years across operations, analytics and business analysis.</p><a class="btn" href="${P.resume}" download>Download resume (PDF)</a></div>
    <div class="jobs">${JOBS.map(j => `
      <div class="job"><div><h3>${esc(j.org)}</h3><div class="when">${esc(j.when)}</div></div>
      <div>${j.roles.map(([r,d]) => `<div class="role"><h4>${esc(r)}</h4><p>${esc(d)}</p></div>`).join("")}</div></div>`).join("")}</div>
  </div></section>

  <section><div class="wrap two">
    <div><h2 style="margin-bottom:20px">Skills</h2><dl>${SKILLS.map(([k,v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div>
    <div><h2 style="margin-bottom:20px">Education and learning</h2><dl>${EDU.map(([k,v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div>
  </div></section>`;
}

function detail(p) {
  const i = AIRTRIBE.indexOf(p), prev = AIRTRIBE[i-1], next = AIRTRIBE[i+1];
  const list = a => `<ul>${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
  const rub = p.rubric.length ? `<h2>How it was graded</h2><div class="rub">${p.rubric.map(([c,w,s]) => `
      <div class="r"><span>${esc(c)}</span><span>${s != null ? `<b>${s}/5</b>` : ""} <span class="w">${w ? Math.round(w) + "% weight" : ""}</span></span>
      <div class="bar"><i style="width:${s != null ? s*20 : 0}%"></i></div></div>`).join("")}</div>` : "";
  return `
  <header class="dhero"><div class="wrap">
    <a class="back" href="#">← All work</a>
    <h1>${esc(p.title)}</h1>
    <div class="meta"><span>${esc(p.co)}</span><span>${esc(p.kind)}</span><span>${esc(p.when)}</span>${p.top ? '<span class="top">Top submission</span>' : ""}${p.team ? "<span>Team project</span>" : ""}</div>
  </div></header>
  <div class="wrap dbody">
    <article>
      <h2>The assignment</h2><p class="lead">${esc(p.brief)}</p>
      ${p.team ? `<p class="note">${esc(p.team)}</p>` : ""}
      ${rub}
      <h2>The problem I found</h2><p>${esc(p.problem)}</p>${p.goal ? `<p style="margin-top:10px"><b>Goal:</b> ${esc(p.goal)}</p>` : ""}
      <h2>What I did</h2>${list(p.did)}
      ${p.metrics.length ? `<h2>How I'd measure it</h2>${list(p.metrics)}` : ""}
      ${p.feedback.length ? `<h2>Mentor feedback</h2>${p.feedback.map(f => `<div class="quote">${esc(f)}<small>Airtribe mentor, paraphrased</small></div>`).join("")}` : ""}
      ${p.peers.length ? `<h2>Peer reviews</h2>${p.peers.map(f => `<div class="quote">${esc(f)}<small>Cohort peer, paraphrased</small></div>`).join("")}` : ""}
      ${p.learned.length ? `<h2>What I'd do differently</h2>${list(p.learned)}` : ""}
      <p class="note">Course project, not a shipped product and not affiliated with the company named. Numbers marked target or illustrative are assumptions, not measured results.</p>
      <div class="pager">${prev ? `<a class="btn" href="#${prev.id}">← ${esc(prev.name)}</a>` : "<span></span>"}${next ? `<a class="btn" href="#${next.id}">${esc(next.name)} →</a>` : ""}</div>
    </article>
    <aside>
      <div class="box"><h3>Result</h3>${p.score != null ? `<div class="big">${p.score}/5</div><p class="note">Mentor score${p.top ? ", tagged Top submission" : ""}</p>` : `<p>${esc(p.status)}</p>`}</div>
      ${p.files.length ? `<div class="box"><h3>Documents</h3>${linkRow(p.files)}</div>` : ""}
      ${p.links.length ? `<div class="box"><h3>Prototype and video</h3>${linkRow(p.links)}</div>` : ""}
      <div class="box"><h3>All files</h3><p class="note" style="margin-top:0">Every deck, report and README for my case studies is in my public GitHub repository.</p>${linkRow([["Open pm-portfolio on GitHub", P.repo]])}</div>
    </aside>
  </div>`;
}

const footer = () => `<footer id="contact"><div class="wrap">
  <h2>Let's talk</h2>
  <p>I'm looking for Product Manager, AI Product Manager, APM and Senior Business Analyst roles, ideally in fintech and BFSI. Email ${esc(P.email)} or call ${esc(P.phone)}.</p>
  <div class="cta"><a class="btn solid" href="mailto:${esc(P.email)}">Email me</a><a class="btn" href="${P.resume}" download>Resume (PDF)</a><a class="btn" href="${P.linkedin}" target="_blank" rel="noopener">LinkedIn</a><a class="btn" href="${P.repo}" target="_blank" rel="noopener">Case files on GitHub</a></div>
  <small>© 2026 ${esc(P.name)} · ${esc(P.location)}</small>
</div></footer>`;

function render() {
  const id = location.hash.slice(1);
  const p = AIRTRIBE.find(x => x.id === id);
  app.innerHTML = (p ? detail(p) : home()) + footer();
  document.title = p ? `${p.name} case study · Varun Kumar` : "Varun Kumar · Product Manager portfolio";
  if (p) window.scrollTo(0, 0);
  else if (pending) { const el = document.getElementById(pending); pending = null; if (el) el.scrollIntoView(); }
}
let pending = null;
document.addEventListener("click", e => {
  const c = e.target.closest(".card.click");
  if (c && !e.target.closest("a")) { const u = c.dataset.href; if (u.startsWith("#")) location.hash = u; else window.open(u, "_blank", "noopener"); return; }
  const a = e.target.closest("[data-go]");
  if (!a) return;
  e.preventDefault();
  const id = a.dataset.go;
  const el = document.getElementById(id);
  if (el) el.scrollIntoView();
  else { pending = id; location.hash = ""; render(); }
});
addEventListener("hashchange", render);
render();
}
