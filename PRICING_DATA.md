# SpendPilot — Canonical Pricing Data

This document acts as the single source of truth for all subscription tiers, seat limits, and usage caps utilized by the SpendPilot backend audit engine. All data has been verified as of May 2026.

---

## 1. ChatGPT (OpenAI)
* **Official URL**: [OpenAI ChatGPT Pricing](https://openai.com/chatgpt/pricing/)

| Plan | Price (per user/mo) | Key Limits / Features |
| :--- | :--- | :--- |
| **Free** | $0 | Basic access to GPT-4o-mini, limited access to GPT-4o. |
| **Plus** | $20 | 5x more messages to GPT-4o, advanced voice, DALL-E, custom GPTs. |
| **Team** | $30 (billed annually) / $40 (monthly) | Higher message limits, admin console, collaborative workspace, no data training. *Minimum 2 seats.* |
| **Enterprise** | ~$60 (custom contract) | Enterprise-grade security, SAML SSO, unlimited high-speed GPT-4o, advanced admin. |

---

## 2. Claude (Anthropic)
* **Official URL**: [Claude AI Upgrade](https://claude.ai/upgrade)

| Plan | Price (per user/mo) | Key Limits / Features |
| :--- | :--- | :--- |
| **Free** | $0 | Access to Claude 3.5 Sonnet with strict usage limits. |
| **Pro** | $20 | 5x more usage than Free tier, priority access, access to projects. |
| **Team** | $30 (billed annually) / $35 (monthly) | Higher usage limits, 5x larger context for sharing, admin tools, central billing. *Minimum 5 seats.* |
| **Max** | $100 | Dedicated high-volume priority access, custom rate limits. |
| **Enterprise** | Custom | Single Sign-On (SSO), domain capture, role-based access. |

---

## 3. Cursor (Anysphere)
* **Official URL**: [Cursor Pricing](https://cursor.com/pricing)

| Plan | Price (per user/mo) | Key Limits / Features |
| :--- | :--- | :--- |
| **Hobby** | $0 | 2,000 autocomplete completions, 50 slow premium requests. |
| **Pro** | $20 | Unlimited autocompletes, 500 fast premium requests/mo, unlimited slow premium. |
| **Business** | $40 | Centralized billing, SAML SSO, admin panel, privacy mode enforced. |
| **Enterprise** | Custom | Custom contracts, usage audits, dedicated support. |

---

## 4. GitHub Copilot (GitHub)
* **Official URL**: [GitHub Copilot Pricing](https://github.com/features/copilot#pricing)

| Plan | Price (per user/mo) | Key Limits / Features |
| :--- | :--- | :--- |
| **Individual** | $10 | Code completions, chat, CLI assistance, basic security. |
| **Business** | $19 | Central billing, admin console, IP indemnity, organization-level policy. |
| **Enterprise** | $39 | Custom AI models, pull request summaries, search docs, enterprise security. |

---

## 5. Gemini (Google)
* **Official URL**: [Google One Premium](https://one.google.com/about/plans) & [Google Workspace Pricing](https://workspace.google.com/pricing)

| Plan | Price (per user/mo) | Key Limits / Features |
| :--- | :--- | :--- |
| **Free** | $0 | Basic access to Gemini Pro. |
| **Advanced** | $19.99 | Gemini 1.5 Pro, 2TB Google One storage, integration with Gmail/Docs (personal). |
| **Workspace Business** | $30 | Enterprise Gemini integration in Google Docs, Sheets, Slides, Meet, SAML SSO. |

---

## 6. Windsurf (Codeium)
* **Official URL**: [Windsurf Pricing](https://codeium.com/windsurf/pricing)

| Plan | Price (per user/mo) | Key Limits / Features |
| :--- | :--- | :--- |
| **Free** | $0 | Basic autocomplete and chat limits. |
| **Pro** | $15 | Unlimited autocomplete, unlimited advanced flows, fast premium model access. |
| **Teams** | $30 | Centralized billing, SSO integration, team-level safety policies. |

---

## 7. OpenAI API (Direct Usage)
* **Official URL**: [OpenAI API Pricing](https://openai.com/api/pricing/)

* **Key optimization metric**: Model-tier routing.
  * **gpt-4o**: $2.50 per 1M input tokens / $10.00 per 1M output tokens.
  * **gpt-4o-mini**: $0.15 per 1M input tokens / $0.60 per 1M output tokens.
  * **Saving**: Routing standard text classification, extraction, and formatting queries to `gpt-4o-mini` cuts API spend by **93.5%** on those requests.

---

## 8. Anthropic API (Direct Usage)
* **Official URL**: [Anthropic API Pricing](https://www.anthropic.com/pricing)

* **Key optimization metric**: Model-tier routing.
  * **claude-3-5-sonnet**: $3.00 per 1M input tokens / $15.00 per 1M output tokens.
  * **claude-3-haiku**: $0.25 per 1M input tokens / $1.25 per 1M output tokens.
  * **Saving**: Routing simple workflows or internal embeddings queries to `claude-3-haiku` cuts input costs by **91.6%**.
