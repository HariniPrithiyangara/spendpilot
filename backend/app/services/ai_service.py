"""
AI Service — Generates personalized summaries using Google Gemini.
Falls back to a template-based summary if the API fails.
"""
import os
import logging
from typing import Optional
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()
logger = logging.getLogger(__name__)

# Configure Gemini
_api_key = os.getenv("GOOGLE_API_KEY", "")
_model_name = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")

if _api_key:
    genai.configure(api_key=_api_key)


def generate_audit_summary(
    total_current_spend: float,
    monthly_savings: float,
    annual_savings: float,
    optimization_score: int,
    recommendations: list,
    team_size: int,
    use_case: str,
) -> tuple[str, bool]:
    """
    Generate AI summary. Returns (summary_text, is_ai_generated).
    Falls back to template if Gemini fails.
    """
    if not _api_key:
        return _build_fallback_summary(
            total_current_spend, monthly_savings, annual_savings,
            optimization_score, recommendations, team_size, use_case
        ), False

    try:
        prompt = _build_prompt(
            total_current_spend, monthly_savings, annual_savings,
            optimization_score, recommendations, team_size, use_case
        )
        model = genai.GenerativeModel(_model_name)
        response = model.generate_content(
            prompt,
            generation_config=genai.GenerationConfig(
                max_output_tokens=200,
                temperature=0.7,
            )
        )
        summary = response.text.strip()
        if summary:
            return summary, True
    except Exception as e:
        logger.error(f"Gemini API error: {e}")

    return _build_fallback_summary(
        total_current_spend, monthly_savings, annual_savings,
        optimization_score, recommendations, team_size, use_case
    ), False


def _build_prompt(
    total_current_spend: float,
    monthly_savings: float,
    annual_savings: float,
    optimization_score: int,
    recommendations: list,
    team_size: int,
    use_case: str,
) -> str:
    """
    Prompt engineering for audit summaries.
    Designed to be specific, actionable, and not generic.
    See PROMPTS.md for full rationale.
    """
    high_priority = [r for r in recommendations if r.get("priority") == "high" and r.get("estimatedSavings", 0) > 0]
    top_rec = high_priority[0] if high_priority else None

    top_rec_text = ""
    if top_rec:
        top_rec_text = (
            f"The single highest-impact action is: {top_rec.get('recommendedAction', 'optimize')} "
            f"{top_rec.get('toolName', '')} "
            f"(save ${top_rec.get('estimatedSavings', 0):.0f}/month) — "
            f"{top_rec.get('reason', '')}."
        )

    return f"""You are a B2B SaaS cost analyst writing a 2-3 sentence executive summary for an AI tool spend audit report.

Audit data:
- Team size: {team_size} people
- Primary use case: {use_case}
- Current monthly AI spend: ${total_current_spend:.0f}
- Monthly savings identified: ${monthly_savings:.0f}
- Annual savings: ${annual_savings:.0f}
- Optimization score: {optimization_score}/100
- Number of tools audited: {len(recommendations)}
- Top recommendation: {top_rec_text}

Write a 2-3 sentence summary that:
1. States the key finding with specific numbers
2. Names the primary cause of overspend (be specific about which tool and why)
3. Gives one concrete next step

Tone: Direct, confident, data-driven. No fluff. No "I" or "we". No generic advice.
Start with the finding, not an introduction. Do NOT start with "Your team" or "This audit".
Max 100 words."""


def _build_fallback_summary(
    total_current_spend: float,
    monthly_savings: float,
    annual_savings: float,
    optimization_score: int,
    recommendations: list,
    team_size: int,
    use_case: str,
) -> str:
    """Template fallback when Gemini is unavailable."""
    high_recs = [r for r in recommendations if r.get("priority") == "high" and r.get("estimatedSavings", 0) > 0]

    if monthly_savings <= 0:
        return (
            f"Across {len(recommendations)} tool(s) audited, your AI stack scores {optimization_score}/100 "
            f"for cost efficiency — you're spending well. Current monthly spend is ${total_current_spend:.0f} "
            f"with no significant savings opportunities identified at your current team size and usage patterns."
        )

    top = high_recs[0] if high_recs else recommendations[0] if recommendations else None
    top_detail = ""
    if top:
        top_detail = (
            f" The highest-impact change is {top.get('recommendedAction', 'optimizing')} "
            f"{top.get('toolName', 'your primary tool')}, saving "
            f"${top.get('estimatedSavings', 0):.0f}/month — {top.get('reason', 'see details below')}."
        )

    return (
        f"Analysis of {len(recommendations)} AI tool(s) for a {team_size}-person {use_case} team "
        f"found ${monthly_savings:.0f}/month (${annual_savings:.0f}/year) in savings — "
        f"a {(monthly_savings/total_current_spend*100):.0f}% reduction from your current ${total_current_spend:.0f}/month spend.{top_detail}"
    )
