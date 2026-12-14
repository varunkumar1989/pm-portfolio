# Uber: Find My Ride: solving the last-100-metre pickup problem

> **Airtribe AI-First Product Management · September 2026 · Mentor score: 5/5** (Top submission)
> Type: Case study (problem discovery and product strategy) · Solo

## Problem
In Bengaluru malls, tech parks, airports and gated communities, a single GPS pin cannot say "which gate". Riders wander, drivers call to ask "where are you", and rides get cancelled after both sides have waited. That costs trust, completed trips and retention.

## Research
- Anonymous survey (n=25, Bengaluru) and 10 rider interviews; 5 riders re-interviewed after testing an early prototype.
- Framed as assumption, hypothesis, evidence, validated insight.
- ~75% of surveyed riders wander searching for their ride; 100% phone the driver when lost; long wait is the top stated cancellation reason (n=25).
- 80%+ say an app-suggested waiting spot would help "a lot" or "somewhat" (n=25).
- Validated insight: not only a GPS positioning problem. A coordination gap (no shared "meet here" signal) sits alongside it; both must be fixed together.
- Competitor teardown (Uber, Ola, Rapido, Grab, DiDi, 99 and others): zones solve airports, the everyday un-zoned pickup is unsolved. Plus Five Forces.

## Solution
Shift Uber from a passive map pin to an active pickup coordinator, in-app only:
- **Smart Pickup Spot:** a suggested spot shared by rider and driver (positioning).
- **Compass and Proximity Guidance:** hands-free navigation for the final 100 metres (coordination).
- **Verified Vehicle ID:** photo, plate and "flash" beacon to remove wrong-car doubt (safety).

## Prioritisation
- Ranked by Impact x Feasibility x Root-cause fit: Smart Pickup Spot, then Compass Guidance, then Vehicle ID.
- Bengaluru pilot: tech parks (weeks 1 to 8), malls (9 to 16), airports (17 to 24), each phase gated on fewer calls and cancellations.

## Metrics
- North Star: Pickup Success Rate (rider and driver meet with no cancellation or "can't find rider" report).
- Calls per pickup ~1.8 to under 1.2 *(target)*; pickup cancellations ~15% to under 9% *(target)*; pickup time; pickup CSAT.
- Guardrails: driver idle time, safety at recommended spots, location-consent complaints (DPDP Act 2023).
- Impact sizing is *(illustrative)*, modelled from public benchmarks, not Uber data.

## Result
- Mentor evaluation: 5/5, Top submission. Mentor praised very high effort on user research and interviews and called the visual-cue solution and metrics impressive.
- Honest note: course project, not shipped; numbers are targets or modelled unless from the survey.

## What I'd do differently
- Use less text and cleaner formatting, as the mentor advised.
- Interview drivers, not only riders.
- Expand the survey beyond n=25 and run a treatment-vs-control pilot.

## Artifacts
- Loom walkthrough: https://www.loom.com/share/da15d6cf9520446f9d7f0600e96c3930
- Portfolio page: https://varun-pm-resume.netlify.app/projects/uber/
- [Case study (PDF, interviewee names removed)](Uber_Find_My_Ride.pdf)
