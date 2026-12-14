# OYO UX Evaluation and Redesign: one fix for the guest who books and the owner who lists

> **Airtribe AI-First Product Management · October 2026 · Mentor score: 5/5**
> Type: UX teardown + redesign · Solo

## Problem
OYO's travellers and hotel owners lose trust at the same moment: when the app says things it can't back up, like a "confirmed" room refused at the desk or a "Welcome Aboard" listing that disappears. Each failure costs a stay or a supply partner.

## Research
- Three users, two flows: first-time and returning travellers booking a room; a first-time owner listing a property.
- Owner flow tested hands-on in the live app with valid and deliberately invalid input (14 redacted screenshots).
- Traveller flow: 2 observed screens plus reviews and published booking-UX research, labelled provisional.
- 19 friction points (8 traveller, 11 owner), each with a Nielsen heuristic, NN/g severity (0 to 4) and an evidence label.
- Worst issues (severity 4): a confirmed booking refused at check-in, and a listing that vanishes after publishing.
- Hick's, Jakob's and Fitts's laws and the Peak-End Rule mapped to both sides.

## Solution
- **Travellers:** browse without login; totals with taxes on every card; rules before booking; "Hotel confirmed" status with check-in help; Book again; refund date before cancelling.
- **Owners:** eligibility check on screen one; inline validation; no celebration until the listing is saved; an honest "submitted for review" status.
- Six shared principles (honest totals, status you can trust) in a 26-screen clickable prototype.

## Prioritisation
- P1 to P3 by severity, reach, risk to OYO and estimated effort.
- P1: make every status true; full price and rules before payment; validate owner inputs.
- P2: refund tracking and human support handoff; returning-user shortcuts; owner rules up front. P3: menu and control polish.

## Metrics
- Traveller: search-to-booking conversion, check-in success, 90-day repeat booking, refund turnaround.
- Owner: listing completion, listings live within 7 days, drop-off by step.
- Guardrails: cancellation rate, support contacts per 100 bookings, KYC false-reject rate.
- Validation: moderated think-aloud tests with travellers and owners, then A/B tests. No numeric targets set.

## Result
- Mentor score 5/5 on all five criteria. Mentor, paraphrased: most effort went into user research, and the UX laws were applied correctly.
- Course project, not shipped, not affiliated with OYO.

## What I'd do differently
- Submit 2 attachments, led by a one-page current-versus-proposed summary.
- Less text, more depth on solutions.
- Test traveller screens directly so research-based issues become observed ones.

## Artifacts
- Live prototype: https://oyo-varun-v3.netlify.app/
- Loom walkthroughs: https://www.loom.com/share/3367fa55e15549b79bb7bd8740b8b7c6 and https://www.loom.com/share/c24c4fa6c69940acac5edeaab105b5de
- TODO(Varun): add the 10-page deck PDF after checking all owner screenshots are fully redacted.
