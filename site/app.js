{
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const app = document.getElementById("app");
const P = PROFILE;
const ext = u => !u || u.startsWith("#") || u.startsWith("mailto:") || u.startsWith("tel:") ? "" : ' target="_blank" rel="noopener"';
const AR = '<svg class="ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
const OUT = '<svg class="ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M8.5 6H18v9.5"/></svg>';
const PAL = [["#DCE6F5","#0B1220"],["#1B2D4F","#E8EEF8"],["#13344A","#E8EEF8"],["#7CB7FF","#0B1220"],["#C9D6EA","#0B1220"],["#243049","#E8EEF8"],["#F2D9A6","#0B1220"],["#BFE3D6","#0B1220"]];
const byId = id => AIRTRIBE.find(p => p.id === id);
const short = p => p.title.includes(":") ? p.title.split(":").slice(1).join(":").trim().replace(/^./, c => c.toUpperCase()) : p.title;
const result = p => p.score != null ? `${p.score}/5${p.top ? " · Top submission" : ""}` : p.status;
const colour = i => PAL[i % PAL.length];
const cover = (i, meta, name, badges = [], cls = "", big = "") => { const [c, k] = colour(i); return `<div class="cv ${cls}" style="--c:${c};--k:${k}"><div class="m">${meta}</div><div class="nm">${esc(name)}</div><div class="bt"><span class="bg">${badges.map(b => `<span class="sc">${esc(b)}</span>`).join("")}</span>${big ? `<span class="bigs">${esc(big)}</span>` : ""}</div></div>`; };
const caseCover = (p, cls) => cover(AIRTRIBE.indexOf(p), `<span>${esc(p.co)}</span><span>${esc(p.when)}</span>`, p.name, p.score != null ? (p.top ? ["Top submission"] : ["Mentor scored"]) : [p.rating ? "Rated " + p.rating : "Awaiting score"], cls, p.score != null ? p.score + "/5" : "");
const pill = ([t, u], cls = "link") => !u ? `<span class="${cls} na" title="Available on request">${esc(t)}: on request</span>` : `<a class="${cls}" href="${esc(u)}"${ext(u)}${u.endsWith(".pdf") && !u.startsWith("http") ? " download" : ""}>${esc(t)}</a>`;
const RA = P.resume.startsWith("http") ? ' target="_blank" rel="noopener"' : " download";
// Dates marked [DATES: TODO] are not confirmed yet; replace them when Varun supplies exact months.
const TIMELINE = [
  ["American Express", "Lead Account Analyst (earlier: Analyst, Operations)", "July 2015 to present"],
  ["FIS Global (Vodafone UK account)", "Senior Associate", "About 9 months [DATES: TODO]"],
  ["iEnergizer", "Customer Service Specialist", "About 4 years [DATES: TODO]"]
];
const scored = AIRTRIBE.filter(p => p.score != null);
const fives = scored.filter(p => p.score === 5).length, tops = AIRTRIBE.filter(p => p.top).length;

const cardGrid = list => `<div class="cards">${list.map((p, i) => `<a class="p${i === 0 ? " full" : ""}" href="#${p.id}"><div class="pic" style="margin:0"><span class="orb" aria-hidden="true">${AR}</span>${caseCover(p, "wide")}</div><h3>${esc(p.name)}</h3><p>${esc(short(p))}</p><p class="mw">${esc(p.kind)} · ${esc(result(p))}</p></a>`).join("")}</div>`;
function home() {
  const sel = ["workradar", "quickbite", "pulsereel", "airbnb", "zepto"].map(byId);
  return `
  <section class="hero w">
    <div class="hx">
      <p class="eye"><span class="dot"></span>Open to work · ${esc(P.location)}</p>
      <h1>Varun Kumar, Product Manager And Senior Business Analyst</h1>
      <p class="sub">15+ years in operations and analytics, 11+ of them at American Express. I turn customer problems into product decisions, and now I build them with AI.</p>
      <p class="tgt"><b>Looking for</b> Product Manager, AI Product Manager, APM and Senior Business Analyst roles, ideally in fintech and BFSI.</p>
      <div class="cta"><a class="go" href="${P.resume}"${RA}>Download Resume ${AR}</a><a class="link" href="mailto:${esc(P.email)}">Email Me</a><a class="link" href="${P.linkedin}" target="_blank" rel="noopener">LinkedIn</a><a class="link" href="#work">See Case Studies</a></div>
    </div>
    <figure class="me"><img src="assets/profile.png" alt="Portrait of Varun Kumar" width="420" height="420"><figcaption><b>Lead Account Analyst, American Express</b><span>${esc(P.email)}</span><span>${esc(P.phone)}</span></figcaption></figure>
  </section>
  <div class="w"><ul class="proof">${STATS.map(([n, t, go]) => `<li><a href="#${go}"><b>${esc(n)}</b><span>${esc(t)}</span></a></li>`).join("")}</ul></div>

  <div class="sec w"><h2>Selected Work</h2><a class="link" href="#work">See All 22 Projects</a></div>
  <section class="w wk hsel" aria-label="Selected work">${cardGrid(sel)}</section>

  <details class="more"><summary class="w"><span>More About Me</span><em>Experience, how I work, skills and tools</em></summary>
  <section class="w"><div class="sec2"><h2>Companies And Kinds Of Work</h2></div>
    <h3 class="tgh">Employers</h3><ul class="tiles">${[["American Express","Lead Account Analyst · 11+ years"],["FIS Global (Vodafone UK account)","Senior Associate"],["iEnergizer","Customer Service Specialist"]].map(([b, s]) => `<li class="on"><b>${esc(b)}</b><span>${esc(s)}</span></li>`).join("")}</ul>
    <h3 class="tgh">Kinds Of Work</h3><ul class="tiles">${[["New accounts","Card onboarding"],["AML reviews","Compliance"],["Fraud risk","Risk assessment"],["Chat and call flows","Operations"],["Volume forecasting","Analytics"],["BRDs and user stories","Business analysis"]].map(([b, s]) => `<li class="pf"><b>${esc(b)}</b><span>${esc(s)}</span></li>`).join("")}</ul>
    <h3 class="tgh">Education and Learning</h3><ul class="tiles">${[["Airtribe","AI-First Product Management"],["Sikkim Manipal University","BCA, 2008 to 2011"]].map(([b, s]) => `<li class="on"><b>${esc(b)}</b><span>${esc(s)}</span></li>`).join("")}</ul>
    <p class="undr">Where I have worked, the kind of work I did there, and where I studied.</p></section>

  <section class="w" id="about-me"><div class="sec2"><h2>About Me</h2><p>Front-line insight, product-minded execution.</p></div>
  <ol class="steps">${ABOUT_STEPS().map(([b, s, p]) => `<li><b>${esc(b)}</b><p><strong>${esc(s)}</strong>${esc(p)}</p></li>`).join("")}</ol></section>

  <section class="w str hw"><div class="sec2"><h2>How I Work</h2><p>The same four steps on every case, from the live product and real users to a measurable plan.</p></div>
    <ul>${HOWSTEPS.map(([k, v], i) => `<li><span class="nn">0${i + 1}</span><h3>${esc(k)}</h3><p>${esc(v)}</p></li>`).join("")}</ul></section>

  <section class="w role"><h2>I Work Where Customer Problems Meet Product Decisions, Turning Messy Operations Into Clear Requirements.</h2>
    <div class="how"><p class="lead3">From root cause analysis at American Express to mentor-scored product case studies, I work where the decisions get made.</p>
    <div><h3>How I Work</h3><p>At American Express I lead root cause analysis on recurring customer issues, forecast call and chat volumes for staffing, own chat and call flows, and have written requirements, process maps, BRDs and user stories with the GBI team for the Canada website.</p><p>In Airtribe's AI-First Product Management program I took that into ${scored.length} mentor-scored product projects, ${fives} scored 5/5, and I now build working products with AI tools.</p><p><a class="link" href="#skills">See My Skills</a></p></div></div></section>

  <section class="w str"><div class="sec2"><h2>Strategy To Execution</h2><p>Every product needs both a clear problem and careful delivery. These are the skills I bring to each step. <a class="inl" href="#skills">See all my skills</a>.</p></div>
    <ul>${SKILLS.map(([k, v]) => `<li><h3>${esc(k)}</h3><p>${esc(v)}</p></li>`).join("")}</ul></section>
  ${tools()}
  <section class="w mine"><figure><blockquote>I turn customer problems into product decisions.</blockquote><figcaption>${esc(P.name)}</figcaption></figure></section>
  </details>
  <div class="all w"><a href="#work"><span>See All ${AIRTRIBE.length + MORE.length} Projects</span>${AR}</a></div>`;
}

function buildCard(b, i) {
  const u = b.links[0][1];
  return `<div class="p"><a href="${esc(u)}"${ext(u)}><div class="pic" style="margin:0"><span class="orb" aria-hidden="true">${AR}</span>${cover(i, `<span>${esc(b.tag)}</span>`, b.name, [b.links[0][0]], "wide")}</div><h3>${esc(b.name)}</h3></a><p>${esc(b.what)}</p><div class="links" style="margin-top:20px">${b.links.map(l => pill(l)).join("")}</div></div>`;
}

const TOOLS = ["SQL","Python","Excel","Power BI","Mixpanel","Figma","Jira","Confluence","Notion","Miro","n8n","Claude Code","ChatGPT","Codex","Vercel","GitHub"];
const tools = () => `<section class="w tools"><div class="sec2"><h2>Tools I Build With</h2><p>From the first question to a working product.</p></div><ul>${TOOLS.map(t => `<li><span>${esc(t)}</span></li>`).join("")}</ul></section>`;

const BEST = ["workradar", "quickbite", "pulsereel", "airbnb", "zepto", "uber", "nykaa", "oyo", "zomato-funnel"].map(byId);
// One row per project for the Documents list: the first working link up front, the rest under More.
const ARTMAP = { "Zomato": "Zomato: Customer and Restaurant Partner UX", "OYO": "OYO: Two Journeys, Guest and Owner", "Noon UAE": "Noon UAE: First-Time Buyer Journey", "Klook": "Klook: Booking a Multi-Option Trip", "Slack": "Slack: Improving Channel Creation", "Snapdeal": "Snapdeal: Win on Reliability, Not Lowest Price", "Hike": "Hike: Fix Campus Coordination", "Ravi & Meena": "Ravi's First SIP and Meena's Tatkal Ticket" };
function DOCROWS() {
  const rows = DOCS.map(([name, page, l]) => ({ name, items: (page ? [["Page", "Case study page", "", page]] : []).concat(l) }));
  ARTS.forEach(([g, l]) => { const r = rows.find(x => x.name === ARTMAP[g]); if (r) r.items.push(...l.map(x => ["Prototype", x[1], "", x[3]])); });
  return [{ name: "Resume", items: [["PDF", "Varun Kumar Resume", "2 pp", P.resume]] }].concat(rows).map(r => {
    const seen = new Set(), ok = [], na = [];
    r.items.forEach(x => { if (!x[3]) na.push(x[1]); else if (!seen.has(x[3])) { seen.add(x[3]); ok.push(x); } });
    const main = ok[0] ? [ok[0][0] === "PDF" ? "Open PDF" : ok[0][0] === "Page" ? "Open Case Study" : "Open " + ok[0][0], ok[0][3]] : null;
    return { name: r.name, main, more: ok.slice(1), na };
  });
}
const dl = ([t, l, pg, u]) => `<a class="dl" href="${esc(u)}"${ext(u)}><i>${esc(t)}</i><span>${esc(l)}</span>${pg ? `<em>${esc(pg)}</em>` : ""}</a>`;

function work() {
  const tabs = [["w-case", "Case Studies"], ["w-builds", "AI Builds"], ["w-docs", "Documents"], ["w-exp", "Experience"]];
  return `<div class="w wk">
  <h1 class="t">Work</h1><p class="lead2">${AIRTRIBE.length + MORE.length} projects: ${AIRTRIBE.length} Airtribe core assignments and ${MORE.length} independent case studies, plus my AI builds, every document and my experience.</p>
  <nav class="jump wtabs" aria-label="Parts of my work"><div role="tablist">${tabs.map(([id, l], i) => `<button type="button" role="tab" data-tab="${id}"${i ? "" : " aria-current=\"true\""}>${esc(l)}</button>`).join("")}</div></nav>
  <section id="w-case"><h2 class="grp">Airtribe Core Assignments</h2><p class="undr">${AIRTRIBE.length} core assignments in Airtribe's AI-First Product Management program, Cohort 43, a cohort of about 100 to 120 learners. ${scored.length} are mentor-scored: ${fives} scored 5/5, and ${tops} were marked Top Submission by mentors. The ${AIRTRIBE.length}th, the feedback workflow, has no numeric score and was rated Outstanding by the mentor.</p>
  ${cardGrid(BEST)}
  <details class="seeall"><summary><span>See All ${AIRTRIBE.length + MORE.length} Projects</span><em>${AIRTRIBE.length - BEST.length} more Airtribe assignments and ${MORE.length} independent case studies</em></summary>
  <div class="cards">${AIRTRIBE.filter(p => !BEST.includes(p)).map(p => `<a class="p" href="#${p.id}"><div class="pic" style="margin:0"><span class="orb" aria-hidden="true">${AR}</span>${caseCover(p, "wide")}</div><h3>${esc(p.name)}</h3><p>${esc(short(p))}</p><p class="mw">${esc(p.kind)} · ${esc(result(p))}</p></a>`).join("")}</div>
  <h2 class="grp">Independent Case Studies</h2><p class="undr">${MORE.length} product rescues and UX evaluations I did on my own, not affiliated with the companies named.</p>
  <ul class="list">${MORE.map(m => m.links[0][1] ? `<li><a href="${esc(m.links[0][1])}"${ext(m.links[0][1])}><b>${esc(m.name)}</b><span>${esc(m.what)}</span><i>${esc(m.tag)} ${OUT}</i></a></li>` : `<li><div class="na-row"><b>${esc(m.name)}</b><span>${esc(m.what)}</span><i>${esc(m.tag)} · Files available on request</i></div></li>`).join("")}</ul></details></section>
  <section id="w-builds" hidden><h2 class="grp">AI Builds</h2><p class="undr">Working products I designed and built with AI tools, from the idea and PRD to a live app.</p>
  <div class="cards">${BUILDS.slice(0, 4).map((b, i) => buildCard(b, i + 3)).join("")}</div>
  <details class="seeall"><summary><span>See All ${BUILDS.length} Builds</span><em>${BUILDS.length - 4} more tools, handbooks and workflows</em></summary><div class="cards">${BUILDS.slice(4).map((b, i) => buildCard(b, i + 7)).join("")}</div></details></section>
  <section id="w-docs" hidden><h2 class="grp">Documents</h2><p class="undr">One link per project. Open "More" for every file, deck and prototype.</p>
  <ul class="drows">${DOCROWS().map(r => `<li><b>${esc(r.name)}</b>${r.main ? `<a class="link" href="${esc(r.main[1])}"${ext(r.main[1])}>${esc(r.main[0])}</a>` : `<span class="link na">Files on request</span>`}${r.more.length || r.na.length ? `<details><summary>More (${r.more.length + r.na.length})</summary><div class="dls">${r.more.map(dl).join("")}${r.na.length ? `<p class="nap">Available on request: ${r.na.map(x => esc(x)).join(", ")}</p>` : ""}</div></details>` : ""}</li>`).join("")}</ul>
  <h3 class="tgh">GitHub</h3><p class="undr">The work behind each case study and app is open: decks, PRDs, code and prompts.</p>
  <div class="repos">${REPOS().map(([n, d, u]) => `<a href="${u}" target="_blank" rel="noopener"><span class="rt"><b>${esc(n)}</b><em>Public</em></span><span class="rd">${esc(d)}</span></a>`).join("")}</div></section>
  <section id="w-exp" hidden><h2 class="grp">Experience</h2><p class="undr">15+ years close to the customer and the data, across operations, analytics and business analysis.</p>
  <ol class="edu tl">${TIMELINE.map(([o, r, d]) => `<li><b>${esc(o)}</b><span>${esc(r)}</span><span class="d">${esc(d)}</span></li>`).join("")}</ol>
  <div class="rol"><ul>${JOBS.map(j => `<li><div><h3>${esc(j.org)}</h3><p class="when">${esc(j.when)}</p></div><div>${j.roles.map(([r, d]) => `<div class="rr"><h4>${esc(r)}</h4><p>${esc(d)}</p></div>`).join("")}</div></li>`).join("")}</ul></div>
  <p class="skn"><a class="link" href="${P.resume}"${RA}>Download My Resume</a></p></section>
  </div>`;
}

const ABOUT_STEPS = () => [
    ["AI PM", "I Am Moving Into Product Management.", `In Airtribe's AI-First Product Management program I did ${scored.length} mentor-scored projects, ${fives} scored 5/5, and ${tops} were marked Top Submission by mentors, in a cohort of about 100 to 120 learners. One more, my n8n feedback workflow, was rated Outstanding by the mentor. I also build working apps with AI, such as WorkRadar, ThikanawithAI and Split with friends.`],
    ["Amex", "11+ Years At American Express.", "As Lead Account Analyst in Global New Accounts I lead root cause analysis on recurring customer issues, forecast call and chat volumes, drive automation and own chat and call flows, and work on AML reviews and fraud risk assessments."],
    ["Analyst", "I Write Requirements Teams Can Build From.", "With the GBI team on the American Express Canada website I did requirements gathering, process mapping, gap analysis, user stories, BRDs and stakeholder management."],
    ["Ops", "15+ Years Close To Customers.", "I started in customer chat and calls at iEnergizer, supported UK telecom customers at FIS Global on the Vodafone UK account, then ran US chat operations at American Express."]
  ];
const REPOS = () => [
    ["pm-portfolio", "Every case study, deck, report and my resume, in one place.", P.repo],
    ["Work-radar", "AI work-prioritisation dashboard for managers.", "https://github.com/varunkumar1989/Work-radar"],
    ["Thikana", "Trip-to-stay recommender in English or Hinglish.", "https://github.com/varunkumar1989/Thikana"],
    ["Split-Bill", "Group-trip expense splitter with a full PRD.", "https://github.com/varunkumar1989/Split-Bill"],
    ["Gpt-handbook-DSA", "AI-First Data Engineer and GenAI learning handbooks.", "https://github.com/varunkumar1989/Gpt-handbook-DSA"]
  ];

function education() {
  return `<div class="w ed">
  <h1 class="t">Education</h1><p class="lead2">Always building the toolkit: a computer applications degree, the Airtribe AI-First Product Management program and hands-on data analytics.</p>
  <section class="aw"><h2>From The Airtribe Mentors</h2><ul><li><b>${scored.length}</b><span>mentor-scored projects, Cohort 43</span></li><li><b>${fives} of ${scored.length}</b><span>mentor-scored projects scored 5/5</span></li><li><b>${tops}</b><span>projects marked Top Submission by mentors, in a cohort of about 100 to 120 learners</span></li></ul></section>
  <div class="sec2"><h2>Degree And School</h2></div>
  <ul class="edu">${EDU.map(([k, v]) => `<li><b>${esc(k)}</b><span>${esc(v)}</span></li>`).join("")}</ul>
  <div class="sec2"><h2>Programs And Learning</h2><p>What each program covered.</p></div>
  <div class="skg">${PROGRAMS.map(([h, s, l]) => `<section><h2>${esc(h)}</h2><p>${esc(s)}</p><ul>${l.map(x => `<li>${esc(x)}</li>`).join("")}</ul></section>`).join("")}</div>
  <p class="skn"><a class="link" href="#work">See The Airtribe Case Studies</a></p></div>`;
}

function resume() {
  return `<div class="w rsm">
  <h1 class="t">Resume</h1><p class="lead2">Product Manager · Senior Business Analyst. 15+ years in operations and analytics, 11+ at American Express. Two pages, ATS-friendly.</p>
  <div class="cta"><a class="go" href="${P.resume}"${RA}>Download The PDF ${AR}</a><a class="link" href="${P.resume}" target="_blank" rel="noopener">Open In A New Tab</a><a class="link" href="#contact">Contact Me</a></div>
  <div class="sec2"><h2>What's In The Resume</h2></div>
  <ul class="rpts">${RESUME_POINTS.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
  <p class="skn"><a class="link" href="#work" data-jump="w-exp">See My Experience</a></p></div>`;
}

function skills() {
  const n = SKILLSET.reduce((s, g) => s + g[2].length, 0);
  return `<div class="w sk">
  <h1 class="t">Skills</h1><p class="lead2">The 12 skills I use most, from 15+ years in operations and analytics, 11+ of them at American Express, and the Airtribe AI-First Product Management program.</p>
  <ul class="topsk">${TOPSKILLS.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
  <details class="seeall"><summary><span>Show All ${n} Skills</span><em>In ${SKILLSET.length} groups, plus the tools I build with</em></summary>
  <div class="skg">${SKILLSET.map(([h, s, l]) => `<section><h2>${esc(h)}</h2><p>${esc(s)}</p><ul>${l.map(x => `<li>${esc(x)}</li>`).join("")}</ul></section>`).join("")}</div>
  </details>
  <p class="skn"><a class="link" href="#work">See These Skills In My Case Studies</a></p></div>
  ${tools()}`;
}

function contact() {
  return `<div class="w con">
  <h1 class="t">Say Hello</h1><p class="lead2">Write to me about a Product Manager, AI Product Manager, APM or Senior Business Analyst role, ideally in fintech and BFSI.</p>
  <a class="mail" href="mailto:${esc(P.email)}">${esc(P.email)}</a>
  <div class="ways"><button class="link" id="copy" type="button">Copy Email</button><a class="link" href="${P.linkedin}" target="_blank" rel="noopener">LinkedIn</a><a class="link" href="${P.repo}" target="_blank" rel="noopener">GitHub</a><a class="link" href="${P.resume}"${RA}>Resume</a><a class="link" href="tel:${esc(P.phone.replace(/\s/g, ""))}">Call ${esc(P.phone)}</a><a class="link" href="https://wa.me/${esc(P.phone.replace(/\D/g, ""))}" target="_blank" rel="noopener">WhatsApp</a></div>
  </div>`;
}

function detail(p) {
  const i = AIRTRIBE.indexOf(p), next = AIRTRIBE[(i + 1) % AIRTRIBE.length];
  const parts = [];
  const add = (id, label, html) => { if (html) parts.push([id, label, html]); };
  add("s-brief", "The Ask", `<section class="row" id="s-brief"><h2>The Assignment</h2><div><p>${esc(p.brief)}</p>${p.team ? `<p class="note">${esc(p.team)}</p>` : ""}</div></section>`);
  add("s-grade", "Grading", p.rubric.length ? `<h2 class="big" id="s-grade">How It Was Graded</h2><p>Airtribe's rubric, with ${p.rubric.some(r => r[2] != null) ? "my score for each part" : "the weight of each part"}.</p>
    <div class="nums" style="--cols:${Math.min(p.rubric.length, 3)}">${p.rubric.map(([c, w, s]) => `<div><div class="stat">${s != null ? s + "/5" : (w ? Math.round(w) + "%" : "")}</div><p>${esc(c)}</p><p class="src">${w ? Math.round(w) + "% of the grade" : ""}</p></div>`).join("")}</div>` : "");
  add("s-problem", "Problem", `<section class="row" id="s-problem"><h2>The Problem I Found</h2><div><p>${esc(p.problem)}</p>${p.goal ? `<p><b style="font-weight:500">Goal:</b> ${esc(p.goal)}</p>` : ""}</div></section>`);
  add("s-did", "What I Did", `<h2 class="big" id="s-did">What I Did</h2><ol class="why">${p.did.map((d, n) => `<li><span class="nn" aria-hidden="true">${n + 1}</span><p>${esc(d)}</p></li>`).join("")}</ol>`);
  add("s-metrics", "Metrics", p.metrics.length ? `<h2 class="big" id="s-metrics">How I Would Measure It</h2><p>Targets and signals for a first trial, not measured results.</p><ol class="why">${p.metrics.map((d, n) => `<li><span class="nn" aria-hidden="true">${n + 1}</span><p>${esc(d)}</p></li>`).join("")}</ol>` : "");
  add("s-review", "Mentor’s Review", p.feedback.length ? `<section class="mq" id="s-review"><h2>Mentor’s Review</h2>${p.feedback.map(f => `<blockquote>${esc(f)}</blockquote>`).join("")}<p>Airtribe mentor, paraphrased.</p></section>` : "");
  add("s-peers", "Peer Reviews", p.peers.length ? `<section class="mq" id="s-peers"><h2>Peer Reviews</h2>${p.peers.map(f => `<blockquote>${esc(f)}</blockquote>`).join("")}<p>Cohort peers, paraphrased.</p></section>` : "");
  add("s-learn", "Learnings", p.learned.length ? `<section class="learn${i % 2 ? " dk" : ""}" id="s-learn" style="--lc:${i % 2 ? "#1B2D4F" : "#DCE6F5"}"><h2>What I Would Do Differently</h2><ul>${p.learned.map(l => `<li>${esc(l)}</li>`).join("")}</ul></section>` : "");
  const files = [...p.files, ...p.links];
  add("s-files", "Files", files.length ? `<section class="srcs" id="s-files"><h2 class="big" style="padding-top:clamp(96px,12vw,170px)">Files And Links</h2><p>Every document for this project. More is in my GitHub repository.</p><ul class="list">${files.map(([t, u]) => u ? `<li><a href="${esc(u)}"${ext(u)}><b>${esc(t)}</b><span>${esc(p.name)}</span><i>${u.includes("github.com") ? "GitHub" : "Open"} ${OUT}</i></a></li>` : `<li><div class="na-row"><b>${esc(t)}</b><span>${esc(p.name)}</span><i>Available on request</i></div></li>`).join("")}</ul></section>` : "");
  return `
  <div class="back w"><a href="#work">${AR}<span>All Work</span></a></div>
  <article class="case w">
    <h1>${esc(p.name)}</h1><p class="lead">${esc(short(p))}</p>
    <dl class="facts"><div><dt>Area</dt><dd>${esc(p.co)}</dd></div><div><dt>Type</dt><dd>${esc(p.kind)}</dd></div><div><dt>When</dt><dd>${esc(p.when)}</dd></div><div><dt>Result</dt><dd>${p.score != null ? `${p.score}/5 mentor score${p.top ? ", Top submission" : ""}` : esc(p.status)}</dd></div></dl>
    ${files.length ? `<div class="links">${files.map(l => pill(l)).join("")}</div>` : ""}
    <nav class="jump" aria-label="Parts of this case study"><div>${parts.map(([id, l]) => `<button type="button" data-to="${id}">${esc(l)}</button>`).join("")}</div></nav>
    ${parts.map(x => x[2]).join("")}
    <p class="fnote">Course project, not a shipped product and not affiliated with the company named. Numbers marked as targets or illustrative are assumptions, not measured results.</p>
    <a class="next" href="#${next.id}"><span>Next project</span><b>${esc(next.name)}</b></a>
  </article>`;
}

const footer = () => `<footer class="foot"><div class="w ftop"><p>Looking for Product Manager, AI Product Manager, APM and Senior Business Analyst roles, ideally in fintech and BFSI.</p>
  <nav aria-label="Footer"><div><h2>Pages</h2><ul><li><a href="#home">Home</a></li><li><a href="#work">Work</a></li><li><a href="#education">Education</a></li><li><a href="#skills">Skills</a></li><li><a href="#resume">Resume</a></li><li><a href="#contact">Contact</a></li></ul></div>
  <div><h2>Elsewhere</h2><ul><li><a href="${P.linkedin}" target="_blank" rel="noopener">LinkedIn</a></li><li><a href="${P.repo}" target="_blank" rel="noopener">GitHub</a></li><li><a href="${P.resume}"${RA}>Resume</a></li></ul></div>
  <div><h2>Contact</h2><ul><li><a href="mailto:${esc(P.email)}">${esc(P.email)}</a></li><li><a href="tel:${esc(P.phone.replace(/\s/g, ""))}">${esc(P.phone)}</a></li><li>${esc(P.location)}</li></ul></div></nav></div>
  <div class="w word" aria-hidden="true"><p>Varun Kumar</p></div></footer>`;

let spy, pendingJump = "";
function showTab(id) {
  document.querySelectorAll(".wtabs button").forEach(b => b.toggleAttribute("aria-current", b.dataset.tab === id));
  ["w-case", "w-builds", "w-docs", "w-exp"].forEach(s => { const el = document.getElementById(s); if (el) el.hidden = s !== id; });
  const bar = document.querySelector(".wtabs"); if (bar && bar.getBoundingClientRect().top < 0) bar.scrollIntoView();
}
function render() {
  let id = location.hash.slice(1) || "home";
  const toAbout = id === "about"; if (toAbout) id = "home";
  const p = byId(id);
  const view = p ? "case" : ["work", "education", "skills", "resume", "contact"].includes(id) ? id : "home";
  app.innerHTML = (p ? detail(p) : view === "work" ? work() : view === "education" ? education() : view === "skills" ? skills() : view === "resume" ? resume() : view === "contact" ? contact() : home()) + footer();
  document.title = p ? `${p.name} case study · Varun Kumar` : view === "home" ? "Varun Kumar · Product Manager portfolio" : `${view[0].toUpperCase() + view.slice(1)} · Varun Kumar`;
  document.querySelectorAll("#menu a").forEach(a => { const h = a.getAttribute("href").slice(1); if (h === (p ? "work" : view)) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  if (toAbout) { const m = document.querySelector("details.more"); if (m) m.open = true; document.getElementById("about-me")?.scrollIntoView(); } else window.scrollTo({ top: 0, behavior: "instant" });
  if (spy) spy.disconnect();
  if (view === "work" && pendingJump) { showTab(pendingJump); pendingJump = ""; }
  if (p) {
    const btns = [...document.querySelectorAll(".jump button")];
    spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) btns.forEach(b => b.toggleAttribute("aria-current", b.dataset.to === e.target.id)); }), { rootMargin: "-30% 0px -60% 0px" });
    btns.forEach(b => { const s = document.getElementById(b.dataset.to); if (s) spy.observe(s); });
  }
}
document.addEventListener("click", e => {
  const dj = e.target.closest("[data-jump]");
  if (dj) { pendingJump = dj.dataset.jump; if (location.hash === "#work") { e.preventDefault(); showTab(pendingJump); pendingJump = ""; } return; }
  const th = e.target.closest("#theme");
  if (th) { const t = document.documentElement.dataset.theme === "light" ? "dark" : "light"; document.documentElement.dataset.theme = t; try { localStorage.setItem("vk-theme", t); } catch (_) {} th.setAttribute("aria-label", t === "light" ? "Switch to dark mode" : "Switch to light mode"); return; }
  const wt = e.target.closest(".wtabs button");
  if (wt) { showTab(wt.dataset.tab); return; }
  const j = e.target.closest(".jump button");
  if (j) { const s = document.getElementById(j.dataset.to); if (s) s.scrollIntoView({ behavior: "smooth" }); return; }
  if (e.target.closest("#copy")) { navigator.clipboard?.writeText(P.email).then(() => { e.target.closest("#copy").textContent = "Email Copied"; }); }
});
const pick = a => { const r = a.closest(".rail"); if (!r) return; r.querySelectorAll("a").forEach(x => x.classList.toggle("on", x === a)); const cap = document.getElementById("cap"); cap.innerHTML = `<b>${esc(a.dataset.n)}</b><span>${esc(a.dataset.t)}</span><a class="go" href="${a.getAttribute("href")}">Read The Case Study ${AR}</a>`; };
document.addEventListener("mouseover", e => { const a = e.target.closest(".rail a"); if (a && !a.classList.contains("on")) pick(a); });
document.addEventListener("focusin", e => { const a = e.target.closest(".rail a"); if (a) pick(a); });
addEventListener("scroll", () => document.documentElement.classList.toggle("scr", scrollY > 8), { passive: true });
addEventListener("hashchange", render);
const setNavH = () => { const n = document.querySelector(".nav"); if (n) document.documentElement.style.setProperty("--navh", n.getBoundingClientRect().height + "px"); };
addEventListener("resize", setNavH);
render();
setNavH();
}
