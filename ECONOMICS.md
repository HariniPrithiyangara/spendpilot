# SpendPilot — Unit Economics & Cost Analysis

This document provides a highly detailed cost analysis and ROI model for running SpendPilot, proving its viability as a cost-efficient acquisition engine for Credex.

---

## 1. Hosting & Infrastructure Cost Projections
SpendPilot is built on a modern, decoupled architecture designed to minimize base operational overhead. At standard startup scale (10,000 monthly active users executing 2,000 audits), the monthly base infrastructure costs are projected as follows:

| Component | Provider / Tier | Cost (Monthly) | Notes |
| :--- | :--- | :--- | :--- |
| **Frontend Web Hosting** | Vercel (Hobby/Pro) | $0 - $20.00 | Edge-cached static landing pages and client-side Zustand store execution. |
| **Backend Execution** | Render / Render Web Service | $7.00 | Static FastAPI web service (512MB RAM, shared CPU) with zero idle shutdown. |
| **Database & Auth** | Supabase (Free Tier) | $0.00 | PostgreSQL database easily handles 10,000 rows/mo within 500MB free storage. |
| **Domain & SSL** | Namecheap / Vercel SSL | $1.00 | standard annual registration amortized monthly. |
| **Total Base Infrastructure**| | **$8.00 - $28.00** | **extremely low monthly fixed cost.** |

---

## 2. Dynamic Marginal Variable Costs (per Audit)
The true scalability of SpendPilot is highlighted by its tiny variable cost per completed audit. The cost components for a single user audit are analyzed below:

### A. AI Summary Generation (Google Gemini API)
* **Model**: `gemini-2.5-flash`
* **Input Tokens per Prompt**: ~800 tokens (System prompt, contextual formatting rules, few-shot examples, and serialized audit data).
  * *Cost*: $0.075 per 1M input tokens → **$0.000060** per audit.
* **Output Tokens per Response**: ~120 tokens (structured executive summary).
  * *Cost*: $0.30 per 1M output tokens → **$0.000036** per audit.
* **Database Caching Savings**: Because summaries are cached on the Supabase audit record, subsequent report views incur $0.00 in LLM fees.
* **Net AI Variable Cost**: **$0.000096** per audit.

### B. Transactional Email Dispatch (Resend API)
* **Tier**: Resend Free tier (up to 3,000 emails/mo, 100/day).
* **Cost over free limit**: $0.00085 per email.
* **Lead Capture Factor**: Approximately 35% of auditing users complete the email lead capture gate.
* **Net Email Variable Cost**: **$0.000297** per audit.

### C. Total Marginal Variable Cost
Adding the marginal variables together, the cost to process one standard user audit and send the transactional follow-up is:
$$\text{Total Marginal Variable Cost} = \$0.000096 + \$0.000297 = \mathbf{\$0.000393 \text{ per audit}}$$

At **10,000 audits per month**, the total variable LLM and email billing equates to just **$3.93**.

---

## 3. Customer Acquisition Cost (CAC) vs. LTV ROI Model

The primary business goal of SpendPilot is driving qualified founders to purchase discounted enterprise API credits through Credex. Let's calculate the ROI of this funnel:

* **Assumed Funnel Metrics**:
  * **Monthly Audits**: 2,000 users.
  * **Email Lead Capture Rate**: 35% $\rightarrow$ 700 qualified startup email leads captured.
  * **Sales Team Conversion Rate to Paid Credits**: 3% $\rightarrow$ 21 active startups purchasing API credits.
  * **Average Spend per Active Startup**: $1,000/mo in API credits.
  * **Credex Profit Margin (Brokerage Fee)**: 5% $\rightarrow$ $50/mo profit per active startup.
  * **Lifetime Value (LTV) per Client**: $50/mo $\times$ 18 months average retention = **$900.00**.

### Funnel ROI Calculation
* **Total Funnel Value Created (Monthly)**: 21 clients $\times$ $900.00 LTV = **$18,900.00**.
* **Total Running Operational Cost (Monthly)**:
  * Fixed Hosting: $28.00
  * Variable Audits: 2,000 $\times$ $0.000393 = $0.79
  * **Total Operational Cost**: **$28.79**
* **Customer Acquisition Cost (CAC)**: $\$28.79 \text{ total cost} / 21 \text{ customers} = \mathbf{\$1.37} \text{ per converted customer}$.
* **ROI Ratio**: 
$$\text{LTV} : \text{CAC} = \$900.00 : \$1.37 \approx \mathbf{657:1}$$

SpendPilot represents an incredibly high-yield customer acquisition engine. The marginal variable costs are effectively negligible, enabling infinite scalability with massive financial upside for the business.
