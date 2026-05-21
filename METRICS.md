# SpendPilot — Analytics & Telemetry Schema

This document establishes the product analytics, instrumentation, and telemetry frameworks used to measure SpendPilot's user behavior, funnel conversion rates, and business ROI.

---

## 1. North Star Metric & Key Funnel KPIs

### North Star Metric: **"Total Cumulative Runway Unlocked"**
We calculate this as the sum of `annual_savings` across all unique completed audits. This metric directly aligns SpendPilot's product value with our target users: helping early-stage companies save money. It is also a high-impact social proof indicator for marketing campaigns.

### Key Performance Indicators (KPIs)
To monitor the health of the acquisition funnel, we track the following 5 KPIs:
1. **Wizard Completion Rate (WCR)**: `(Unique Audits Completed / Unique Wizard Open Events) * 100`. Measures steps friction.
2. **Lead Capture Conversion Rate (LCR)**: `(Leads Saved / Unique Completed Audits) * 100`. Target: $\ge 35\%$.
3. **High-Waste Flag Rate (HWFR)**: Percentage of audits returning estimated monthly savings $> \$100/mo$. Identifies the density of high-value targets.
4. **Share Link Generation Rate (SLGR)**: Percentage of users copying the `/share/[id]` link or clicking social share buttons.
5. **API Credit Conversion Rate (ACCR)**: Percentage of lead-captured users who convert to paying Credex credit customers within 30 days.

---

## 2. Event Instrumentation Schema

All event telemetry is designed to be recorded client-side and dispatched to an analytics warehouse (e.g., Mixpanel or PostHog) to protect privacy.

### A. Wizard Telemetry Events
* **`wizard_started`**: Fired when a user enters `/assessment` or clicks a primary CTA.
  * *Payload*: `{ source: "hero_button" | "navbar_button" | "direct" }`
* **`tool_selected`**: Fired when a tool is added to the selection deck in Step 1.
  * *Payload*: `{ toolId: "chatgpt" | "cursor" | ..., totalSelected: 3 }`
* **`step_completed`**: Fired when a user successfully passes a wizard step.
  * *Payload*: `{ step: 1 | 2 | 3, durationSeconds: 24 }`
* **`audit_submitted`**: Fired when the backend returns a successful calculations model.
  * *Payload*: `{ auditId: "uuid", currentSpend: 420.00, monthlySavings: 120.00, score: 78 }`

### B. Report Interactions
* **`share_copied`**: Fired when the "Copy Share Link" button is clicked.
  * *Payload*: `{ auditId: "uuid", channel: "clipboard" | "twitter" | "linkedin" }`
* **`lead_captured`**: Fired when a user completes the post-audit email lead capture form.
  * *Payload*: `{ auditId: "uuid", hasCompany: true, hasRole: true, teamSize: 5 }`

---

## 3. Telemetry Tracking Payload Sample
```json
{
  "event": "lead_captured",
  "properties": {
    "distinct_id": "anon_user_3f7a1e2",
    "timestamp": 1779361255,
    "audit_id": "4b6a839e-2cd1-45a8-9be9-a1b7e9b62d8f",
    "metadata": {
      "company_provided": true,
      "role_provided": true,
      "team_size": 4,
      "use_case": "coding"
    },
    "savings": {
      "monthly_savings_usd": 120.00,
      "annual_savings_usd": 1440.00,
      "score": 68
    },
    "referrer": "https://news.ycombinator.com/",
    "browser": "Chrome",
    "os": "Windows"
  }
}
```
This telemetry strategy provides highly actionable user behavior insights, allowing engineering and growth teams to continually optimize wizard design and maximize lead flow.
