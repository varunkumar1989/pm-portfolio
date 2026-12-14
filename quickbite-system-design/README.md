# QuickBite Product & System Design: protect orders first while scaling to 20 lakh users

> **Airtribe AI-First Product Management · December 2026 · Mentor score: 5/5** (Top submission)
> Type: System design · Solo

## Problem
QuickBite, a food-delivery app (case scenario), must grow from 5,000 to 20 lakh users in 12 months. Every order and payment sits in one database behind one load balancer, so a single failure at 8 pm stops all orders. The question: what to fund now to protect money and trust, with a small team.

## Research
- Sized the load: ~16,000 restaurants, ~1.3 lakh orders a day, 4 to 5 orders a second at rush hour, 40 to 45 on a cricket night *(illustrative)*.
- Mapped 10 requirements and 11 access patterns; Browse is the busiest, about 10x at dinner.
- Key insight: ratings and trending lists can be seconds old, but payment, order status and final price must be exact.

## Solution
- Modular monolith, with order and pay kept together; microservices deferred until load signals justify them.
- Two load balancers with automatic switch-over and least-connections routing.
- Stateless servers: logins and carts in a shared cache; menus invalidated the moment a dish sells out.
- Two read copies of the database, but a customer's own new order is read from the primary. Idempotency keys stop double charges; tested backups catch mistakes.

## Prioritisation
- Splits phased by load signal: Browse (Q2-Q3), Delivery & tracking (Q3), Help chat (Q3), Notifications (Q4).
- Fund what protects money and trust (failover, copies, backups) first; ratings and trending can wait.

## Metrics
- Recovery: lose at most 5 minutes of orders, back within 30 minutes *(target)*.
- Outage alert within 1 minute; monthly restore tests *(target)*.
- Also tracked: duplicate orders and lost orders vs last week.
- Guardrail: payment, order status and price never come from a stale copy.

## Result
- Mentor evaluation: 5/5 on all five rubric criteria, from problem framing to executive communication. Tagged Top submission.
- Mentor remark (paraphrased): very strong submission, strong presentation, very good technical depth.
- Honest note: course project, not shipped; numbers are targets or illustrative unless stated.

## What I'd do differently
- Mentor flagged no gaps. Next step is a trade-off my design notes: Help chat sits behind the same load balancer, so in an outage it helps only after recovery. Also: back the simulators' numbers with load tests.

## Artifacts
- [Interactive prototype](https://claude.ai/artifact/RAeU9BWDrSQ2PaH6ysJDqa): one order traced hop by hop, four simulators (load balancing, cache stampede, replica lag, stateful login), four incident drills.
- [Loom walkthrough](https://www.loom.com/share/238bc0d0500640389afe97c80ccf53a2)
- QuickBite_Brief_Varun_Kumar.pdf (10 pages) and QuickBite_Detailed_Brief_Varun_Kumar.pdf (18 pages).
- TODO(Varun): add both PDFs to this folder and link them here.
