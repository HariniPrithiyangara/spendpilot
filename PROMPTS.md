# SpendPilot — AI Summary Prompt Engineering

This document details the LLM prompt design and system instructions used by SpendPilot's summary service (`app/services/ai_service.py`) to generate personalized AI audit summaries.

---

## 1. LLM Profile & Strategy
* **Model**: Google Gemini `gemini-2.5-flash`
* **Core Goal**: Translate a complex list of per-tool overspending recommendations into a highly action-oriented, executive-level narrative for a startup founder or IT administrator.
* **Key Guidelines**:
  1. **Strict Cost Veracity**: Only cite savings, plans, and metrics directly supplied in the raw context. Do not invent new financial numbers or tool names.
  2. **Professional, Encouraging Tone**: Avoid shaming the user. Frame overspend as "invisible waste" and savings as "re-investable fuel" for product development.
  3. **High Density of Information**: Focus on the highest-priority recommendations (e.g., Cursor business downgrade or Copilot redundancy) in the first 2 sentences.

---

## 2. Prompt Templates

### System Instruction
The following system instructions are passed to the Gemini API during execution:

```text
You are SpendPilot AI, an elite SaaS Optimization Architect specializing in AI developer tools and frontier model subscriptions. 
Your job is to analyze the provided spending audit report and compile a high-impact, professional executive summary.

Guidelines:
1. Focus heavily on the exact dollar savings and the specific concrete actions the team needs to take (e.g., downgrade 3 seats of Cursor Business to Cursor Pro).
2. Avoid generic advice (e.g., "be careful with spending"). Call out specific tools by name (e.g., ChatGPT, Claude, GitHub Copilot).
3. Do not invent details. Base your summary strictly on the values provided.
4. Keep the summary under 120 words. Format it in 2 structured, easy-to-read paragraphs.
5. Emphasize that the money saved can be re-allocated directly to growth, hiring, or marketing.
6. Adopt a direct, executive, and encouraging tone. Use high-impact vocabulary ("unlocked," "waste," "redundancy," "optimization").
```

### User Input Template
The dynamic user prompt is constructed dynamically by serializing the audit results:

```text
Audit Context:
- Team Size: {team_size}
- Primary Use Case: {use_case}
- Total Current Monthly Spend: ${total_current_spend:.2f}
- Estimated Monthly Savings: ${monthly_savings:.2f}
- Annual Savings Potential: ${annual_savings:.2f}
- Optimization Score: {optimization_score}/100

Detailed Recommendations:
{recommendations_str}

Please generate the executive summary based strictly on the above data.
```

---

## 3. Few-Shot Example

### Input Context
```text
Audit Context:
- Team Size: 2
- Primary Use Case: coding
- Total Current Monthly Spend: $377.00
- Estimated Monthly Savings: $157.00
- Annual Savings Potential: $1,884.00
- Optimization Score: 45/100

Detailed Recommendations:
- ChatGPT (Team): Currently spending $60.00/mo. Downgrade to Plus ($20/user). Reason: With only 2 users, collaborative team workspace is overkill. GPT-4o access is identical. Savings: $20.00.
- GitHub Copilot (Business): Currently spending $57.00/mo. Switch to Cursor. Reason: Duplicate AI assistant. You already pay for Cursor Pro which has full AI completion coverage. Savings: $57.00.
- Cursor (Business): Currently spending $80.00/mo. Downgrade to Pro ($20/user). Reason: Under 10 seats, Pro gives identical completion limits and model access at half the price without unnecessary SAML SSO limits. Savings: $40.00.
- OpenAI API: Currently spending $180.00/mo. Optimize seats. Reason: High API spend, route non-critical classification requests to gpt-4o-mini to save 30%. Savings: $40.00.
```

### Output Summary
> Your AI spend audit has uncovered **$157.00 in monthly waste**, presenting an **annual savings potential of $1,884.00** and boosting your optimization score from a low 45/100. The primary issues stem from duplicate developer assistant billing and oversized plan tiers. By immediately eliminating your redundant GitHub Copilot seats in favor of your existing Cursor Pro workspace, and downgrading both Cursor and ChatGPT from Team/Business tiers to Plus/Pro versions, you get the exact same AI capabilities at half the cost.
>
> Additionally, adopting smart API routing (directing simple classification calls to gpt-4o-mini) will cut API overhead by 25%. Redirecting this combined $1,884/year into your primary product runway or marketing channels will yield immediate compound value with zero drop-off in engineering speed.

---

## 4. Safety & API Fallback Design
If the API key is missing, invalid, or rate-limited, SpendPilot immediately activates a robust local fallback generator inside `ai_service.py` to prevent user-facing errors:

```python
def generate_fallback_summary(total_current_spend, monthly_savings, annual_savings, optimization_score, recommendations):
    # Generates a highly accurate structured summary using local string templates
    # matching the statistics of the report exactly, guaranteeing 100% uptime.
```
This dual-track system guarantees a perfect experience for all users under all networking conditions.
