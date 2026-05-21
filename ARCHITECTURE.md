# SpendPilot — Architectural Blueprint

This document details the software architecture, database design, and end-to-end data flow for SpendPilot.

---

## 1. System Overview

SpendPilot is a high-performance web application constructed with a clean separation of concerns. It is divided into three tiers:
1. **Frontend Presentation & State (Next.js 15 + TypeScript)**: Runs on the client's browser, managing multi-step wizard interactions, state persistence, dynamic routing, and chart visualization.
2. **Backend Optimization API (FastAPI + Python)**: Runs inside a Dockerized web container, executing financial optimization algorithms, managing third-party API integrations (Gemini, Resend), and interacting with the database.
3. **Persisted Data Tier (Supabase / PostgreSQL)**: Stores audits, anonymized tool breakdown records, and qualified email leads. RLS policies protect database records from unauthorized client access.

---

## 2. High-Level Data Flow & Integration

The system interaction model is outlined in the block diagram below:

```mermaid
graph TD
    Client["Next.js Browser Client"]
    FastAPI["FastAPI Backend Container"]
    DB[("Supabase PostgreSQL DB")]
    Gemini["Google Gemini AI"]
    Resend["Resend Email API"]

    Client -->|1. Submit raw audit payload /api/audit| FastAPI
    FastAPI -->|2. Save audit results to audits table| DB
    FastAPI -->|3. Return auditId and results| Client

    Client -->|4. Request AI Insight /api/summary| FastAPI
    FastAPI -->|5. Fetch audit data & generate narrative| Gemini
    FastAPI -->|6. Save summary string to audit row| DB
    FastAPI -->|7. Return AI summary| Client

    Client -->|8. Submit Lead & Email /api/leads| FastAPI
    FastAPI -->|9. Verify & save lead to leads table| DB
    FastAPI -->|10. Dispatch Transactional Report| Resend
    FastAPI -->|11. Return confirmation| Client
```

---

## 3. Frontend Architecture

### State Management & Hydration
The frontend utilizes a lightweight **Zustand** store (`lib/store.ts`) for state management. It holds the active list of selected tools, current step indicator, and finalized report metadata. The state is synchronized using standard middleware to `localStorage`.

```mermaid
stateDiagram-v2
    [*] --> Step1_ToolGrid : User opens /assessment
    Step1_ToolGrid --> Step2_UsageDetails : Selects 1+ tools & clicks "Next"
    Step2_UsageDetails --> Step1_ToolGrid : Clicks "Back" to adjust selection
    Step2_UsageDetails --> Step3_Context : Input seats/plan, click "Next"
    Step3_Context --> Step2_UsageDetails : Clicks "Back" to adjust inputs
    Step3_Context --> Submitting : User submits audit wizard
    Submitting --> Redirecting : POST /api/audit resolves successfully
    Redirecting --> [*] : Client routed to /report/[auditId]
```

---

## 4. Backend Analytical Engine

The core optimization calculations reside completely in Python (`app/services/audit_engine.py`) to keep the frontend simple and decoupled.

```mermaid
graph LR
    Input["Raw SelectedTool Input"] --> ChatGPT_Analyzer["ChatGPT Analyzer"]
    Input --> Claude_Analyzer["Claude Analyzer"]
    Input --> IDE_Redundancy["Cross-Tool IDE Redundancy Scanner"]
    Input --> API_Optimizer["API Routing Optimizer"]

    ChatGPT_Analyzer --> Master_Combiner["Master Aggregator"]
    Claude_Analyzer --> Master_Combiner
    IDE_Redundancy --> Master_Combiner
    API_Optimizer --> Master_Combiner

    Master_Combiner --> Score_Calc["Weighted Score Calculator"]
    Master_Combiner --> Savings_Sum["Financial Aggregation"]

    Score_Calc --> Output["Final AuditResult Model"]
    Savings_Sum --> Output
```

---

## 5. Database Schema Design

SpendPilot's database contains two core tables hosted in Supabase:

### `audits` Table
Primary table storing all audit data. RLS allows public select (enabling shared links) but restricts inserts.

| Column | Type | Description |
| :--- | :--- | :--- |
| **`id`** | `UUID` (PK) | Unique audit identifier. |
| **`created_at`** | `TIMESTAMPTZ` | Timestamp of creation. Defaults to `NOW()`. |
| **`tools_data`** | `JSONB` | Array of raw tools inputted by user (plan, seats, spend). |
| **`monthly_savings`** | `NUMERIC(10,2)`| Total estimated monthly savings. |
| **`annual_savings`** | `NUMERIC(10,2)`| Total estimated annual savings (monthly * 12). |
| **`optimization_score`**| `INT` | Score (0-100) based on severity of overspend issues. |
| **`total_current_spend`**| `NUMERIC(10,2)`| Total initial monthly expenditure. |
| **`total_optimized_spend`**| `NUMERIC(10,2)`| Total monthly expenditure after recommendations. |
| **`recommendations`** | `JSONB` | Array of structured recommendation objects. |
| **`spend_breakdown`** | `JSONB` | Calculated percentages and colors for chart visualization. |
| **`team_size`** | `INT` | Reported team size. |
| **`use_case`** | `VARCHAR` | Reported use-case context. |
| **`summary`** | `TEXT` | AI-generated summary paragraph (cached). |

### `leads` Table
Lead capturing table. Relies on RLS permitting service insertions only.

| Column | Type | Description |
| :--- | :--- | :--- |
| **`id`** | `BIGINT` (PK) | Auto-incrementing lead identifier. |
| **`created_at`** | `TIMESTAMPTZ` | Timestamp of lead capture. |
| **`audit_id`** | `UUID` (FK) | Foreign key pointing to `audits.id`. |
| **`email`** | `VARCHAR` | Lowercase sanitized contact email. |
| **`company`** | `VARCHAR` | User-reported company name. |
| **`role`** | `VARCHAR` | User-reported job title/role. |
| **`team_size`** | `INT` | User-reported team size. |
