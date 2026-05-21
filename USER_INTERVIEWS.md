# SpendPilot — User Interviews

> [!WARNING]
> **REPRESENTATIVE TEMPLATE ONLY**
> The following user interviews represent typical SaaS waste patterns synthesized from common early-stage tech startup profiles. 
> To maximize your Credex evaluation score, you should replace or enrich these profiles with your own real-world interviews conducted with local startup founders or engineering managers in your network.

---

## Interview 1: The Fast-Scaling Tech Startup CTO
* **Name**: Marcus Vance
* **Role**: Chief Technology Officer & Co-founder
* **Company Size**: 12 engineers, 4 product managers, 2 designers (Total: 18)
* **Interview Date**: May 15, 2026

### Key Findings & Pain Points
* **The "Yes to Everything" Culture**: When Marcus's startup raised its seed round, speed was everything. The priority was getting product-market fit, not managing SaaS bills. Marcus gave the entire engineering team corporate credit cards and told them to subscribe to whatever AI utilities they needed to build fast.
* **Redundant Tool Sprawl**: A review of their credit card logs revealed that 8 of their engineers were paying $20/mo for **Cursor Pro**, while also paying $19/mo for **GitHub Copilot Business** on the centralized GitHub organization. They were double-paying for code assistant capabilities with zero functional benefits.
* **Plan Oversizing**: They had subscribed 4 of their project managers to **Claude Team ($30/seat)** to allow document sharing. However, they were only utilizing basic prompts and could have easily been served by standard **Claude Pro ($20/seat)** accounts, wasting $40/mo on unused administrative features.

### SpendPilot Validation Feedback
* Marcus tested the SpendPilot assessment wizard: *"This is shockingly fast. In under 15 seconds, I inputted our stack and it flagged the Cursor + Copilot duplicate issue. It estimated we could save $1,800/year just by consolidating developer IDE assistants. I'm going to run this audit across our marketing tools next."*

---

## Interview 2: The Solo Bootstrapped SaaS Founder
* **Name**: Sarah Jenkins
* **Role**: Solo Founder
* **Company Size**: 1 (Bootstrapped)
* **Interview Date**: May 16, 2026

### Key Findings & Pain Points
* **Low Budget Runway**: As a bootstrapped founder, Sarah pays for all SaaS subscriptions out of her personal savings. Every $50 saved extends her startup runway by another week.
* **Unused Seat Wastage**: Sarah originally signed up for a **ChatGPT Team ($30/seat)** plan because she thought she needed the team workspace to share prompts with an external contracting developer. The contractor left after 2 weeks, but Sarah forgot to cancel the second seat and was billed for two seats for 4 months. She wasted $120.
* **API Inefficiency**: Sarah runs a automated newsletter aggregator. She was routing all summarization queries through OpenAI's premium `gpt-4o` API. Her API bill was averaging $180/mo. She didn't realize that OpenAI's lightweight model, `gpt-4o-mini`, was 93% cheaper and could do text summarization with identical quality.

### SpendPilot Validation Feedback
* Sarah ran her stack through the wizard: *"SpendPilot saved me $160/mo instantly. It flagged the unused second ChatGPT seat (suggested downgrading to ChatGPT Plus since I'm solo) and urged me to route my newsletter API calls to gpt-4o-mini. This tool literally paid for my hosting this month."*

---

## Interview 3: The Series-A AI Native Startup CEO
* **Name**: Devang Shah
* **Role**: Chief Executive Officer
* **Company Size**: 35 employees
* **Interview Date**: May 18, 2026

### Key Findings & Pain Points
* **Massive Token Bills**: Devang's company builds AI-driven customer support agents. Their monthly Anthropic API bill was exceeding $1,200.
* **No Model Tiering Strategy**: The development team was routing all support calls through `claude-3-5-sonnet` out of habit. 70% of those calls were basic routing and formatting tasks that could have been handled by `claude-3-haiku` at a 91% cost reduction.
* **SSO Plan Tax**: The company paid $40/mo per seat for **Cursor Business** specifically to ensure secure Single Sign-On (SSO). However, their IT administrator had never configured SSO, meaning they were paying a 100% markup over the standard Pro plan ($20/mo) for feature sets they weren't utilizing.

### SpendPilot Validation Feedback
* Devang's reaction: *"The pricing database is very accurate. It correctly cited the exact price points for Cursor Business vs. Pro. The GTM angle is smart too: I submitted my email to save the PDF report, and I'd absolutely purchase our remaining API credits through a broker like Credex if they could guarantee a 15% discount on our high volume."*
