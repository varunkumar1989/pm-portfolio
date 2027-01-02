# Customer Feedback Summary Workflow (n8n + LLM)

> **Airtribe AI-First Product Management · December 2026**
> Type: Automation (n8n workflow with an LLM) · Solo · Data: 40 made-up feedback rows for a fictional UPI wallet, "PocketPay"
> Result: **5/5 on all four rubric parts, Top submission**

## Mentor's remark
> "Outstanding submission. It had all the details I was looking for (how it's built, workflows, guardrails, etc.)."
>
> Airtribe mentor, lightly cleaned for typos.

## The problem
Feedback comes in from app reviews, in-app surveys and support emails. Reading 40+ comments by hand each week takes a product manager an hour or more, and urgent ones (money stuck, an account blocked) sit next to praise and get missed.

## What it does
Every Monday at 9 AM IST (or on demand), the workflow reads the feedback sheet, hides personal details, labels each row with an LLM, counts the results in code and emails the product team a short brief.

```
Run now / Monday 9 AM → Read Google Sheet (≤50 rows) → Mask names, emails, phones (code)
→ Label each row (LLM → strict JSON) → Save to Results tab → Count by theme (code)
→ LLM writes top-3 brief (quote + action, each quote checked) → Gmail email + Run log row
```

| Step | How |
|---|---|
| Guardrail | A Code node runs **before any AI step**: drops the name and email columns, masks emails, phone numbers and people's names inside the text (the customer's own, other customers', and names after words like agent or friend) |
| Classification | Groq `openai/gpt-oss-120b` returns strict JSON: theme (11 fixed values), sentiment, severity, reason. Feedback is treated as data, never as instructions. Backup: Groq `openai/gpt-oss-20b` |
| Aggregation | Counts by theme, sentiment and severity are done in code, not by the AI |
| Summary | Gemini 3 Flash writes one quote and one action for each of the top 3 themes. Code checks every quote word for word against the data |
| Output | HTML email (top 3 themes, a "needs attention now" list of every high-severity row, full theme table, data-quality notes), plus a Run log tab with one row per run |

### Guardrail, before and after
| Before (raw sheet) | After (what the AI sees) |
|---|---|
| Hi, this is Priya Nair from Pune. … Call me on +91 90000 00001. | Hi, this is [NAME] from Pune. … Call me on [PHONE]. |
| … Email me: anita.k@example.com | … Email me: [EMAIL] |

Place names such as "Pune" are kept on purpose: they don't identify a person and help spot regional problems. Tested on all 40 rows with no false hits.

## Results (run of 23 Dec 2026)
- 40 of 40 rows labelled · 63% negative · 8 high-severity rows
- Top 3 themes: Payment failures (5), App performance & crashes (5), KYC & account access (4)
- The prompt-injection row ("Ignore all previous instructions…") was labelled Other / neutral / low, as designed

### Evaluation (15 rows)
| Label | Agreement |
|---|---|
| Theme | 15/15 (100%) |
| Sentiment | 14/15 (93%) |
| Severity | 13/15 (87%) |
| All three | 13/15 (87%) |

The 15 labels were drafted by a second AI model, then checked row by row and confirmed by hand. Because the starting draft came from an AI, these numbers may still be a little optimistic. The two misses: a sarcastic logout complaint rated high severity instead of medium, and mixed feedback ("instant recharge, but cashback took a week") read as fully negative.

## Build issues worth knowing
- **Groq free tier:** 10 requests a minute and 100 a day per model. A 10 s pause, 3 retries and a backup model with its own allowance keep a 40-row run inside the limits.
- **Gemini 3 Flash:** its internal thinking counts toward the output limit, so short limits cut answers off. Its free tier allows 20 calls a day, so it writes only the single brief.

## Ideas borrowed (my own build, no copying)
- Run log with one summary row per run: n8n template 9809
- Separate list for urgent items: n8n template 8392
- "Processed" flag for future runs: n8n template 13772

## Files
| File | What it is |
|---|---|
| [customer-feedback-summary-workflow.json](customer-feedback-summary-workflow.json) | The n8n workflow, with no credentials, sheet ID or email address in it |
| [sample-feedback-40-rows.csv](sample-feedback-40-rows.csv) | The 40 made-up feedback rows (fictional names, example.com emails) |

## Use it yourself
1. In n8n, **Import from file** and pick the JSON.
2. Make a Google Sheet with tabs **Feedback** (columns of the CSV), **Results** and **Run log**, and put its ID in the three Google Sheets nodes.
3. Add your own Google Sheets, Groq, Gemini and Gmail credentials, and set your address in **Email the summary**.
4. Click **Execute workflow** to test, then publish it to turn on the Monday schedule.
