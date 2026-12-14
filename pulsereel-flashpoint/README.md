# PulseReel Flashpoint: telling a mobilizing rumour apart from an ordinary viral reel

> **Airtribe AI-First Product Management · December 2026 · Mentor score: pending**
> Type: PRD · Solo

## Problem
PulseReel, a fictional short-video app for 60M young Indian users, ranks for engagement, so it cannot tell a harmless meme from an unverified claim that is mobilizing people. In the case incident one reel became a nationwide protest in 72 hours with no early signal, owner or "unconfirmed" label. The problem is unverified claims outrunning verification, not protest itself.

## Research
- Regulation: the PRD cites India's February 2026 IT Rules amendments (3 hours to act on lawful orders; grievances within 36 hours).
- Friction works: Twitter's "read before you retweet" prompt (40% more article opens) and WhatsApp's forwarding limit (70% fewer highly forwarded messages), as reported by TechCrunch in 2020.
- Users are share-heavy and multilingual; their grievances mobilize fast and legitimately, so speed alone is never the trigger.

## Solution
- Two independent axes per fast-growing reel: 5 mobilization signals and 5 harm signals. Only the high-mobilization, high-harm corner goes to human review; viral rumours get context; peaceful mobilization is protected.
- Clustering merges copies and translations into one case, reviewed in a console with a second approver.
- Context over removal: a "What's known" sheet and share prompt (sharing never blocked), plus a 6-hour, two-person-approved amplification pause that auto-expires.
- Creator notice within 1 hour, independent appeal, exportable record.

## Prioritisation
- V1: public reels, 5 languages, 2 fact-check partners. Out: automated reach changes (error cost too high), account penalties, police alerts.
- 12-week validation: backtest on past cases, 4-week shadow mode, context A/B, then a pause pilot in two states.

## Metrics
- North Star: ≤ 2 hours median from first anomaly to context on screen for confirmed cases *(target; today: never)*.
- Outcomes: ≤ 20% of a flagged claim's views before context; 25% fewer reshares of claims later found false *(targets)*.
- Guardrails (breach pauses rollout): ≤ 0.5% of 1M+ view reels touched; ≤ 10% of pauses overturned; viewpoint-neutral action rates; protest invites keep reach within ±5% *(targets)*.
- Backtest bar: recall ≥ 90% at precision ≥ 70% *(target)*. Case volumes are planning assumptions *(illustrative)*.

## Result
- Evaluation pending (submitted Dec 13 2026).
- Honest note: course project, not shipped; company and cases are fictional; numbers are targets or illustrative unless stated.

## What I'd do differently
- TODO(Varun): add mentor feedback once evaluated.
- From the PRD: staffing and case volumes are assumptions, so the backtest and shadow mode must prove them first.

## Artifacts
- [Live demo and PRD site](https://lucky-elf-ab851c.netlify.app/)
- [Loom walkthrough](https://www.loom.com/share/96e83ce473df44f2a7eb7dd62be6dca1)
- PulseReel_Flashpoint_Brief_5pg_Varun_Kumar.pdf and PulseReel_Flashpoint_Detailed_PRD_Varun_Kumar.pdf.
- TODO(Varun): add both PDFs to this folder and link them here.
