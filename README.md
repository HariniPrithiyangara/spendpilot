# SpendPilot — Full-Stack AI SaaS Spend Audit Tool

**SpendPilot** is a free, high-performance, conversion-focused financial optimization application built for early-stage startups and developer teams. It analyzes subscription plans and seat counts for 8 major AI developer utilities, identifies duplicate SaaS seat sprawl, calculates smart API model-routing savings, and compiles high-impact, AI-powered executive summary insights.

Built as an advanced acquisition engine for the **Credex Credit Network**, it demonstrates instant cost-saving value before encouraging founders to reinvest their saved runway into discounted frontier model API credits.

---

## 🚀 Key Features

* **Sub-10-Second Audit Wizard**: 3-step, zero-integration questionnaire collecting active tool decks, license scales, and target startup use cases.
* **Precise Math pricing Engine**: Individual analytical calculators for 8 major platforms mapped directly against official, cited vendor list pricing.
* **Cross-Tool Redundancy Scanning**: Identifies duplicate functional capability sprawl (such as simultaneous developer seats on Cursor + Copilot or Windsurf).
* **AI Summary Generator**: Leverages Google Gemini (`gemini-2.5-flash`) to generate professional, executive-level runway strategies, with offline caching and static fallback protection.
* **Lead Capture & Transactional Loop**: Captures business contacts without intrusive paywalls, dispatching fully formatted HTML reports via Resend.
* **Public report Sharing**: Strips all Personally Identifiable Information (PII) to enable proud founders to securely share their efficiency gains on social channels.

---

## 🛠️ Technology Stack

| Layer | Technologies | Key Features |
| :--- | :--- | :--- |
| **Frontend** | Next.js 15, TypeScript, Tailwind CSS, Zustand, Recharts | Dark theme, local state persistence, responsive vector charts. |
| **Backend** | FastAPI, Python 3.12, slowapi, Pytest | Decoupled computation engine, rate limiting, modular unit tests. |
| **Database**| Supabase (PostgreSQL) | Service-role integration, database schema, RLS protections. |
| **Services**| Google Gemini API, Resend SDK | AI narration insights, transactional mailer, API fallbacks. |

---

## 📂 Project Structure

```text
spendpilot/
├── .github/workflows/          # GitHub CI/CD pipelines
│   └── ci.yml                  # Linting (flake8) & testing (pytest) suite
├── backend/                    # FastAPI python Backend
│   ├── app/
│   │   ├── api/                # API router entry points (audit, report, leads, summary)
│   │   ├── database/           # Supabase client singleton setup
│   │   ├── schemas/            # Pydantic validation schemas
│   │   ├── services/           # Business logic (analytical engine, AI, email dispatches)
│   │   └── main.py             # Main FastAPI configuration & middleware setup
│   ├── tests/                  # Pytest unit tests for analytical algorithms
│   ├── .env                    # Local backend credentials
│   └── requirements.txt        # Backend dependencies
├── frontend/                   # Next.js TypeScript Frontend
│   ├── app/                    # Next.js App Router views (landing, wizard, reports, public share)
│   ├── components/             # Reusable UI cards, tables, wizards, and interactive donut charts
│   ├── lib/                    # Zustand store and canonical tool database
│   ├── services/               # API communications layer
│   ├── utils/                  # Tailwind formatting utilities
│   ├── types/                  # Typed interfaces matching Pydantic backend models
│   └── .env.local              # Local frontend credentials
└── [12 Documentation Files]   # Extensive strategic and technical manuals
```

---

## ⚙️ Environment Variables

### Backend Configuration (`backend/.env`)
Create a `.env` file under `backend/` and configure:
```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-public-key
SUPABASE_SERVICE_KEY=your-service-role-key
GOOGLE_API_KEY=your-gemini-key
GEMINI_MODEL=gemini-2.5-flash
RESEND_API_KEY=your-resend-key-optional
RESEND_FROM_EMAIL=onboarding@resend.dev
FRONTEND_URL=http://localhost:3000
APP_ENV=development
```

### Frontend Configuration (`frontend/.env.local`)
Create a `.env.local` file under `frontend/` and configure:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

---

## 🏁 Quick Start Guide (Monorepo Orchestrator)

SpendPilot is organized as an integrated monorepo. You can easily bootstrap and run both the frontend and backend simultaneously using the root-level scripts.

### 1. One-Time Setup & Installation
At the root of the `spendpilot/` directory, install all required dependencies (frontend `npm` packages, backend `venv`, and `requirements.txt`) with a single command:
```bash
# Install root orchestrator utilities
npm install

# Bootstrap frontend packages
cd frontend
npm install

# Bootstrap backend virtual environment
cd ../backend
python -m venv venv
.\venv\Scripts\pip install -r requirements.txt
```

### 2. Run Both Servers Concurrently
From the root `spendpilot/` directory, run both servers together with a single terminal window:
```bash
npm run dev
```
This launches:
* **Frontend**: Next.js 15 dev server on [http://localhost:3000](http://localhost:3000)
* **Backend**: FastAPI server on [http://localhost:8000](http://localhost:8000)

### 3. Verify Health Check
Ensure the backend is healthy by visiting [http://localhost:8000/health](http://localhost:8000/health).

### 4. Running Backend Tests
To run the automated calculation unit tests from the root folder:
```bash
npm run test:backend
```

---

## 📚 Strategic & Technical Documentation
SpendPilot is supported by 12 distinct strategic and engineering blueprints located in the repository root:

1. **[ARCHITECTURE.md](file:///c:/Users/harin/OneDrive/Desktop/intern/spendpilot/ARCHITECTURE.md)**: Diagrams representing high-level layouts, state flows, and DB schemas.
2. **[PRICING_DATA.md](file:///c:/Users/harin/OneDrive/Desktop/intern/spendpilot/PRICING_DATA.md)**: Sourced and cited subscription details and pricing URLs.
3. **[TESTS.md](file:///c:/Users/harin/OneDrive/Desktop/intern/spendpilot/TESTS.md)**: Unit test methodologies and backend automated validation plans.
4. **[DEVLOG.md](file:///c:/Users/harin/OneDrive/Desktop/intern/spendpilot/DEVLOG.md)**: 7-day developmental narrative and daily engineering logs.
5. **[REFLECTION.md](file:///c:/Users/harin/OneDrive/Desktop/intern/spendpilot/REFLECTION.md)**: Detailed technical reflections answering 5 major design questions.
6. **[PROMPTS.md](file:///c:/Users/harin/OneDrive/Desktop/intern/spendpilot/PROMPTS.md)**: LLM system prompts, safety guards, and few-shot formatting templates.
7. **[GTM.md](file:///c:/Users/harin/OneDrive/Desktop/intern/spendpilot/GTM.md)**: Startup distribution strategy, virality loops, and marketing directions.
8. **[ECONOMICS.md](file:///c:/Users/harin/OneDrive/Desktop/intern/spendpilot/ECONOMICS.md)**: Marginal operating projections and LTV:CAC brokerage ROI.
9. **[USER_INTERVIEWS.md](file:///c:/Users/harin/OneDrive/Desktop/intern/spendpilot/USER_INTERVIEWS.md)**: Structured representative logs of target customer interviews.
10. **[LANDING_COPY.md](file:///c:/Users/harin/OneDrive/Desktop/intern/spendpilot/LANDING_COPY.md)**: Conversion layouts, section copywriting, and transactional HTML.
11. **[METRICS.md](file:///c:/Users/harin/OneDrive/Desktop/intern/spendpilot/METRICS.md)**: Telemetry instrumentation schemas and funnel success criteria.
12. **[DEVELOPER_GUIDE.md](file:///c:/Users/harin/OneDrive/Desktop/intern/spendpilot/DEVELOPER_GUIDE.md)**: Standard contributor code quality checklists.
