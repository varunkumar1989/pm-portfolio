# ThikanawithAI: describe a trip, get stays that fit

> **Personal build · December 2026 · Live**
> Type: Product build (PRD + working app) · Solo

## Problem
Booking a family stay means juggling filters for place, dates, group size, budget and must-haves, and most apps hide why a stay was ranked first.

## Solution
Describe the trip in one sentence, in English or Hinglish. The app shows every filter it understood, lets you fix any of them in one tap, and returns stays that pass every hard rule, ranked by a score out of 100 that you can open.

## Key decision: rules rank, never AI
Hard rules first (place, group size, nightly budget, must-haves, pets, kids), then a visible score: budget fit 40, nice-to-haves 40, right size for the group 20. Same trip in, same list out.

## Honest limits
Uses a 12-stay classroom dataset of fictional stays. Prices are not live.

## Links
- Live app: https://thikana-phi.vercel.app
- Code and PRD: https://github.com/varunkumar1989/Thikana
