# SpendPilot — Developer & Contributor Guide

Welcome to the SpendPilot developer community. This document outlines coding standards, security requirements, and verification protocols to ensure all repository changes remain highly performant and secure.

---

## 1. Core Engineering Principles

To maintain our industry-grade full-stack quality, every pull request must adhere to:
1. **Zero Client-Side Calculation Rule**: No financial auditing math, optimization scores, or savings percentages may be computed in React component logic. All logic belongs exclusively in the backend `audit_engine.py` to ensure consistency.
2. **Defensible pricing citation**: Any modification to list prices or tool plan structures under `lib/tools.ts` (frontend) or `app/services/audit_engine.py` (backend) must first be verified against official vendor pricing pages and cited in `PRICING_DATA.md`.
3. **TypeScript Strictness**: Avoid the use of `any` types. Ensure all backend payloads resolve to typed interfaces matching the models defined in `types/index.ts`.

---

## 2. Code Quality Checklist

### Frontend Code Checklist
* [ ] Run `npm run lint` — ensure 0 warnings and 0 errors are thrown by ESLint.
* [ ] Verify that all new interactive components (using state, context, hooks, or events) carry the `'use client'` directive at the top of the file to comply with Next.js Server Component boundaries.
* [ ] Test that the page loads cleanly with zero console warnings or layout shifts.

### Backend Code Checklist
* [ ] Format code using standard PEP 8 formatting rules.
* [ ] Run our unit test suite using `pytest -v` from the backend directory and verify that 100% of calculations pass.
* [ ] Ensure all router parameters utilize strong Pydantic models with type-safe fields and custom input validation (e.g. email sanitization, positive seat limits).

---

## 3. Security & Vulnerability Guards
* **Secrets Management**: Never commit actual API keys, database credentials, or secret variables. Verify that `.env` and `.env.local` are safely ignored by `.gitignore` policies.
* **Input Sanitization**: Always ensure contact inputs (like email) are trimmed and validated before database processing.
* **RLS Policies**: Never disable Supabase Row Level Security (RLS). Any new schema table must have strict role policies (e.g. allowing insert only to backend service keys).
