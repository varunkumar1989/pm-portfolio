# WorkRadar: one screen that tells an engineering manager what needs them this morning

> **Airtribe AI-First Product Management · December 2026 · In progress (due Dec 19 2026)**
> Type: Product build (PRD + AI workflow + working app) · Solo

## Problem
Engineering managers start the day by opening Slack, Jira, GitHub and email one by one to find out what's on fire and who is stuck.

## Solution
WorkRadar reads all four and answers four questions on one screen:
- **Needs attention now:** what could become a fire today?
- **Who's blocked:** who on my team can't move forward?
- **Today's priorities:** what should I spend today on?
- **What happened since 6 PM:** what did the team finish?

## How it decides: rules rank, AI explains
- A visible scoring rule ranks every item, and each card shows why it's there (for example "Client escalation · Due in 3h").
- AI writes a 4-line morning brief, finds blockers hidden in Slack messages, and links items about the same problem across tools. Everything AI wrote is tagged "AI generated".
- Guardrail: an AI-found blocker is shown only if its quote matches the source message word for word. If the AI output is missing, the dashboard still works on rules alone.

## Status
In progress. The working app, tests and prompt log are in the repository; the mentor score will be added after evaluation. All people, companies and messages in the demo are made up.

## Links
- Repository: https://github.com/varunkumar1989/WorkRadar
