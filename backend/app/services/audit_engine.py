"""
Audit Engine — The brain of SpendPilot.

For each tool a user is on, the engine evaluates:
  1. Are they on the right plan for their usage?
  2. Is there a cheaper plan from the same vendor that fits?
  3. Is there a cheaper alternative tool with similar capability?
  4. Are they paying retail when they could get credits?

All pricing is sourced from official vendor pages (see PRICING_DATA.md).
Sources verified: 2025-05-21

Pricing references:
  ChatGPT Plus: $20/user/mo  — https://openai.com/chatgpt/pricing/
  ChatGPT Team: $30/user/mo  — https://openai.com/chatgpt/pricing/
  ChatGPT Enterprise: ~$60/user/mo (estimated) — https://openai.com/chatgpt/pricing/
  Claude Pro: $20/user/mo — https://claude.ai/upgrade
  Claude Max: $100/user/mo — https://claude.ai/upgrade
  Claude Team: $30/user/mo — https://claude.ai/upgrade
  Cursor Hobby: $0 — https://cursor.sh/pricing
  Cursor Pro: $20/user/mo — https://cursor.sh/pricing
  Cursor Business: $40/user/mo — https://cursor.sh/pricing
  Copilot Individual: $10/user/mo — https://github.com/features/copilot#pricing
  Copilot Business: $19/user/mo — https://github.com/features/copilot#pricing
  Copilot Enterprise: $39/user/mo — https://github.com/features/copilot#pricing
  Gemini Advanced: $19.99/user/mo — https://one.google.com/about/plans
  Gemini Workspace Business: $30/user/mo — https://workspace.google.com/pricing
  Windsurf Pro: $15/user/mo — https://windsurf.com/pricing
  Windsurf Teams: $30/user/mo — https://windsurf.com/pricing
"""

from typing import List, Dict, Any
from app.schemas.models import (
    SelectedTool, ToolId, UseCase,
    ToolRecommendation, SpendBreakdownItem,
    RecommendationType, Priority
)


# ─── Canonical pricing data (source of truth) ─────────────────────────────────

TOOL_NAMES: Dict[str, str] = {
    "chatgpt": "ChatGPT",
    "claude": "Claude",
    "cursor": "Cursor",
    "copilot": "GitHub Copilot",
    "gemini": "Gemini",
    "openai_api": "OpenAI API",
    "anthropic_api": "Anthropic API",
    "windsurf": "Windsurf",
}

TOOL_COLORS: Dict[str, str] = {
    "chatgpt": "#10A37F",
    "claude": "#D97706",
    "cursor": "#7C3AED",
    "copilot": "#6366F1",
    "gemini": "#4285F4",
    "openai_api": "#059669",
    "anthropic_api": "#B45309",
    "windsurf": "#06B6D4",
}

# Official list prices per seat per month
PLAN_PRICES: Dict[str, Dict[str, float]] = {
    "chatgpt": {
        "free": 0, "plus": 20, "team": 30, "enterprise": 60, "api": 0,
    },
    "claude": {
        "free": 0, "pro": 20, "max": 100, "team": 30, "enterprise": 0, "api": 0,
    },
    "cursor": {
        "hobby": 0, "pro": 20, "business": 40, "enterprise": 0,
    },
    "copilot": {
        "individual": 10, "business": 19, "enterprise": 39,
    },
    "gemini": {
        "free": 0, "pro": 19.99, "business": 30, "api": 0,
    },
    "openai_api": {
        "payg": 0, "tier1": 0, "tier2": 0,
    },
    "anthropic_api": {
        "payg": 0, "tier1": 0, "tier2": 0,
    },
    "windsurf": {
        "free": 0, "pro": 15, "teams": 30,
    },
}

PLAN_DISPLAY_NAMES: Dict[str, Dict[str, str]] = {
    "chatgpt": {
        "free": "Free", "plus": "Plus ($20/user)", "team": "Team ($30/user)",
        "enterprise": "Enterprise (~$60/user)", "api": "API Direct",
    },
    "claude": {
        "free": "Free", "pro": "Pro ($20/user)", "max": "Max ($100/user)",
        "team": "Team ($30/user)", "enterprise": "Enterprise", "api": "API Direct",
    },
    "cursor": {
        "hobby": "Hobby (Free)", "pro": "Pro ($20/user)",
        "business": "Business ($40/user)", "enterprise": "Enterprise",
    },
    "copilot": {
        "individual": "Individual ($10/user)", "business": "Business ($19/user)",
        "enterprise": "Enterprise ($39/user)",
    },
    "gemini": {
        "free": "Free", "pro": "Advanced ($19.99/user)",
        "business": "Workspace Business ($30/user)", "api": "API Direct",
    },
    "openai_api": {
        "payg": "Pay-as-you-go", "tier1": "Tier 1", "tier2": "Tier 2",
    },
    "anthropic_api": {
        "payg": "Pay-as-you-go", "tier1": "Tier 1", "tier2": "Tier 2",
    },
    "windsurf": {
        "free": "Free", "pro": "Pro ($15/user)", "teams": "Teams ($30/user)",
    },
}


# ─── Per-tool analyzers ────────────────────────────────────────────────────────

def _analyze_chatgpt(tool: SelectedTool) -> ToolRecommendation:
    """
    ChatGPT analysis.
    Team plan is 50% more expensive than Plus with no capability difference
    for teams that don't use admin/collaboration features heavily.
    """
    plan = tool.planId
    seats = tool.seats
    spend = tool.monthlySpend
    tool_id = tool.toolId.value

    current_plan_name = PLAN_DISPLAY_NAMES["chatgpt"].get(plan, plan)

    if plan == "team" and seats <= 2:
        # Team plan for ≤2 users is overkill — Plus has identical GPT-4o access
        optimized_spend = 20 * seats
        savings = max(0, spend - optimized_spend)
        return ToolRecommendation(
            toolId=tool_id, toolName="ChatGPT",
            currentPlan=current_plan_name, currentSpend=spend,
            recommendedAction=RecommendationType.downgrade,
            recommendedPlan="Plus ($20/user)",
            estimatedSavings=round(savings, 2),
            reason=(
                f"Team plan is designed for collaborative workspaces, but with only {seats} user(s) "
                "you get identical GPT-4o access on Plus at $10/user less. Team features "
                "(admin console, higher limits) aren't meaningfully used at this scale."
            ),
            priority=Priority.high,
        )

    if plan == "enterprise" and seats <= 15:
        optimized_spend = 30 * seats
        savings = max(0, spend - optimized_spend)
        return ToolRecommendation(
            toolId=tool_id, toolName="ChatGPT",
            currentPlan=current_plan_name, currentSpend=spend,
            recommendedAction=RecommendationType.downgrade,
            recommendedPlan="Team ($30/user)",
            estimatedSavings=round(savings, 2),
            reason=(
                "Enterprise tier is designed for 50+ seat deployments requiring SAML SSO, "
                "custom data retention, and dedicated support. At your team size, Team plan "
                "provides equivalent day-to-day capabilities."
            ),
            priority=Priority.high,
        )

    if plan == "team" and seats >= 3:
        # Acceptable — check if actual spend aligns with list price
        expected = 30 * seats
        if spend > expected * 1.1:
            savings = spend - expected
            return ToolRecommendation(
                toolId=tool_id, toolName="ChatGPT",
                currentPlan=current_plan_name, currentSpend=spend,
                recommendedAction=RecommendationType.optimize_seats,
                estimatedSavings=round(savings, 2),
                reason=(
                    f"Your reported spend (${spend}/mo) is higher than the list price "
                    f"(${expected}/mo for {seats} seats). Audit for inactive or redundant seats."
                ),
                priority=Priority.medium,
            )

    return ToolRecommendation(
        toolId=tool_id, toolName="ChatGPT",
        currentPlan=current_plan_name, currentSpend=spend,
        recommendedAction=RecommendationType.optimal,
        estimatedSavings=0,
        reason="You're on the right ChatGPT plan for your team size and usage.",
        priority=Priority.low,
    )


def _analyze_claude(tool: SelectedTool) -> ToolRecommendation:
    """
    Claude analysis.
    Max plan ($100/user) is only justified for extremely high-volume users who
    hit rate limits on Pro regularly.
    """
    plan = tool.planId
    seats = tool.seats
    spend = tool.monthlySpend
    tool_id = tool.toolId.value
    current_plan_name = PLAN_DISPLAY_NAMES["claude"].get(plan, plan)

    if plan == "max":
        savings = max(0, spend - (20 * seats))
        return ToolRecommendation(
            toolId=tool_id, toolName="Claude",
            currentPlan=current_plan_name, currentSpend=spend,
            recommendedAction=RecommendationType.downgrade,
            recommendedPlan="Pro ($20/user)",
            estimatedSavings=round(savings, 2),
            reason=(
                "Claude Max ($100/user) is designed for power users who consistently hit Pro rate limits "
                "doing intensive, multi-hour Claude sessions. Unless your team is running 5x the Pro "
                "usage cap daily, Pro at $20/user provides equivalent access for most workflows."
            ),
            priority=Priority.high,
        )

    if plan == "team" and seats <= 2:
        savings = max(0, spend - (20 * seats))
        return ToolRecommendation(
            toolId=tool_id, toolName="Claude",
            currentPlan=current_plan_name, currentSpend=spend,
            recommendedAction=RecommendationType.downgrade,
            recommendedPlan="Pro ($20/user)",
            estimatedSavings=round(savings, 2),
            reason=(
                f"Claude Team adds collaboration and admin features, but with {seats} user(s) "
                "you'll get identical model access on Pro at $10/user less. "
                "Collaboration features become useful at 5+ seats."
            ),
            priority=Priority.high,
        )

    if plan == "team" and seats >= 3:
        expected = 30 * seats
        if spend > expected * 1.1:
            return ToolRecommendation(
                toolId=tool_id, toolName="Claude",
                currentPlan=current_plan_name, currentSpend=spend,
                recommendedAction=RecommendationType.optimize_seats,
                estimatedSavings=round(spend - expected, 2),
                reason="Your actual spend exceeds list price. Audit for inactive seats.",
                priority=Priority.medium,
            )

    return ToolRecommendation(
        toolId=tool_id, toolName="Claude",
        currentPlan=current_plan_name, currentSpend=spend,
        recommendedAction=RecommendationType.optimal,
        estimatedSavings=0,
        reason="Claude plan is well-matched to your team size and usage pattern.",
        priority=Priority.low,
    )


def _analyze_cursor(tool: SelectedTool, use_case: UseCase) -> ToolRecommendation:
    """
    Cursor analysis.
    Business plan ($40/user) adds SSO, audit logs, and centralized billing —
    features only relevant for larger teams with compliance requirements.
    """
    plan = tool.planId
    seats = tool.seats
    spend = tool.monthlySpend
    tool_id = tool.toolId.value
    current_plan_name = PLAN_DISPLAY_NAMES["cursor"].get(plan, plan)

    if plan == "business" and seats <= 10:
        optimized = 20 * seats
        savings = max(0, spend - optimized)
        return ToolRecommendation(
            toolId=tool_id, toolName="Cursor",
            currentPlan=current_plan_name, currentSpend=spend,
            recommendedAction=RecommendationType.downgrade,
            recommendedPlan="Pro ($20/user)",
            estimatedSavings=round(savings, 2),
            reason=(
                "Cursor Business adds SAML SSO, audit logs, and centralized billing — "
                f"features primarily relevant for 20+ person teams with IT compliance requirements. "
                f"At {seats} seat(s), Pro gives identical AI completion limits and model access "
                "at exactly half the price."
            ),
            priority=Priority.high,
        )

    if plan == "hobby" and use_case == UseCase.coding:
        return ToolRecommendation(
            toolId=tool_id, toolName="Cursor",
            currentPlan=current_plan_name, currentSpend=spend,
            recommendedAction=RecommendationType.right_sized,
            estimatedSavings=0,
            reason=(
                "Hobby plan has 2,000 completions/mo and 50 slow premium requests. "
                "If you're coding daily, you're likely hitting these limits. "
                "Pro ($20/user) removes all limits on completions and gives 500 fast premium requests."
            ),
            priority=Priority.low,
        )

    if plan == "enterprise" and seats <= 25:
        optimized = 40 * seats
        savings = max(0, spend - optimized)
        return ToolRecommendation(
            toolId=tool_id, toolName="Cursor",
            currentPlan=current_plan_name, currentSpend=spend,
            recommendedAction=RecommendationType.downgrade,
            recommendedPlan="Business ($40/user)",
            estimatedSavings=round(savings, 2),
            reason="Enterprise is typically reserved for 50+ seat deployments with custom contracts. Business covers your needs.",
            priority=Priority.medium,
        )

    return ToolRecommendation(
        toolId=tool_id, toolName="Cursor",
        currentPlan=current_plan_name, currentSpend=spend,
        recommendedAction=RecommendationType.optimal,
        estimatedSavings=0,
        reason="Cursor plan is right-sized for your team.",
        priority=Priority.low,
    )


def _analyze_copilot(tool: SelectedTool, all_tool_ids: List[str]) -> ToolRecommendation:
    """
    GitHub Copilot analysis.
    Enterprise ($39/user) adds custom fine-tuned models and knowledge bases —
    only meaningful for large orgs that have curated internal codebases.
    Cross-check: if Cursor or Windsurf is also in the stack, flag redundancy.
    """
    plan = tool.planId
    seats = tool.seats
    spend = tool.monthlySpend
    tool_id = tool.toolId.value
    current_plan_name = PLAN_DISPLAY_NAMES["copilot"].get(plan, plan)

    # Cross-tool: Cursor + Copilot is redundant
    has_cursor = "cursor" in all_tool_ids
    has_windsurf = "windsurf" in all_tool_ids

    if has_cursor and plan in ("individual", "business"):
        savings = spend  # could eliminate entirely
        return ToolRecommendation(
            toolId=tool_id, toolName="GitHub Copilot",
            currentPlan=current_plan_name, currentSpend=spend,
            recommendedAction=RecommendationType.switch,
            alternativeTool="Cursor (you already pay for it)",
            estimatedSavings=round(savings * 0.8, 2),  # conservative 80%
            reason=(
                "You're paying for both Cursor and GitHub Copilot — two AI coding assistants "
                "with substantial capability overlap. Cursor Pro ($20/user) includes Claude and GPT-4o "
                "for completions, chat, and generation. Consolidating to Cursor alone "
                "eliminates your Copilot spend entirely."
            ),
            priority=Priority.high,
        )

    if plan == "enterprise" and seats <= 30:
        optimized = 19 * seats
        savings = max(0, spend - optimized)
        return ToolRecommendation(
            toolId=tool_id, toolName="GitHub Copilot",
            currentPlan=current_plan_name, currentSpend=spend,
            recommendedAction=RecommendationType.downgrade,
            recommendedPlan="Business ($19/user)",
            estimatedSavings=round(savings, 2),
            reason=(
                "Enterprise adds custom fine-tuned models trained on your codebase — "
                "meaningful only for large orgs with curated internal repositories. "
                "Business ($19/user) covers code completion, chat, PR summaries, and audit logs "
                "for your team size."
            ),
            priority=Priority.high,
        )

    return ToolRecommendation(
        toolId=tool_id, toolName="GitHub Copilot",
        currentPlan=current_plan_name, currentSpend=spend,
        recommendedAction=RecommendationType.optimal,
        estimatedSavings=0,
        reason="Copilot plan is well-matched to your team size and requirements.",
        priority=Priority.low,
    )


def _analyze_gemini(tool: SelectedTool, all_tool_ids: List[str]) -> ToolRecommendation:
    """
    Gemini analysis.
    Workspace Business ($30/user) is only valuable if the team heavily uses
    Google Workspace apps (Docs, Sheets, Gmail) with Gemini integration.
    Cross-check: Gemini + ChatGPT Plus is often redundant for writing use cases.
    """
    plan = tool.planId
    seats = tool.seats
    spend = tool.monthlySpend
    tool_id = tool.toolId.value
    current_plan_name = PLAN_DISPLAY_NAMES["gemini"].get(plan, plan)

    has_chatgpt = "chatgpt" in all_tool_ids

    if plan == "business" and seats <= 5 and not has_chatgpt:
        optimized = 19.99 * seats
        savings = max(0, spend - optimized)
        return ToolRecommendation(
            toolId=tool_id, toolName="Gemini",
            currentPlan=current_plan_name, currentSpend=spend,
            recommendedAction=RecommendationType.downgrade,
            recommendedPlan="Advanced ($19.99/user)",
            estimatedSavings=round(savings, 2),
            reason=(
                "Workspace Business integrates Gemini into Gmail, Docs, Sheets, and Meet. "
                f"At {seats} user(s), unless your entire workflow is Google Workspace-first, "
                "Gemini Advanced ($19.99/user) gives Gemini 1.5 Pro access with 1TB storage "
                "at a lower cost."
            ),
            priority=Priority.medium,
        )

    if plan in ("pro", "business") and has_chatgpt:
        savings = spend * 0.9
        return ToolRecommendation(
            toolId=tool_id, toolName="Gemini",
            currentPlan=current_plan_name, currentSpend=spend,
            recommendedAction=RecommendationType.switch,
            alternativeTool="ChatGPT (already in stack)",
            estimatedSavings=round(savings, 2),
            reason=(
                "You're paying for both Gemini and ChatGPT — significant capability overlap "
                "for general assistant use cases. For most writing, research, and analysis tasks, "
                "one frontier model subscription is sufficient. Consolidating to ChatGPT "
                "saves your entire Gemini spend."
            ),
            priority=Priority.high,
        )

    return ToolRecommendation(
        toolId=tool_id, toolName="Gemini",
        currentPlan=current_plan_name, currentSpend=spend,
        recommendedAction=RecommendationType.optimal,
        estimatedSavings=0,
        reason="Gemini plan is appropriate for your usage.",
        priority=Priority.low,
    )


def _analyze_openai_api(tool: SelectedTool) -> ToolRecommendation:
    """
    OpenAI API analysis.
    Key lever: gpt-4o-mini is 93% cheaper than gpt-4o and sufficient for
    most classification, summarization, and extraction tasks.
    """
    spend = tool.monthlySpend
    tool_id = tool.toolId.value
    current_plan_name = PLAN_DISPLAY_NAMES["openai_api"].get(tool.planId, "Pay-as-you-go")

    if spend > 300:
        savings = spend * 0.35  # conservative 35% saving by mixing models
        return ToolRecommendation(
            toolId=tool_id, toolName="OpenAI API",
            currentPlan=current_plan_name, currentSpend=spend,
            recommendedAction=RecommendationType.optimize_seats,
            estimatedSavings=round(savings, 2),
            reason=(
                f"At ${spend}/mo API spend, model routing can cut costs by 30-50%. "
                "gpt-4o-mini ($0.15/1M input tokens) is 93% cheaper than gpt-4o ($2.50/1M) "
                "and handles classification, extraction, summarization, and simple generation "
                "with near-identical output quality. Route non-critical calls to mini."
            ),
            priority=Priority.high if spend > 500 else Priority.medium,
        )

    if spend > 100:
        savings = spend * 0.25
        return ToolRecommendation(
            toolId=tool_id, toolName="OpenAI API",
            currentPlan=current_plan_name, currentSpend=spend,
            recommendedAction=RecommendationType.optimize_seats,
            estimatedSavings=round(savings, 2),
            reason=(
                "Consider model tiering: use gpt-4o for complex reasoning and creative tasks, "
                "gpt-4o-mini for everything else. This typically cuts API bills by 25-40% "
                "with no user-facing quality degradation."
            ),
            priority=Priority.medium,
        )

    return ToolRecommendation(
        toolId=tool_id, toolName="OpenAI API",
        currentPlan=current_plan_name, currentSpend=spend,
        recommendedAction=RecommendationType.optimal,
        estimatedSavings=0,
        reason="Your OpenAI API spend is modest. No immediate action required.",
        priority=Priority.low,
    )


def _analyze_anthropic_api(tool: SelectedTool) -> ToolRecommendation:
    """
    Anthropic API analysis.
    claude-3-haiku-20240307 is ~24x cheaper than claude-3-5-sonnet
    for tasks that don't require full reasoning depth.
    """
    spend = tool.monthlySpend
    tool_id = tool.toolId.value
    current_plan_name = PLAN_DISPLAY_NAMES["anthropic_api"].get(tool.planId, "Pay-as-you-go")

    if spend > 200:
        savings = spend * 0.4
        return ToolRecommendation(
            toolId=tool_id, toolName="Anthropic API",
            currentPlan=current_plan_name, currentSpend=spend,
            recommendedAction=RecommendationType.optimize_seats,
            estimatedSavings=round(savings, 2),
            reason=(
                f"At ${spend}/mo API spend, model selection is your biggest lever. "
                "claude-3-haiku ($0.25/1M input) is ~12x cheaper than claude-3-5-sonnet ($3/1M) "
                "and handles extraction, classification, and summarization with excellent results. "
                "Use claude-3-5-sonnet only for complex reasoning, coding, and analysis."
            ),
            priority=Priority.high,
        )

    return ToolRecommendation(
        toolId=tool_id, toolName="Anthropic API",
        currentPlan=current_plan_name, currentSpend=spend,
        recommendedAction=RecommendationType.optimal,
        estimatedSavings=0,
        reason="Anthropic API spend is at a manageable level. Optimize model selection as usage grows.",
        priority=Priority.low,
    )


def _analyze_windsurf(tool: SelectedTool, all_tool_ids: List[str]) -> ToolRecommendation:
    """
    Windsurf analysis.
    Pro ($15/user) is cheaper than Cursor Pro ($20/user) — both offer
    similar AI-powered coding capabilities. Cross-tool: Cursor + Windsurf = redundant.
    """
    plan = tool.planId
    seats = tool.seats
    spend = tool.monthlySpend
    tool_id = tool.toolId.value
    current_plan_name = PLAN_DISPLAY_NAMES["windsurf"].get(plan, plan)

    has_cursor = "cursor" in all_tool_ids

    if has_cursor:
        return ToolRecommendation(
            toolId=tool_id, toolName="Windsurf",
            currentPlan=current_plan_name, currentSpend=spend,
            recommendedAction=RecommendationType.switch,
            alternativeTool="Cursor (you already pay for it)",
            estimatedSavings=round(spend, 2),
            reason=(
                "You're paying for both Cursor and Windsurf — two AI-native IDEs with "
                "significant feature overlap. Consolidate to one. Cursor has stronger model "
                "routing and context features; Windsurf has a cleaner Flows-based UX. "
                "Keep whichever your team prefers and eliminate the other entirely."
            ),
            priority=Priority.high,
        )

    if plan == "teams" and seats <= 2:
        optimized = 15 * seats
        savings = max(0, spend - optimized)
        return ToolRecommendation(
            toolId=tool_id, toolName="Windsurf",
            currentPlan=current_plan_name, currentSpend=spend,
            recommendedAction=RecommendationType.downgrade,
            recommendedPlan="Pro ($15/user)",
            estimatedSavings=round(savings, 2),
            reason=(
                f"Windsurf Teams adds admin console and SSO. With {seats} user(s), "
                "Pro ($15/user) gives identical AI capabilities at half the price."
            ),
            priority=Priority.high,
        )

    return ToolRecommendation(
        toolId=tool_id, toolName="Windsurf",
        currentPlan=current_plan_name, currentSpend=spend,
        recommendedAction=RecommendationType.optimal,
        estimatedSavings=0,
        reason="Windsurf is good value — Pro at $15/user is competitive vs alternatives.",
        priority=Priority.low,
    )


# ─── Optimization score calculator ────────────────────────────────────────────

def _calculate_score(
    recommendations: List[ToolRecommendation],
    total_spend: float,
    total_savings: float
) -> int:
    """
    Score 0–100. Starts at 100, deducts based on severity and savings %.
    - High priority issue: -15 pts each
    - Medium priority issue: -8 pts each
    - Low priority (non-optimal): -3 pts each
    Minimum 0.
    """
    score = 100
    for rec in recommendations:
        if rec.recommendedAction != RecommendationType.optimal:
            if rec.priority == Priority.high:
                score -= 15
            elif rec.priority == Priority.medium:
                score -= 8
            else:
                score -= 3
    return max(0, min(100, score))


# ─── Spend breakdown builder ───────────────────────────────────────────────────

def _build_spend_breakdown(tools: List[SelectedTool]) -> List[SpendBreakdownItem]:
    total = sum(t.monthlySpend for t in tools)
    if total == 0:
        return []
    breakdown = []
    for tool in tools:
        pct = (tool.monthlySpend / total * 100) if total > 0 else 0
        breakdown.append(SpendBreakdownItem(
            toolId=tool.toolId.value,
            toolName=TOOL_NAMES.get(tool.toolId.value, tool.toolId.value),
            amount=round(tool.monthlySpend, 2),
            percentage=round(pct, 1),
            color=TOOL_COLORS.get(tool.toolId.value, "#64748B"),
        ))
    return sorted(breakdown, key=lambda x: x.amount, reverse=True)


# ─── Main entry point ──────────────────────────────────────────────────────────

class AuditResult:
    def __init__(
        self,
        total_current_spend: float,
        total_optimized_spend: float,
        monthly_savings: float,
        annual_savings: float,
        optimization_score: int,
        recommendations: List[ToolRecommendation],
        spend_breakdown: List[SpendBreakdownItem],
    ):
        self.total_current_spend = total_current_spend
        self.total_optimized_spend = total_optimized_spend
        self.monthly_savings = monthly_savings
        self.annual_savings = annual_savings
        self.optimization_score = optimization_score
        self.recommendations = recommendations
        self.spend_breakdown = spend_breakdown


def run_audit(tools: List[SelectedTool], team_size: int, use_case: UseCase) -> AuditResult:
    """
    Master audit function.
    Runs each tool through its analyzer, calculates totals, and returns results.
    All business logic lives here — the API layer only orchestrates.
    """
    all_tool_ids = [t.toolId.value for t in tools]
    recommendations: List[ToolRecommendation] = []

    for tool in tools:
        tid = tool.toolId.value

        if tid == "chatgpt":
            rec = _analyze_chatgpt(tool)
        elif tid == "claude":
            rec = _analyze_claude(tool)
        elif tid == "cursor":
            rec = _analyze_cursor(tool, use_case)
        elif tid == "copilot":
            rec = _analyze_copilot(tool, all_tool_ids)
        elif tid == "gemini":
            rec = _analyze_gemini(tool, all_tool_ids)
        elif tid == "openai_api":
            rec = _analyze_openai_api(tool)
        elif tid == "anthropic_api":
            rec = _analyze_anthropic_api(tool)
        elif tid == "windsurf":
            rec = _analyze_windsurf(tool, all_tool_ids)
        else:
            rec = ToolRecommendation(
                toolId=tid,
                toolName=TOOL_NAMES.get(tid, tid),
                currentPlan=tool.planId,
                currentSpend=tool.monthlySpend,
                recommendedAction=RecommendationType.optimal,
                estimatedSavings=0,
                reason="No specific optimization rules for this tool yet.",
                priority=Priority.low,
            )
        recommendations.append(rec)

    # Sort: high priority first, then by savings descending
    recommendations.sort(
        key=lambda r: (
            0 if r.priority == Priority.high else 1 if r.priority == Priority.medium else 2,
            -r.estimatedSavings,
        )
    )

    total_current = round(sum(t.monthlySpend for t in tools), 2)
    total_savings = round(sum(r.estimatedSavings for r in recommendations), 2)
    total_savings = min(total_savings, total_current)  # can't save more than you spend
    total_optimized = round(max(0, total_current - total_savings), 2)
    annual_savings = round(total_savings * 12, 2)

    score = _calculate_score(recommendations, total_current, total_savings)
    breakdown = _build_spend_breakdown(tools)

    return AuditResult(
        total_current_spend=total_current,
        total_optimized_spend=total_optimized,
        monthly_savings=total_savings,
        annual_savings=annual_savings,
        optimization_score=score,
        recommendations=recommendations,
        spend_breakdown=breakdown,
    )
