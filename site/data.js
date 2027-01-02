// All site content lives here. Edit this file to change text; no build step.
const GH = "https://github.com/varunkumar1989/pm-portfolio/blob/main/";

const PROFILE = {
  name: "Varun Kumar",
  role: "Product Manager · Senior Business Analyst",
  line: "I turn customer problems into product decisions, backed by 15+ years in operations and analytics, 11+ of them at American Express.",
  status: "Open to Product Manager, AI Product Manager, APM and Senior Business Analyst roles",
  email: "varun.kumar44@yahoo.com",
  phone: "+91 95829 37173",
  linkedin: "https://www.linkedin.com/in/varun-pm01",
  repo: "https://github.com/varunkumar1989/pm-portfolio",
  location: "Gurugram, India",
  site: "https://varun-kumar-portfolio-kohl.vercel.app",
  resume: "assets/Varun_Kumar_Resume.pdf"
};

const STATS = [
  ["15+", "years in operations and analytics", "work"],
  ["11+", "years at American Express", "work"],
  ["9 of 11", "mentor-scored projects scored 5/5", "work"],
  ["7", "Top Submissions in a cohort of about 100 to 120 learners", "work"]
];

// Airtribe AI-First Product Management, Cohort 43 (2026). Rubrics and scores copied from the Airtribe dashboard.
const AIRTRIBE = [
  {
    id: "workradar", name: "WorkRadar", co: "AI product build", kind: "AI build · PRD · UX · working app", when: "Dec 2026",
    title: "WorkRadar: what a manager should act on first, and why",
    score: 5, top: true,
    brief: "Build WorkRadar, a web app that helps managers see the top work for the day, what happened today, what needs immediate attention and who is blocked, without checking Slack, Jira, GitHub or email one by one. Design and build an AI-powered app that gives a consolidated view of the team's work and priorities. Deliver a PRD and an AI workflow document, the source code, and a note on where AI was used and what was changed by hand.",
    rubric: [["Product thinking", 25, 5], ["UX and interaction design", 20, 5], ["Working MVP", 30, 5], ["AI workflow", 15, 5], ["Communication and demo", 10, 5]],
    problem: "An engineering manager starts the day by opening Slack, Jira, GitHub and email one by one to work out who is stuck, what is late and what needs a decision. Urgent items hide among routine ones, and a blocked teammate can wait hours before anyone notices.",
    goal: "Within two minutes of opening one screen, a manager knows what to do first, why, and can act on it.",
    did: [
      "One morning screen: every item from Slack, Jira, GitHub and email sorted into Now, Next and Later, each with its reason.",
      "Today view: a plain-words headline, four counts, a recovery plan and a radar where closer to the centre means more urgent.",
      "Priority feed, search and item detail with Assign, Mark done and Snooze, each with Undo; a risks and what-if view to preview a change, such as someone off sick.",
      "Key decision: fixed, visible rules rank the work. The AI only writes a three-sentence morning brief, and code checks it before it is shown.",
      "Built a second, manager's-view version; keyboard shortcuts, dark mode and a quick tour. All data is made up for a fictional company."
    ],
    metrics: ["Time to first action after opening the app (goal: under 2 minutes)", "Share of blocked items noticed the same morning", "Trust check: users can explain why an item ranks where it does"],
    feedback: ["Outstanding submission; the PRD and AI workflow document were concise and covered every important point.", "Made room for the AI output in the design and kept the screens clear and light on text."],
    peers: [],
    learned: ["Next step the mentor suggested: build agents inside the product that act for the manager, such as drafting email replies or flagging attendance."],
    files: [["PRD (PDF)", GH + "workradar-ai-dashboard/WorkRadar-PRD.pdf"], ["UX design (PDF)", GH + "workradar-ai-dashboard/WorkRadar-UX-Design.pdf"], ["AI workflow (PDF)", GH + "workradar-ai-dashboard/WorkRadar-AI-Workflow.pdf"]],
    links: [["Live app", "https://work-radar-jxzu.vercel.app/work-radar-v2/"], ["Walkthrough video", "https://work-radar-jxzu.vercel.app/work-radar-v2/video/"], ["Source code", "https://github.com/varunkumar1989/Work-radar"]]
  },
  {
    id: "pulsereel", name: "PulseReel", co: "Trust and safety", kind: "PRD", when: "Dec 2026",
    title: "PulseReel Flashpoint: telling a mobilizing rumour apart from an ordinary viral reel",
    score: 5, top: true,
    brief: "PulseReel, a short-video app with 60M Indian users aged 18 to 25, watched its recommendation algorithm turn one unverified 'incident' reel into a nationwide protest movement within 72 hours. With government scrutiny rising, leadership wants a way to detect and handle fast-mobilizing content differently from ordinary viral content, before regulation forces a clumsier fix. Deliver a V1 PRD (PDF) and a video of at most 5 minutes.",
    rubric: [["Problem framing and product thinking", 25, 5], ["V1 solution and prioritisation", 30, 5], ["Intervention framework and trade-offs", 30, 5], ["PRD quality and communication", 15, 5]],
    problem: "The app ranks for engagement, so it cannot tell a harmless meme from an unverified claim that is mobilizing people. The problem is unverified claims outrunning verification, not protest itself.",
    did: [
      "Scored each fast-growing reel on two independent axes: 5 mobilization signals and 5 harm signals. Only the high-mobilization, high-harm corner goes to human review; peaceful mobilization is protected.",
      "Clustering merges copies and translations into one case, reviewed in a console with a second approver.",
      "Context over removal: a 'What's known' sheet and a share prompt (sharing never blocked), plus a 6-hour, two-person-approved amplification pause that expires by itself.",
      "Creator notice within 1 hour, an independent appeal and an exportable record.",
      "V1 scope: public reels, 5 languages, 2 fact-check partners. Out: automated reach changes, account penalties, police alerts. 12-week validation: backtest, 4-week shadow mode, context A/B test, then a pause pilot in two states."
    ],
    metrics: ["North Star: 2 hours or less median from first anomaly to context on screen (target)", "20% or less of a flagged claim's views before context; 25% fewer reshares of claims later found false (targets)", "Guardrails: 0.5% or less of 1M+ view reels touched; 10% or less of pauses overturned; viewpoint-neutral action rates"],
    feedback: ["Excellent submission; the only one in the cohort with visual cues and competitive benchmarking."],
    peers: [],
    learned: ["Staffing and case volumes are assumptions, so the backtest and shadow mode must prove them before rollout."],
    files: [],
    links: [["Live demo and PRD site", "https://lucky-elf-ab851c.netlify.app/"], ["Loom walkthrough", "https://www.loom.com/share/96e83ce473df44f2a7eb7dd62be6dca1"]]
  },
  {
    id: "quickbite", name: "QuickBite", co: "Food delivery", kind: "Product and system design", when: "Dec 2026",
    title: "QuickBite: protect orders first while scaling to 20 lakh users",
    score: 5, top: true,
    brief: "You're the PM for QuickBite, a food delivery app live in one city with 5,000 users and about 40 partner restaurants. Leadership approved a national rollout to 2 million users in 12 months. Partner with engineering, understand the trade-offs well enough to challenge their choices, and defend the design to the VP of Engineering and VP of Product in a 1,500 to 2,500 word design brief. Answers that default to 'just use microservices' or 'just cache everything' without a trade-off lose marks.",
    rubric: [["Requirements and problem framing", 20, 5], ["Data modelling and architecture decisions", 20, 5], ["Performance, scalability and reliability", 20, 5], ["Trade-offs and incident response", 20, 5], ["Clarity, reasoning and executive communication", 20, 5]],
    problem: "Every order and payment sits in one database behind one load balancer, so a single failure at 8 pm stops all orders. The question: what to fund now to protect money and trust, with a small team.",
    did: [
      "Sized the load: about 16,000 restaurants, 1.3 lakh orders a day, 4 to 5 orders a second at rush hour and 40 to 45 on a cricket night (illustrative).",
      "Mapped 10 requirements and 11 access patterns; Browse is the busiest, about 10x at dinner. Ratings can be seconds old, but payment, order status and price must be exact.",
      "Modular monolith with order and pay kept together; microservices deferred until load signals justify them.",
      "Two load balancers with automatic switch-over; stateless servers with logins and carts in a shared cache; two read copies, but a customer's own new order is read from the primary; idempotency keys stop double charges.",
      "Phased splits by load signal: Browse (Q2 to Q3), Delivery and tracking (Q3), Help chat (Q3), Notifications (Q4)."
    ],
    metrics: ["Lose at most 5 minutes of orders, back within 30 minutes (target)", "Outage alert within 1 minute; monthly restore tests (target)", "Guardrail: payment, order status and price never come from a stale copy"],
    feedback: ["A very strong submission, with strong presentation skills and very good technical depth."],
    peers: [],
    learned: ["Help chat sits behind the same load balancer, so in an outage it helps only after recovery; back the simulators' numbers with load tests."],
    files: [],
    links: [["Interactive prototype with 4 simulators", "https://claude.ai/artifact/RAeU9BWDrSQ2PaH6ysJDqa"], ["Loom walkthrough", "https://www.loom.com/share/238bc0d0500640389afe97c80ccf53a2"]]
  },
  {
    id: "airbnb", name: "Airbnb India", co: "Travel", kind: "Product-led growth strategy", when: "Nov 2026",
    title: "Airbnb India: turning one booking into many users",
    score: 5, top: true,
    brief: "Airbnb wants an end-to-end travel platform across stays, local experiences and trip logistics, built on personal connection between hosts and guests rather than impersonal hotel stays. Design a product-led growth strategy for India. Deliver a PDF, a 5-slide deck and a video of at most 5 minutes.",
    rubric: [["Problem framing and customer understanding", 20, 5], ["Strategic thinking and growth approach", 25, 5], ["Product thinking and MVP design", 20, 5], ["Business and monetisation strategy", 15, 5], ["Reasoning, communication and presentation", 20, 5]],
    problem: "Airbnb wins the booking in India and loses the rest of the journey: group trips are planned in WhatsApp and paid by one person, so one booking yields one account. Only about 12% of India's 2.6 lakh homestays are registered, and MakeMyTrip is formalising them faster.",
    did: [
      "Thesis: whoever turns informal Indian supply into trustworthy, bookable inventory first will own the category.",
      "Primary research with an operating host surfaced over-occupancy, retaliatory reviews and informal WhatsApp referral networks; secondary research from earnings, NITI Aayog and market reports.",
      "Four MVPs: Collaborative Trip Planner (shared board, budget lock, voting, UPI split), Verified Arrival (DigiLocker roster), Host Growth Suite (voice-to-listing in 8 languages), Post-Trip Loop (shared album, Journey Cards).",
      "Four phases over 14 months, each with a funding gate and kill criteria; a list of 10 ideas I chose not to build.",
      "North Star: trips completed per active user, with one owned metric per team."
    ],
    metrics: ["Planner: 4+ new accounts per group booking (target)", "Verified Arrival: 85% roster completion; over-occupancy disputes down 50% (target)", "Host Growth Suite: 12-month host retention up 25% (target)"],
    feedback: ["Covered every point well and explained it with designs; the revenue model was good."],
    peers: ["The formalisation-gap thesis against MakeMyTrip is sharp; the three loops, one owned metric per team, kill criteria for every MVP, the live prototype and the 'what we chose not to build' list stand out."],
    learned: ["Interview more hosts and guests; test the four MVP concepts with users before any build; replace estimated baselines with real data."],
    files: [],
    links: [["Clickable prototype", "https://claude.ai/artifact/GvEhkmrbTrhgTRcAm6XL4e"], ["Prototype build", "https://airbnbindia.lovable.app/"], ["Loom walkthrough", "https://www.loom.com/share/6d8b555ead5b46ef82595860eea12ad9"]]
  },
  {
    id: "zomato-funnel", name: "Zomato", co: "Food delivery", kind: "Funnel and retention analytics", when: "Nov 2026",
    title: "Zomato: fix the trust breaks in the funnel first",
    score: 5, top: false,
    brief: "Imagine you are the PM for Zomato's food delivery in Tier-1 cities. Improve engagement and retention across Discovery, Order and Delivery: find the drop-off points in the funnel, analyse retention across user cohorts, and define the metrics that measure your solutions. Three parts: funnel analysis, cohort analysis, and a North Star with ladder metrics.",
    rubric: [["Clarity of funnel and cohort definitions", 20, 5], ["Depth of funnel and cohort insights", 20, 5], ["Relevance to Zomato's priorities", 20, 5], ["Rigour of KPIs and hypotheses", 20, 5], ["Communication in the video", 20, 5]],
    problem: "Orders grew 13% in FY25 while customers grew 12%, so frequency is flat. In Tier-1 cities a rival app is one tap away, and any surprise in price, delay or quality sends users there.",
    did: [
      "Mapped a 7-stage funnel and 6 cohorts; built a Mixpanel board on sample data (illustrative).",
      "Found that the biggest leaks are trust breaks: fee shock, lost carts and silent delays. A minimum-order coupon error cut checkout completion from 81% to 70% in the sample data.",
      "13 solutions, one per funnel stage and cohort, each with an If/Then/Because hypothesis: no-surprise pricing, a reliable cart and a first-three-orders programme.",
      "RICE on illustrative inputs; roadmap Q1 stop the leaks, Q2 make choosing easy, Q3 build the habit, Q4 protect the best users. Q1 bets run as sized A/B tests.",
      "North Star: Monthly Happy Orders = transacting users x orders per user x happy-order rate."
    ],
    metrics: ["Q1: +3 pp checkout completion, +4 pp cart-to-checkout, +5 pp second order within 14 days (target)"],
    feedback: ["Liked the funnel journey, the Mixpanel data and the cohorting; asked whether a monthly active-user lens fits a goal of ordering more than weekly."],
    peers: [],
    learned: ["Ground the funnel in user research and real event data; aim first bets at the biggest leaks; lead with the top 3 bets, not 13; show impact as a range."],
    files: [["Brief (PDF)", GH + "zomato-funnel-retention/Zomato_Funnel_Retention_Brief.pdf"], ["Detailed report (PDF)", GH + "zomato-funnel-retention/Zomato_Funnel_Retention_Detailed.pdf"]],
    links: [["Interactive case study", "https://claude.ai/artifact/WYQ2H3gQQzUJf9QkvpYZT2"], ["Loom walkthrough", "https://www.loom.com/share/9eba988b3bbb416db603c13ed693656a"]]
  },
  {
    id: "vitafit", name: "VitaFit", co: "Health and fitness", kind: "PRD and decision deck", when: "Nov 2026",
    title: "VitaFit FitStreak: a retention PRD that asks for a small test before a big launch",
    score: 4.8, top: false,
    brief: "You're a PM at VitaFit, an online and on-demand fitness platform (yoga, zumba and more). Repeat usage is falling because motivation drops and members feel no personal connection with instructors. Design two features that improve engagement and repeat usage through community and gamification. Part 1: write a PRD. Part 2: visualise the core flows. Deliver a PDF, a 5-slide deck and a video.",
    rubric: [["Clarity of problem and goal", 16.67, 5], ["Depth of feature detail", 16.67, 5], ["Flow of the user journey", 16.67, 5], ["Relevance to retention goals", 16.67, 4], ["Metrics", 16.67, 5], ["Communication", 16.67, 5]],
    problem: "Members sign up motivated, then drift away in weeks 2 to 4: progress is invisible and instructors are videos, so nobody notices when someone quits.",
    did: [
      "Labelled every number by source: a 14-person survey, published sources, or case assumptions.",
      "Rewards: daily streaks with a weekly streak freeze, FitPoints per verified workout, badges and tiers, a rewards store.",
      "Community Challenges: instructor-hosted 21-day challenges, squads of 5 to 8, squad leaderboards and shoutouts that reward consistency, not rank.",
      "Decision first: approve a limited Rewards test, and run the challenge pilot only if members return more often. Ask: 12 weeks of funding and one instructor's time.",
      "About 882 members per arm; advance at 15% or more relative lift with the 95% interval above zero."
    ],
    metrics: ["Primary: verified workouts on days 22 to 28", "Guardrails: class rating 4.5 or above, flat uninstalls, instructor workload, no overtraining flags (targets)"],
    feedback: ["A very good research document with a well-formatted PRD, though it leaned towards analytics; would have liked a prototype and more gamification detail."],
    peers: ["Reviewers praised the decision-first deck, the guardrails table and the honest labelling of which numbers came from 14 people."],
    learned: ["Add a Figma prototype; keep to 2 attachments; less jargon, more user validation, and a model of long-term reward cost."],
    files: [["PRD (PDF)", GH + "vitafit-fitstreak-prd/FitStreak_PRD_Varun_Kumar.pdf"], ["12-slide deck (PDF)", GH + "vitafit-fitstreak-prd/FitStreak_Presentation_Varun_Kumar.pdf"]],
    links: [["Loom walkthrough 1", "https://www.loom.com/share/a4d7e4a1a8394004b0514c9bcf2765aa"], ["Loom walkthrough 2", "https://www.loom.com/share/19b2fd47203f425fb1a5f3ae0445679f"]]
  },
  {
    id: "oyo", name: "OYO", co: "Travel", kind: "UX evaluation and redesign", when: "Oct 2026",
    title: "OYO: one fix for the guest who books and the owner who lists",
    score: 5, top: false,
    brief: "Pick a real digital product and a key user flow. Apply Nielsen's 10 usability heuristics and UX laws (Hick's, Fitts's, Jakob's) to evaluate it critically, like a PM or UX designer. Deliver a 5 to 7 slide deck with the flow, screenshots, at least 5 usability issues mapped to heuristics and laws, and recommendations, plus a 5-minute video.",
    rubric: [["Identification of usability issues", 20, 5], ["Application of heuristics and UX laws", 20, 5], ["Quality of recommendations", 20, 5], ["Presentation and communication", 20, 5], ["Product and user flow selection", 20, 5]],
    problem: "OYO's travellers and hotel owners lose trust at the same moment: when the app says things it can't back up, like a 'confirmed' room refused at the desk or a 'Welcome Aboard' listing that disappears.",
    did: [
      "Tested the owner flow hands-on in the live app with valid and deliberately invalid input (14 redacted screenshots).",
      "19 friction points (8 traveller, 11 owner), each with a Nielsen heuristic, NN/g severity (0 to 4) and an evidence label.",
      "Travellers: browse without login, totals with taxes on every card, rules before booking, honest confirmation status, refund date before cancelling.",
      "Owners: eligibility check on screen one, inline validation, no celebration until the listing is saved, an honest 'submitted for review' status.",
      "A 26-screen clickable prototype, P1 to P3 priorities and a validation plan with think-aloud tests then A/B tests."
    ],
    metrics: ["Traveller: search-to-booking conversion, check-in success, 90-day repeat booking, refund turnaround", "Owner: listing completion, listings live within 7 days, drop-off by step", "Guardrails: cancellation rate, support contacts per 100 bookings, KYC false-reject rate"],
    feedback: ["Most effort went into user research, which stood out; the laws were applied correctly.", "Wanted 2 attachments, a one-page current-versus-proposed summary, less text and more depth on solutions."],
    peers: ["Traced 19 friction points back to one root cause, 'the app says things it can't back up'.", "Testing the owner flow with junk addresses showed real gaps instead of guesses; the guest side rests mostly on reviews.", "The validation plan and limitations are close to professional standard."],
    learned: ["Lead with a one-page current-versus-proposed summary; test traveller screens directly; cover edge cases such as failed payments and KYC failures."],
    files: [["10-page deck (PDF)", GH + "case-studies-collection/OYO/OYO_UX_Evaluation_v3_10_Pages.pdf"], ["Detailed report (PDF)", GH + "case-studies-collection/OYO/OYO_UX_Evaluation_v3_Detailed_Report.pdf"]],
    links: [["Live 26-screen prototype", "https://oyo-varun-v3.netlify.app/"], ["Loom: overview", "https://www.loom.com/share/3367fa55e15549b79bb7bd8740b8b7c6"], ["Loom: prototype", "https://www.loom.com/share/c24c4fa6c69940acac5edeaab105b5de"]]
  },
  {
    id: "zepto", name: "Zepto", co: "Quick commerce", kind: "Growth strategy · team project", when: "Oct 2026",
    title: "Zepto: grow the basket without slowing Zepto down",
    score: 5, top: true, team: "Group assignment. I submitted and presented it for the team.",
    brief: "Group assignment: increase Zepto's average order value (AOV). Interview users, find the pain points behind small baskets, propose solutions tied to real needs, prioritise them with RICE, and explain it in a video.",
    rubric: [["Depth of interview insights", 20, 5], ["Relevance of solutions to user needs", 20, 5], ["Rigour in RICE scoring", 20, 5], ["Communication in the video", 20, 5], ["Clarity of problem and pain points", 20, 5]],
    problem: "Users open Zepto for one urgent item and leave once it is in the cart. Small, single-mission baskets cap AOV. Goal: raise AOV without hurting conversion, order frequency or the speed promise.",
    did: [
      "Survey of 10 quick-commerce users (directional), secondary research and 5 Whys.",
      "70% stop once they hit free delivery; 60% add filler only to cross it. The threshold works as a finish line. 50% would add items for a relevant bundle or reward.",
      "Three fixes at the three moments baskets stall: AI Shopkeeper (shop by intent in search), Smart Deal Shelf (before payment) and Zepto Surprise Box (after the free-delivery threshold).",
      "RICE ranked the Surprise Box first as a quick win; phased Now, Next, Later rollout with guardrails: protect frequency, keep small orders welcome, no dark patterns."
    ],
    metrics: ["North Star: AOV uplift of 15 to 20% (target)", "Supporting: attach rate, items per order, incremental margin", "Guardrails: conversion, time to pay, opt-out rate"],
    feedback: ["Very polished deck; problems identified from user feedback; out-of-the-box solutions and constant competitor comparison.", "Missing angle: Blinkit's high-value item launches, which lift AOV."],
    peers: ["Connected user research to real problems in the shopping journey and focused on AOV without hurting order frequency.", "Suggested putting percentages on the growth KPIs and starting with one MVP."],
    learned: ["Add a solution for high-value items; grow the survey beyond 10 people and re-score RICE with real data."],
    files: [["Submitted deck (PDF)", GH + "zepto-aov/Zepto_AOV_Deck_Varun_Kumar.pdf"], ["10-slide deck (PDF)", GH + "case-studies-collection/Zepto-AOV/Zepto_AOV_Varun_10_Slides.pdf"], ["16-slide detailed deck (PDF)", GH + "case-studies-collection/Zepto-AOV/Zepto_AOV_Varun_detailed_16_slide.pdf"]],
    links: [["Loom walkthrough", "https://www.loom.com/share/c400097ef5e64af4a2bd5c267bf121ce"]]
  },
  {
    id: "uber", name: "Uber", co: "Mobility", kind: "Discovery and product strategy", when: "Sep 2026",
    title: "Uber Find My Ride: solving the last-100-metre pickup problem",
    score: 5, top: true,
    brief: "Find My Ride: discover why riders and drivers struggle to meet at pickup, validate it with users, and propose a solution with metrics.",
    rubric: [],
    problem: "In Bengaluru malls, tech parks, airports and gated communities, a GPS pin cannot say 'which gate'. Riders wander, drivers call to ask 'where are you', and rides get cancelled after both sides have waited.",
    did: [
      "Anonymous survey (n=25) and 10 rider interviews; 5 riders re-interviewed after testing an early prototype.",
      "About 75% of surveyed riders wander looking for their ride; 100% phone the driver when lost; 80%+ say a suggested waiting spot would help.",
      "Insight: not only a GPS problem; a coordination gap sits alongside it, and both must be fixed together.",
      "Smart Pickup Spot, Compass and Proximity Guidance, and Verified Vehicle ID, ranked by impact, feasibility and root-cause fit.",
      "Bengaluru pilot: tech parks, then malls, then airports, each phase gated on fewer calls and cancellations."
    ],
    metrics: ["North Star: Pickup Success Rate", "Calls per pickup from about 1.8 to under 1.2; pickup cancellations from about 15% to under 9% (targets)", "Guardrails: driver idle time, safety at suggested spots, location-consent complaints"],
    feedback: ["Very high effort on user research and interviews; the visual-cue solution and metrics were impressive. Use less text and cleaner formatting."],
    peers: [],
    learned: ["Interview drivers, not only riders; expand the survey and run a treatment-versus-control pilot."],
    files: [["Case study (PDF, interviewee names removed)", GH + "uber-find-my-ride/Uber_Find_My_Ride.pdf"]],
    links: [["Loom walkthrough", "https://www.loom.com/share/da15d6cf9520446f9d7f0600e96c3930"]]
  },
  {
    id: "skillos", name: "SkillOS", co: "B2B SaaS", kind: "0-to-1 product strategy", when: "Sep 2026",
    title: "SkillOS: prove that training changed capability, not just completion",
    score: 4, top: false,
    brief: "B2B product strategy: define a 0-to-1 B2B SaaS product, its segment, buyer, wedge, land-and-expand motion and moat.",
    rubric: [],
    problem: "Companies spend heavily on training, but their learning systems log courses completed rather than skill. Leaders cannot tell whether people got better at their jobs, so the CFO cannot see a return on learning spend.",
    did: [
      "Scored segments: mid-market 33/45 versus enterprise 29 and startups 25. Target: knowledge-work firms with 1,000 to 5,000 employees.",
      "Buyer: Head of L&D or CHRO; validator: CFO. Three early interviews all asked for one CFO-ready number and fast HRIS integration.",
      "Measure, then Develop, then Predict: baseline assessment, training in the existing LMS, retest and a Capability Lift Report.",
      "Land and expand: a 90-day paid pilot on one role family; per-employee pricing in three tiers."
    ],
    metrics: ["North Star: verified capability gains per quarter", "Time to first baseline 30 days or less; pilot-to-annual conversion 60%+; net revenue retention 110%+ (targets)"],
    feedback: ["4/5 on land-and-expand, segmentation, market depth, focus and moat; the revised deck was good."],
    peers: [],
    learned: ["Run more interviews before scoring segments; sharpen the moat against the closest rival; show the pilot's ROI with a worked example."],
    files: [["Strategy deck (PDF, 5 slides)", GH + "skillos-b2b-strategy/SkillOS_Detailed_5slide.pdf"], ["Detailed strategy (PDF)", GH + "case-studies-collection/SkillOS/SkillOS_Detailed_PDF.pdf"], ["15-page deck (PDF)", GH + "case-studies-collection/SkillOS/SkillOS_PS_Presentation_Detailed.pdf"]],
    links: [["Loom walkthrough", "https://www.loom.com/share/7579cf7b74754560b0007a284a090b3d"]]
  },
  {
    id: "nykaa", name: "Nykaa", co: "Beauty e-commerce", kind: "UX teardown", when: "Sep 2026",
    title: "Nykaa: where a 4.7-star app still loses shoppers' trust",
    score: 5, top: true,
    brief: "User experience analysis: walk real user journeys in a consumer app, find where the experience is smooth or breaks, and back it with user conversations.",
    rubric: [],
    problem: "Nykaa's app rates 4.7 stars, yet shoppers still hesitate between finding a product and paying for it.",
    did: [
      "Walked real journeys end to end: first login and offers, finding a sunscreen for oily skin, ordering a face wash, plus discovery, content and post-purchase.",
      "Tagged every step as smooth, slow, confusing or frustrating; interviewed two contrasting shoppers.",
      "Contrasted the 4.7-star rating with long-form review sentiment of about 1.6 to 2.6 stars, pointing to delivery and support as bigger risks than the UI.",
      "Recommendations: one clear payable total before payment, simpler filters, coupon eligibility beside the cart total, fewer promotions while paying, review filters by concern."
    ],
    metrics: ["The mentor noted the recommendations were not tied to product metrics; that is my next step."],
    feedback: ["Strong AI-assisted deck and presentation, breadth and depth of journeys, clear smooth-to-frustrating step cards and multiple user perspectives. Keep the video under 5 minutes and tie ideas to core metrics."],
    peers: [],
    learned: ["Keep the walkthrough under 5 minutes; tie each recommendation to a core metric."],
    files: [["UX analysis deck (PDF)", GH + "case-studies-collection/Nykaa/Nykaa_UX_Analysis_Final_PPT.pdf"], ["User journey report (PDF)", GH + "case-studies-collection/Nykaa/Nykaa_User_Journey_Detailed.pdf"]],
    links: [["Loom walkthrough", "https://www.loom.com/share/fa1a2644bd7c4e9aa8ec3f197caac644"]]
  },
  {
    id: "feedback-workflow", name: "Feedback workflow", co: "AI automation", kind: "n8n workflow with an LLM", when: "Dec 2026",
    title: "Customer Feedback Summary Workflow",
    score: null, rating: "Outstanding", status: "Rated Outstanding by the mentor (no numeric score)", top: false,
    brief: "Build a workflow that reads customer feedback from a Google Sheet and sends a weekly summary to Slack or email, with LLM classification, aggregation and a privacy guardrail.",
    rubric: [["Workflow setup and automation", 25], ["LLM processing and feedback classification", 25], ["Aggregation, summary and privacy guardrail", 25], ["Evaluation, accuracy and deliverables", 25]],
    problem: "Teams collect feedback from app reviews, surveys and support emails but rarely read all of it every week, so urgent issues sit next to praise and get missed.",
    did: ["n8n workflow that reads 40 feedback rows from Google Sheets every Monday at 9 AM IST, or on demand.", "Privacy guardrail runs before any AI step: names, emails and phone numbers are masked.", "An LLM labels each row with theme, sentiment and severity as strict JSON; counts by theme are done in code.", "Emails the product team a top-3 summary with a checked quote and an action for each theme.", "Accuracy: 87% on 15 rows, with labels AI-drafted and checked by hand."],
    metrics: ["Label accuracy against hand-checked rows", "High-severity items flagged in the same week"], feedback: ["Outstanding submission. It had all the details I was looking for (how it's built, workflows, guardrails, etc.)."], peers: [], learned: [],
    files: [["Workflow JSON, sample data and README", "https://github.com/varunkumar1989/pm-portfolio/tree/main/customer-feedback-workflow"]], links: []
  }
];

// To add a new project or tool: copy one line below, change name, what, tag and links, and save.
// The first link opens when someone clicks the card. A "More projects coming soon" card always shows last.
const BUILDS = [
  { name: "WorkRadar", what: "AI work-prioritisation dashboard for managers. Fixed rules rank the work; AI writes only a checked morning brief.", tag: "Airtribe · 5/5 · Top submission", links: [["Live app", "https://work-radar-jxzu.vercel.app/work-radar-v2/"], ["Code", "https://github.com/varunkumar1989/Work-radar"], ["Case study", "#workradar"]] },
  { name: "ThikanawithAI", what: "Trip-to-stay recommender: describe a trip in English or Hinglish and get a scored, explained shortlist of stays. Rules rank, you decide.", tag: "Personal build", links: [["Live app", "https://thikana-phi.vercel.app"], ["Code", "https://github.com/varunkumar1989/Thikana"]] },
  { name: "Split with friends", what: "Group-trip expense splitter in rupees: share one link, log expenses in seconds and see the fewest payments to settle up. No sign-up, built for phones, with a full PRD.", tag: "Personal build · Dec 2026", links: [["Live app", "https://split-bill-two-alpha.vercel.app"], ["PRD", "https://github.com/varunkumar1989/Split-Bill/blob/main/docs/PRD.md"], ["Code", "https://github.com/varunkumar1989/Split-Bill"]] },
    { name: "PM Master Handbook", what: "Interactive PM study system: 12 modules, 29 frameworks, 106 interview questions and a 444-page PDF, built from Markdown with a Python build script.", tag: "Personal build · Nov 2026", links: [["Live site", "https://pm-master-handbook-varun.netlify.app"]] },
  { name: "SkillNavora", what: "AI learning business I'm founding: WhatsApp enquiry assistant on a structured knowledge base, and the website's information architecture.", tag: "Founder · pre-launch", links: [["Website", "https://skillnavora.in"]] },
  { name: "AI-First Data Engineer Handbooks", what: "Learning library I curated: two paths (AI-First Data Engineer and GenAI Launchpad) covering SQL, Power BI, Python, ML, RAG, agents and evaluation, with practice links.", tag: "Learning library", links: [["Handbooks", "https://github.com/varunkumar1989/Gpt-handbook-DSA"]] },
  { name: "Customer feedback workflow", what: "n8n workflow that masks personal details, classifies feedback with an LLM and emails a weekly top-3 summary. 87% label accuracy on a checked sample.", tag: "Airtribe · Rated Outstanding by mentor", links: [["Details", "#feedback-workflow"]] }
];

const MORE = [
  { name: "Snapdeal Promise", what: "Win on reliability, not the lowest price: one 'what you see is what you get' promise kept at four moments, a Seller Truth Score and a gated plan.", tag: "Product rescue", links: [["7-page case study (PDF)", GH + "snapdeal-promise/Snapdeal_Promise_7_Pages_Varun_Kumar.pdf"]] },
  { name: "Zomato customer and partner UX", what: "Itemised, transparent bill for customers and inline document checks for restaurant partners, with a correction log for every claim.", tag: "UX evaluation", links: [["Prototype", "https://zomato-varun.netlify.app/"], ["Deck (PDF)", GH + "deployed-resume-site/resume-site/case-studies/zomato/Zomato_UX_10_Slides_Varun_Kumar.pdf"]] },
  { name: "Slack channel creation", what: "One consistent channel-creation flow across desktop, web and iOS, with clearer visibility choices and recoverable mistakes.", tag: "B2B UX", links: [["7-page deck (PDF)", GH + "case-studies-collection/Slack/channel-flow-lab/Slack_Channel_Creation_UX_7_Pages.pdf"], ["37-page report (PDF)", GH + "case-studies-collection/Slack/channel-flow-lab/Slack_UX_Detailed_Report_37_Pages.pdf"]] },
  { name: "Noon UAE first-time buyer", what: "Heuristic evaluation from sign-up to a blocked checkout: 7 findings and 6 redesign directions.", tag: "UX evaluation", links: [["16-page report (PDF)", GH + "case-studies-collection/Noon/Noon_UAE_UX_Heuristic_Evaluation.pdf"]] },
  { name: "Klook multi-option booking", what: "A step-by-step wizard, larger tap targets and clear error recovery for a speedboat booking flow.", tag: "UX evaluation", links: [["8-slide deck (PDF)", GH + "case-studies-collection/Klook/Klook_UX_Evaluation_Redesign.pdf"]] },
  { name: "Hike campus coordination", what: "Reframed messaging as coordination: a clubs and events layer that works alongside WhatsApp, with a 90-day campus pilot.", tag: "Product rescue", links: [["Prototype", "https://varun-resume-pm.netlify.app/work/hike/"]] },
  { name: "BYJU'S: prove learning first", what: "A diagnostic-led Class 7 maths restart with transparent pricing, validated over one quarter.", tag: "Product rescue", links: [["Case study", "https://varun-resume-pm.netlify.app/projects/byjus/"]] },
  { name: "Koo: questions that get answered", what: "Not a Twitter for India: a Kannada crop Q&A community for farmers, measured by answered questions and return visits.", tag: "Product rescue", links: [["Case study", "https://varun-resume-pm.netlify.app/projects/koo/"]] },
  { name: "LimeRoad: improve and integrate", what: "Fix fashion returns and fit first, then connect to V-Mart stock; scale only if fit and return metrics hold.", tag: "Product rescue", links: [["Case study", "https://varun-resume-pm.netlify.app/projects/limeroad/"]] },
  { name: "Ravi's first SIP and Meena's Tatkal ticket", what: "Two persona-led design sprints: a first ₹500 SIP and a Tatkal booking that survives a failed payment.", tag: "Fintech and rail UX", links: [["Prototypes", "https://ravi-meena.netlify.app/"]] }
];

const JOBS = [
  { org: "American Express", when: "July 2015 to present · Gurugram", roles: [
    ["Lead Account Analyst, Global New Accounts · Dec 2025 to present", "Leads root cause analysis on recurring customer issues, forecasts call and chat volumes for staffing, drives automation projects, owns chat and call flows, and trains teams on process changes. Works on AML reviews, fraud risk assessments and time-sensitive verification."],
    ["Analyst, Operations (Canada and US markets) · Nov 2018 to Dec 2025", "Worked with the GBI team on the American Express Canada website: requirements gathering, process mapping, gap analysis, user stories, BRDs and stakeholder management."],
    ["Analyst, Chat Operations (US market) · Jul 2015 to Nov 2018", "Supported US card members through chat and complaint resolution, and monitored chat volumes, trends and exceptions across calling, chat and back-office teams."]
  ]},
  { org: "FIS Global (Vodafone UK account)", when: "About 9 months [DATES: TODO] · Gurugram", roles: [["Senior Associate", "Handled customer calls, chats and back-office support for UK telecom customers."]] },
  { org: "iEnergizer", when: "About 4 years [DATES: TODO]", roles: [["Customer Service Specialist", "Handled customer chats for service requests and upselling."]] }
];

const SKILLS = [
  ["Product", "Discovery, user research, personas, JTBD, UX teardowns, PRDs and user stories, RICE, roadmaps, launch, growth loops, monetisation, prototyping"],
  ["Business analysis", "Requirements, process mapping, gap analysis, 5 Whys root cause analysis, BRDs, stakeholder and change management"],
  ["Analytics", "North Star and KPI trees, guardrails, funnel and cohort analysis, A/B test design, opportunity sizing, volume forecasting"],
  ["Data", "SQL, Python, Advanced Excel, Power BI, Mixpanel, AI-assisted analysis"],
  ["AI", "LLMs, RAG, agentic AI, prompt design, AI evaluation, n8n automation, vibe coding with Claude Code"],
  ["Tools", "Figma, Jira, Confluence, Notion, Miro, Claude Code, ChatGPT, Codex, Vercel, Netlify, GitHub"]
];

// Skills page. Sources: his Oct 2026 resume site, one-page resumes, Airtribe projects, his builds and Amex roles.
const TOPSKILLS = ["Product discovery", "PRDs and user stories", "RICE and ICE prioritisation", "Roadmapping", "Requirements gathering", "Process mapping", "Root cause analysis (5 Whys)", "Stakeholder management", "Funnel analysis", "A/B test design", "SQL", "Agentic AI"];
const SKILLSET = [
  ["Product Management", "What I use to find the right problem and ship the right thing.", ["Product discovery", "User research and interviews", "Personas and segmentation", "Jobs to be done (JTBD)", "UX teardowns", "Heuristic evaluation", "PRDs and user stories", "RICE and ICE prioritisation", "Roadmapping", "MVP scoping", "Product launch", "Go-to-market (GTM)", "Growth loops and monetisation", "Clickable prototypes", "Working with design teams", "PM communication"]],
  ["Business Analysis", "What I have done for 11+ years with operations and tech teams.", ["Requirements gathering", "Process mapping", "Gap analysis", "Root cause analysis (5 Whys)", "BRDs", "User stories", "Stakeholder management", "Change management", "Training teams on process changes"]],
  ["Analytics And Metrics", "How I measure whether a product is working.", ["North Star and KPI trees", "Guardrail metrics", "Funnel analysis", "Cohort and retention analysis", "A/B test design", "Opportunity sizing", "Volume forecasting", "Capacity planning"]],
  ["Data", "The tools I use to work with numbers.", ["SQL", "Python", "Advanced Excel", "Google Sheets", "Power BI", "Mixpanel", "AI-assisted analysis", "Machine learning (learning now)"]],
  ["AI And Automation", "What I learned at Airtribe and use in my own builds.", ["AI foundations", "LLMs", "RAG", "Agentic AI", "Prompt engineering", "AI evaluation and guardrails", "Tech 101 and system design basics", "Vibe coding", "n8n workflow automation"]],
  ["Tools", "What I work in day to day.", ["Figma", "Jira", "Confluence", "Notion", "Miro", "Claude Code", "ChatGPT", "Codex", "Lovable", "Wispr Flow", "GitHub", "Vercel", "Netlify"]],
  ["Beyond Product", "Skills that help me think about growth and storytelling.", ["Sales", "Social media marketing", "Video editing"]],
  ["Domain", "Where my experience comes from.", ["Fintech and card operations", "Global New Accounts", "AML reviews", "Fraud risk assessment", "Time-sensitive verification", "Chat and call flow design", "Complaint resolution", "Telecom customer support"]]
];

const EDU = [
  ["AI-First Product Management", "Airtribe · Cohort 43 · 2026 · 11 mentor-scored projects, 9 scored 5/5"],
  ["Data Analytics program", "SQL, Python, Advanced Excel, Power BI; machine learning in progress"],
  ["Bachelor of Computer Applications (BCA)", "Sikkim Manipal University · 2008 to 2011"],
  ["Class 12", "Bihar School Examination Board (BSEB)"]
];

// Documents, copied from the Documents section of varun-resume-pm.netlify.app (Dec 28 2026).
const DOCS = [["Zepto: Increasing Average Order Value", "https://varun-resume-pm.netlify.app/projects/zepto/index.html", [["PDF", "Case study", "13 pp", "https://varun-resume-pm.netlify.app/case-studies/Zepto_AOV.pdf"], ["PDF", "Final assignment (detailed)", "16 pp", "https://varun-resume-pm.netlify.app/case-studies/Zepto_AOV_Assignment_Varun_Kumar.pdf"], ["PDF", "Presentation deck", "10 pp", "https://varun-resume-pm.netlify.app/case-studies/Zepto_AOV_Varun_Kumar_10_Slides.pdf"]]], ["Uber: Find My Ride", "https://varun-resume-pm.netlify.app/projects/uber/index.html", [["PDF", "Case study", "5 pp", "https://varun-resume-pm.netlify.app/case-studies/Uber_Find_My_Ride.pdf"], ["PDF", "Detailed case study", "16 pp", "https://varun-resume-pm.netlify.app/case-studies/Uber_Find_My_Ride_Detailed.pdf"]]], ["Nykaa: User Experience Teardown", "https://varun-resume-pm.netlify.app/projects/nykaa/index.html", [["PDF", "Case study", "12 pp", "https://varun-resume-pm.netlify.app/case-studies/Nykaa_UX_Analysis.pdf"], ["PDF", "Panel presentation", "7 pp", "https://varun-resume-pm.netlify.app/case-studies/Nykaa_UX_Teardown_7_Slides.pdf"]]], ["SkillOS: Workforce Capability Platform", "https://varun-resume-pm.netlify.app/projects/skillos/index.html", [["PDF", "Case study", "15 pp", "https://varun-resume-pm.netlify.app/case-studies/SkillOS_Product_Strategy.pdf"], ["PDF", "Detailed presentation", "15 pp", "https://varun-resume-pm.netlify.app/case-studies/SkillOS_Detailed_Presentation.pdf"]]], ["Noon UAE: First-Time Buyer Journey", "https://varun-resume-pm.netlify.app/projects/noon/index.html", [["PDF", "UX heuristic evaluation (final)", "16 pp", "https://varun-resume-pm.netlify.app/work/noon/Noon_UAE_UX_Heuristic_Evaluation.pdf"]]], ["Klook: Booking a Multi-Option Trip", "https://varun-resume-pm.netlify.app/projects/klook/index.html", [["PDF", "UX evaluation and redesign (final)", "8 pp", "https://varun-resume-pm.netlify.app/work/klook/Klook_UX_Evaluation_Redesign.pdf"]]], ["OYO: Two Journeys, Guest and Owner", "https://varun-resume-pm.netlify.app/projects/oyo/index.html", [["PDF", "10-page deck (final)", "10 pp", "https://varun-resume-pm.netlify.app/work/oyo/OYO_UX_Evaluation_v3_10_Pages.pdf"], ["PDF", "Detailed report (final)", "23 pp", "https://varun-resume-pm.netlify.app/work/oyo/OYO_UX_Evaluation_v3_Detailed_Report.pdf"], ["PDF", "Earlier 9-page brief", "9 pp", "https://varun-resume-pm.netlify.app/work/oyo-app/OYO_UX_Evaluation_9_Pages_Varun_Kumar.pdf"], ["PDF", "Earlier detailed report", "19 pp", "https://varun-resume-pm.netlify.app/work/oyo-app/OYO_UX_Detailed_Report_Varun_Kumar.pdf"], ["Prototype", "Interactive case study", "", "https://varun-resume-pm.netlify.app/work/oyo/index.html"], ["Prototype", "10-page interactive (v3)", "", "https://varun-resume-pm.netlify.app/work/oyo-v3/index.html"], ["Prototype", "Booking & listing prototype", "", "https://varun-resume-pm.netlify.app/work/oyo-app/index.html"], ["Live", "oyo-varun-v3.netlify.app", "", "https://oyo-varun-v3.netlify.app/"], ["Artifact", "Claude artifact: OYO Two Journeys", "", "https://claude.ai/artifact/X16m61bmq12RqtwcoXgvqB"]]], ["Zomato: Customer and Restaurant Partner UX", "https://varun-resume-pm.netlify.app/projects/zomato/index.html", [["PDF", "10-slide evaluation (final)", "10 pp", "https://varun-resume-pm.netlify.app/work/zomato/Zomato_UX_10_Slides_Varun_Kumar.pdf"], ["PDF", "Detailed report (final)", "19 pp", "https://varun-resume-pm.netlify.app/work/zomato/Zomato_UX_Detailed_Report_Varun_Kumar.pdf"], ["Prototype", "Customer & partner prototype", "", "https://varun-resume-pm.netlify.app/work/zomato/index.html"], ["Live", "zomato-varun.netlify.app (earlier version)", "", "https://zomato-varun.netlify.app/"]]], ["Zomato: Funnel and Retention Analysis", "", [["PDF", "Case study brief", "", "https://varun-resume-pm.netlify.app/work/zomato-funnel/Zomato_Funnel_Retention_Brief.pdf"], ["PDF", "Detailed report", "", "https://varun-resume-pm.netlify.app/work/zomato-funnel/Zomato_Funnel_Retention_Detailed.pdf"]]], ["Slack: Improving Channel Creation", "https://varun-resume-pm.netlify.app/projects/slack/index.html", [["PDF", "7-page brief (final)", "7 pp", "https://varun-resume-pm.netlify.app/work/slack/Slack_Channel_Creation_UX_7_Pages.pdf"], ["PDF", "Detailed report (final)", "37 pp", "https://varun-resume-pm.netlify.app/work/slack/Slack_UX_Detailed_Report_37_Pages.pdf"], ["Prototype", "Channel creation prototype", "", "https://varun-resume-pm.netlify.app/work/slack/index.html"]]], ["Snapdeal: Win on Reliability, Not Lowest Price", "https://varun-resume-pm.netlify.app/projects/snapdeal/index.html", [["PDF", "7-page brief", "7 pp", "https://varun-resume-pm.netlify.app/work/snapdeal/Snapdeal_Promise_7_Pages_Varun_Kumar.pdf"], ["PDF", "Detailed report", "40 pp", "https://varun-resume-pm.netlify.app/work/snapdeal/Snapdeal_Promise_Detailed_40_Pages_Varun_Kumar.pdf"], ["PDF", "Product rescue plan", "5 pp", "https://varun-resume-pm.netlify.app/work/snapdeal/Snapdeal_Product_Rescue_5_Pages_Varun_Kumar.pdf"], ["PDF", "Supporting analysis", "12 pp", "https://varun-resume-pm.netlify.app/work/snapdeal/Snapdeal_Product_Rescue_Supporting_Analysis_Varun_Kumar.pdf"], ["Prototype", "Interactive deck", "", "https://varun-resume-pm.netlify.app/work/snapdeal/index.html"], ["Prototype", "Prototype", "", "https://varun-resume-pm.netlify.app/work/snapdeal/prototype.html"]]], ["Hike: Fix Campus Coordination", "https://varun-resume-pm.netlify.app/projects/hike/index.html", [["PDF", "Product rescue plan", "5 pp", "https://varun-resume-pm.netlify.app/work/reports/hike/Hike_Product_Rescue_5_Pages_Varun_Kumar.pdf"], ["PDF", "Supporting analysis", "11 pp", "https://varun-resume-pm.netlify.app/work/reports/hike/Hike_Product_Rescue_Supporting_Analysis_Varun_Kumar.pdf"], ["Prototype", "Campus prototype", "", "https://varun-resume-pm.netlify.app/work/hike/index.html"]]], ["BYJU'S: Prove Learning First", "https://varun-resume-pm.netlify.app/projects/byjus/index.html", [["PDF", "Product rescue plan", "5 pp", "https://varun-resume-pm.netlify.app/work/reports/byjus/BYJUS_Product_Rescue_5_Pages_Varun_Kumar.pdf"], ["PDF", "Supporting analysis", "12 pp", "https://varun-resume-pm.netlify.app/work/reports/byjus/BYJUS_Product_Rescue_Supporting_Analysis_Varun_Kumar.pdf"]]], ["Koo: A Place Where Questions Get Answered", "https://varun-resume-pm.netlify.app/projects/koo/index.html", [["PDF", "Product rescue plan", "5 pp", "https://varun-resume-pm.netlify.app/work/reports/koo/Koo_Product_Rescue_5_Pages_Varun_Kumar.pdf"], ["PDF", "Supporting analysis", "11 pp", "https://varun-resume-pm.netlify.app/work/reports/koo/Koo_Product_Rescue_Supporting_Analysis_Varun_Kumar.pdf"]]], ["LimeRoad: Improve and Integrate, Don't Relaunch", "https://varun-resume-pm.netlify.app/projects/limeroad/index.html", [["PDF", "Product rescue plan", "5 pp", "https://varun-resume-pm.netlify.app/work/reports/limeroad/LimeRoad_Product_Rescue_5_Pages_Varun_Kumar.pdf"], ["PDF", "Supporting analysis", "11 pp", "https://varun-resume-pm.netlify.app/work/reports/limeroad/LimeRoad_Product_Rescue_Supporting_Analysis_Varun_Kumar.pdf"]]], ["Ravi's First SIP and Meena's Tatkal Ticket", "https://varun-resume-pm.netlify.app/projects/ravi-meena/index.html", [["Prototype", "Both prototypes", "", "https://varun-resume-pm.netlify.app/work/ravi-meena/index.html"], ["Prototype", "Ravi's first SIP", "", "https://varun-resume-pm.netlify.app/work/ravi-sip/index.html"], ["Prototype", "Meena's Tatkal ticket", "", "https://varun-resume-pm.netlify.app/work/meena-tatkal/index.html"], ["Live", "ravi-meena.netlify.app", "", "https://ravi-meena.netlify.app/"]]]];
const ARTS = [["Zomato", [["Artifact", "Customer & Partner Prototype", "", "https://claude.ai/artifact/NL8yiaHhdPBHo8Gx5SPfBL"], ["Artifact", "Flow Case Study", "", "https://claude.ai/artifact/GQAmKHgKsu1PChwp24CcMY"], ["Artifact", "UX Evaluation", "", "https://claude.ai/artifact/4tWSkwPvATYBeSuX7fBeac"], ["Artifact", "Cost Clarity Prototype", "", "https://claude.ai/artifact/LZFRGCjzbMPvzdSwTmTJyj"]]], ["OYO", [["Artifact", "Two Journeys", "", "https://claude.ai/artifact/X16m61bmq12RqtwcoXgvqB"], ["Artifact", "Journeys v3", "", "https://claude.ai/artifact/GmZ4yAiPZKHGvhjAvpmEGD"], ["Artifact", "Booking & Listing Prototype", "", "https://claude.ai/artifact/Q6QratWmqF4DymaNvhp2Vm"], ["Artifact", "Guest & Owner Journeys", "", "https://claude.ai/artifact/89oZ9KBQGDBgfgYx8vY2Ej"], ["Artifact", "Listing UX Audit", "", "https://claude.ai/artifact/Fu7d9Z2BQMbBy2K7f956uH"]]], ["Noon UAE", [["Artifact", "Heuristic Evaluation", "", "https://claude.ai/artifact/WnJNSE1AYzAQHhnBinYGzt"]]], ["Klook", [["Artifact", "UX Evaluation", "", "https://claude.ai/artifact/NgvkYSWfS4hdnmYe1kjYhf"]]], ["Slack", [["Artifact", "Onboarding UX Audit", "", "https://claude.ai/artifact/6opkweHAf8ZHoMTcuYQWQQ"], ["Artifact", "Channel Flow Lab", "", "https://claude.ai/artifact/5C6J3f9tkuNsRa1DzTHA9W"]]], ["Snapdeal", [["Artifact", "Submission", "", "https://claude.ai/artifact/22wDi6a2J7Ezz9aShRGExv"], ["Artifact", "Promise", "", "https://claude.ai/artifact/WWHmvUAmoEh8kUbzgVroDd"], ["Artifact", "Promise Deck", "", "https://claude.ai/artifact/165AaeHDzRGgv7X3hoEddA"], ["Artifact", "Product Rescue Deck", "", "https://claude.ai/artifact/UrzFJ7Bb2o8aEnU5zuHaWo"], ["Artifact", "Verified Value Prototype", "", "https://claude.ai/artifact/5qGewHRYJoWc5WnabMfsp4"], ["Artifact", "Jaisa Dikha Prototype", "", "https://claude.ai/artifact/NgVj1hzjw6SLjYneCohAiQ"]]], ["Hike", [["Artifact", "Campus Prototype", "", "https://claude.ai/artifact/H5m1PfnwNdBC2mejgUboAz"]]], ["Ravi & Meena", [["Artifact", "Both Prototypes", "", "https://claude.ai/artifact/2w4JAjPQP3aG5RoKatLUzd"], ["Artifact", "Ravi's First SIP", "", "https://claude.ai/artifact/P81Sr8spcgg9GJ3fdHa4cV"], ["Artifact", "Meena's Tatkal", "", "https://claude.ai/artifact/YY3u6Q7XtSVMQUye8MvLmJ"]]], ["Portfolio", [["Artifact", "Portfolio (all case studies)", "", "https://claude.ai/artifact/XUssueQ899jEe56RcGKax8"], ["Artifact", "Oct 26 Tracker (all PDFs)", "", "https://claude.ai/artifact/RgUpQiUmBigLqYnhB3nVyz"]]]];

// From the Netlify site (Oct 2026 version, which Varun confirmed): how he works and his programs.
const HOWSTEPS = [
  ["Research", "Walk the live product, talk to users and check market data."],
  ["Diagnose", "Map issues to heuristics and UX laws; find the root cause with 5 Whys."],
  ["Design", "Redesign the flow and build a clickable prototype."],
  ["Measure", "Rank with RICE, set a North Star and guardrails, plan the roadmap."]
];
const PROGRAMS = [
  ["AI Product Management", "Airtribe AI-First Product Management, Cohort 43, 2026. End-to-end product craft with an AI-first lens.", ["UX and design collaboration", "PM communication", "Analytics and metrics", "Launch", "Growth and monetisation", "Tech 101 and system design", "LLMs", "RAG", "AI foundations", "Vibe coding", "Agentic AI"]],
  ["Data Analytics", "Hands-on analysis from query to dashboard.", ["SQL", "Python", "Advanced Excel", "Power BI", "AI-assisted analysis", "Machine learning (in progress)"]],
  ["Beyond Product", "Skills that help me think about growth and storytelling.", ["Sales", "Social media marketing", "Video editing"]]
];
const RESUME_POINTS = [
  "15+ years in operations and analytics, 11+ at American Express",
  "Lead Account Analyst, Global New Accounts: root cause analysis, volume forecasting, chat and call flows, automation",
  "Requirements, process maps, gap analysis, user stories and BRDs with the GBI team for the Canada website",
  "Airtribe AI-First Product Management: 9 of 11 mentor-scored projects scored 5/5, 7 marked Top Submission, in a cohort of about 100 to 120 learners",
  "AI builds: WorkRadar, ThikanawithAI, Split with friends and a customer feedback workflow in n8n"
];

// Link fixes, Dec 28 2026. The live Netlify site lost its sub-pages and most PDFs, and the
// Claude artifacts sit in another account, so visitors could not open them. Each old link
// points to a working copy (hosted on this site under cs/, or a public site), or to null,
// which shows as "Available on request".
const NL = "https://varun-resume-pm.netlify.app/", CA = "https://claude.ai/artifact/";
const FIX = {
  [NL + "case-studies/Zepto_AOV.pdf"]: null,
  [NL + "case-studies/Zepto_AOV_Assignment_Varun_Kumar.pdf"]: "cs/zepto/Zepto_AOV_Varun_detailed_16_slide.pdf",
  [NL + "case-studies/Zepto_AOV_Varun_Kumar_10_Slides.pdf"]: "cs/zepto/Zepto_AOV_Varun_10_Slides.pdf",
  [NL + "case-studies/Uber_Find_My_Ride.pdf"]: "cs/uber/Uber_Find_My_Ride_Case_Study_5_Page.pdf",
  [NL + "case-studies/Uber_Find_My_Ride_Detailed.pdf"]: null,
  [NL + "case-studies/Nykaa_UX_Analysis.pdf"]: null,
  [NL + "case-studies/Nykaa_UX_Teardown_7_Slides.pdf"]: "cs/nykaa/Nykaa_UX_Analysis_Final_PPT.pdf",
  [NL + "case-studies/SkillOS_Product_Strategy.pdf"]: null,
  [NL + "case-studies/SkillOS_Detailed_Presentation.pdf"]: "cs/skillos/SkillOS_PS_Presentation_Detailed.pdf",
  [NL + "work/noon/Noon_UAE_UX_Heuristic_Evaluation.pdf"]: "cs/noon/Noon_UAE_UX_Heuristic_Evaluation.pdf",
  [NL + "work/klook/Klook_UX_Evaluation_Redesign.pdf"]: "cs/klook/Klook_UX_Evaluation_Redesign.pdf",
  [NL + "work/oyo/OYO_UX_Evaluation_v3_10_Pages.pdf"]: "cs/oyo/OYO_UX_Evaluation_v3_10_Pages.pdf",
  [NL + "work/oyo/OYO_UX_Evaluation_v3_Detailed_Report.pdf"]: "cs/oyo/OYO_UX_Evaluation_v3_Detailed_Report.pdf",
  [NL + "work/oyo-app/OYO_UX_Evaluation_9_Pages_Varun_Kumar.pdf"]: null,
  [NL + "work/oyo-app/OYO_UX_Detailed_Report_Varun_Kumar.pdf"]: null,
  [NL + "work/oyo/index.html"]: "cs/oyo/",
  [NL + "work/oyo-v3/index.html"]: "https://oyo-varun-v3.netlify.app/",
  [NL + "work/oyo-app/index.html"]: "cs/oyo-booking/",
  [NL + "work/zomato/Zomato_UX_10_Slides_Varun_Kumar.pdf"]: "cs/zomato/Zomato_UX_10_Slides_Varun_Kumar.pdf",
  [NL + "work/zomato/Zomato_UX_Detailed_Report_Varun_Kumar.pdf"]: "cs/zomato/Zomato_UX_Detailed_Report_Varun_Kumar.pdf",
  [NL + "work/zomato/index.html"]: "cs/zomato/",
  [NL + "work/zomato-funnel/Zomato_Funnel_Retention_Brief.pdf"]: GH + "zomato-funnel-retention/Zomato_Funnel_Retention_Brief.pdf",
  [NL + "work/zomato-funnel/Zomato_Funnel_Retention_Detailed.pdf"]: GH + "zomato-funnel-retention/Zomato_Funnel_Retention_Detailed.pdf",
  [NL + "work/slack/Slack_Channel_Creation_UX_7_Pages.pdf"]: "cs/slack-channel/Slack_Channel_Creation_UX_7_Pages.pdf",
  [NL + "work/slack/Slack_UX_Detailed_Report_37_Pages.pdf"]: "cs/slack-channel/Slack_UX_Detailed_Report_37_Pages.pdf",
  [NL + "work/slack/index.html"]: "cs/slack-channel/",
  [NL + "work/snapdeal/Snapdeal_Promise_7_Pages_Varun_Kumar.pdf"]: "cs/snapdeal/Snapdeal_Promise_7_Pages_Varun_Kumar.pdf",
  [NL + "work/ravi-meena/index.html"]: "https://ravi-meena.netlify.app/",
  [NL + "work/ravi-sip/index.html"]: "https://ravi-meena.netlify.app/",
  [NL + "work/meena-tatkal/index.html"]: "https://ravi-meena.netlify.app/",
  [NL + "projects/zepto/index.html"]: "cs/zepto/", [NL + "projects/uber/index.html"]: "cs/uber/",
  [NL + "projects/nykaa/index.html"]: "cs/nykaa/", [NL + "projects/skillos/index.html"]: "cs/skillos/",
  [NL + "projects/noon/index.html"]: "cs/noon/", [NL + "projects/klook/index.html"]: "cs/klook/",
  [NL + "projects/oyo/index.html"]: "cs/oyo/", [NL + "projects/zomato/index.html"]: "cs/zomato/",
  [NL + "projects/slack/index.html"]: "cs/slack-channel/",
  [CA + "X16m61bmq12RqtwcoXgvqB"]: "cs/oyo/", [CA + "GmZ4yAiPZKHGvhjAvpmEGD"]: "https://oyo-varun-v3.netlify.app/",
  [CA + "Q6QratWmqF4DymaNvhp2Vm"]: "cs/oyo-booking/", [CA + "NL8yiaHhdPBHo8Gx5SPfBL"]: "cs/zomato/",
  [CA + "4tWSkwPvATYBeSuX7fBeac"]: "https://zomato-varun.netlify.app/", [CA + "WnJNSE1AYzAQHhnBinYGzt"]: "cs/noon/",
  [CA + "NgvkYSWfS4hdnmYe1kjYhf"]: "cs/klook/", [CA + "5C6J3f9tkuNsRa1DzTHA9W"]: "cs/slack-channel/",
  [CA + "6opkweHAf8ZHoMTcuYQWQQ"]: "cs/slack-onboarding/", [CA + "2w4JAjPQP3aG5RoKatLUzd"]: "https://ravi-meena.netlify.app/",
  [CA + "P81Sr8spcgg9GJ3fdHa4cV"]: "https://ravi-meena.netlify.app/", [CA + "YY3u6Q7XtSVMQUye8MvLmJ"]: "https://ravi-meena.netlify.app/"
};
// Any other Netlify sub-page or Claude artifact is not public right now.
const fixU = u => u in FIX ? FIX[u] : (u.startsWith(NL + "projects/") || u.startsWith(NL + "work/") || u.startsWith(NL + "case-studies/") || u.startsWith(CA)) ? null : u;
[...AIRTRIBE, ...MORE, ...BUILDS].forEach(x => x.links = x.links.map(([t, u]) => [t, fixU(u)]));
DOCS.forEach(g => { g[1] = g[1] && fixU(g[1]); g[2].forEach(l => l[3] = fixU(l[3])); });
ARTS.forEach(g => g[1].forEach(l => l[3] = fixU(l[3])));
// Better first links for the independent case studies, now that copies are hosted here.
const firstLink = { "Zomato customer and partner UX": ["Interactive prototype", "cs/zomato/"], "Slack channel creation": ["Prototype", "cs/slack-channel/"], "Noon UAE first-time buyer": ["Case study", "cs/noon/"], "Klook multi-option booking": ["Case study", "cs/klook/"] };
MORE.forEach(m => { if (firstLink[m.name]) m.links.unshift(firstLink[m.name]); });
