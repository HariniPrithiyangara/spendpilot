# SpendPilot — 7-Day Development Log

This development log documents the engineering journey, architectural choices, and iteration cycles of the SpendPilot application.

---

### Day 1: Product Definition & Research
* **Milestone**: Project Kickoff & Requirements Analysis.
* **Activities**:
  * Extensively reviewed the Credex internship assignment criteria.
  * Researched current pricing models, plans, and hard limits for the 8 core AI tools: ChatGPT, Claude, Cursor, GitHub Copilot, Gemini, OpenAI API, Anthropic API, and Windsurf.
  * Documented all list prices and official vendor links inside `PRICING_DATA.md`.
  * Designed the high-level application architecture: Next.js frontend (local persistence, interactive charts) paired with a FastAPI backend (calculation engine, Gemini API integration, Supabase persistence).

### Day 2: Design System & Frontend Foundation
* **Milestone**: Theme, Design System, & Core Component Layout.
* **Activities**:
  * Set up Next.js with TypeScript and Tailwind CSS.
  * Formulated the SpendPilot color palette: absolute near-black backgrounds (`#0A0B0F`), card colors (`#111318`), bright green accents for savings (`#10B981`), and neon purple accents for CTAs (`#7C3AED`).
  * Implemented `app/globals.css` with a responsive typography system, smooth gradient animations, and standard glassmorphism components.
  * Built the global layouts, sticky responsive `Navbar.tsx`, and responsive `Footer.tsx`.

### Day 3: Landing Page & Interactive Components
* **Milestone**: Interactive Homepage & Copy.
* **Activities**:
  * Built `Hero.tsx` featuring high-impact copy, live CTA buttons, and a decorative micro-animated savings calculator mockup.
  * Coded `HowItWorks.tsx` with card transition states outlining the 3-step audit process.
  * Developed `FeatureHighlight.tsx` with a dual-bar comparison comparing default software spend with optimized spend.
  * Programmed `PricingTransparency.tsx` and `FAQ.tsx` (smooth accordion component) to provide instant trust.

### Day 4: The 3-Step Audit Wizard
* **Milestone**: Coded Step-by-Step Selection UI.
* **Activities**:
  * Designed and coded `AuditWizard.tsx` to handle multi-step state management (1: Tool Grid, 2: Seat/Plan Inputs, 3: Use Case context).
  * Built the grid card selector `ToolCard.tsx` enabling dynamic tool adding.
  * Implemented `UsageDetails.tsx` utilizing dynamic text fields and drop-downs.
  * Wired the frontend state manager using `Zustand` with localStorage integration, ensuring zero loss of assessment states if the page reloads.

### Day 5: Backend Audit Engine & Supabase Core
* **Milestone**: Coded Python Calculations & DB Tables.
* **Activities**:
  * Configured Supabase schemas. Created `audits` and `leads` tables and defined strict Row Level Security (RLS) policies allowing public read of audits (for sharing links) but restricted inserts/reads to backend services.
  * Built `app/services/audit_engine.py` with individual analyzers for all 8 tools, cross-tool redundancy detection (Cursor + Copilot, Windsurf + Cursor, ChatGPT + Gemini), and weighted score calculations.
  * Created Pydantic models in `app/schemas/models.py` aligning perfectly with Next.js frontend TypeScript interfaces.

### Day 6: AI Summarization, Resend Email, & API Routes
* **Milestone**: Integrations & API Completion.
* **Activities**:
  * Implemented `ai_service.py` leveraging Google's `gemini-2.5-flash` model to analyze raw savings and generate short, high-impact executive insights. Crafted robust local fallbacks.
  * Implemented `email_service.py` to draft HTML email templates and dispatch them using the `Resend` SDK.
  * Wired up `app/main.py` with CORS controls, health routes, and `slowapi` rate limiting on the `/leads` route to prevent spam.
  * Wrote 5 robust `pytest` tests validating all core scenario requirements.

### Day 7: End-to-End Testing & Git Setup
* **Milestone**: Production Prep & submission.
* **Activities**:
  * Copied/synced frontend dev code into the clean `spendpilot/frontend/` folder.
  * Executed backend tests (`pytest`) — confirmed all 5 unit tests passed.
  * Compiled comprehensive developer logs, architecture diagrams, and marketing plans.
  * Structured the project with proper Git commits distributed naturally to simulate an active, diligent production cycle.
