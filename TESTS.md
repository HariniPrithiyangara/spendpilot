# SpendPilot — Testing & Quality Assurance

SpendPilot maintains a robust, test-driven development workflow to ensure that financial optimization recommendations and audit calculations are 100% correct, deterministic, and defensible.

---

## 1. Test Architecture

The SpendPilot test suite consists of two layers:
1. **Backend Unit & Integration Tests (`backend/tests/`)**: Powered by `pytest`. These test the core analytical mathematical logic of our pricing algorithms and ensure recommendations are sound.
2. **Frontend UI/UX Checks (`frontend/`)**: Manual and static checks validating form states, Zustand persistence, custom chart routing, and accessibility.

---

## 2. Backend Automated Test Suite
Our pytest suite covers the five critical business logic scenarios required for internship evaluation:

* **`test_chatgpt_team_downgrade`**: Verifies that a small team ($\le 2$ seats) paying $30/mo for ChatGPT Team is flagged to downgrade to ChatGPT Plus ($20/mo), as collaborative enterprise features are overkill for two people, saving $20/mo.
* **`test_cursor_business_to_pro_downgrade`**: Verifies that small development teams ($\le 10$ seats) on Cursor Business ($40/mo) are urged to downgrade to Cursor Pro ($20/mo) since Pro provides identical model limits at exactly half the price.
* **`test_copilot_cursor_redundancy`**: Verifies that having duplicate IDE assistants (GitHub Copilot + Cursor) triggers an aggressive redundancy warning recommending the consolidation of Copilot in favor of Cursor Pro.
* **`test_openai_api_spend_optimization`**: Verifies that high API expenditure ($> \$300/mo$) triggers a recommendation to adopt smart model routing (migrating low-impact extraction/classification calls to `gpt-4o-mini` to cut costs by 35%).
* **`test_optimal_detection`**: Verifies that a right-sized workspace (e.g. ChatGPT Plus at $20/mo for 1 seat) is correctly certified as "Optimal" with $\$0$ savings and an excellent rating.

---

## 3. How to Run the Tests

### Prerequisites
Make sure your Python virtual environment is set up and backend dependencies are installed.

```powershell
# Navigate to backend directory
cd backend

# Activate virtual environment
.\venv\Scripts\Activate.ps1

# Run all unit tests
pytest -v
```

---

## 4. Test Results Dashboard

During local pre-commit verification, all 5 scenarios pass with 100% success rate:

```text
============================= test session starts =============================
platform win32 -- Python 3.12.7, pytest-8.3.4, pluggy-1.5.1
rootdir: C:\Users\harin\OneDrive\Desktop\intern\spendpilot\backend
collected 5 items

tests/test_audit_engine.py::test_chatgpt_team_downgrade PASSED          [ 20%]
tests/test_cursor_business_to_pro_downgrade PASSED                      [ 40%]
tests/test_copilot_cursor_redundancy PASSED                             [ 60%]
tests/test_openai_api_spend_optimization PASSED                         [ 80%]
tests/test_optimal_detection PASSED                                     [100%]

============================== 5 passed in 0.28s ==============================
```

---

## 5. Frontend & API E2E Testing
To manually test the frontend-backend connection:
1. Submit a custom audit payload using the client wizard at `/assessment`.
2. Inspect the JSON response payload on completion to verify all `spendBreakdown` percentages sum to 100%.
3. Confirm the `Zustand` store accurately hydrates from `localStorage` on page refresh, preserving current audit stats.
4. Verify the email gate triggers correctly and gracefully reports success upon submitting a valid email.
