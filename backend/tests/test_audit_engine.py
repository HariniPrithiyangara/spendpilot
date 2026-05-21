import pytest
from app.schemas.models import SelectedTool, ToolId, UseCase, RecommendationType, Priority
from app.services.audit_engine import run_audit


def test_chatgpt_team_downgrade():
    """
    Test 1: ChatGPT Team Downgrade.
    A team size <= 2 on ChatGPT Team plan should be advised to downgrade to ChatGPT Plus,
    as team collaboration features are overkill at this scale.
    """
    tools = [
        SelectedTool(
            toolId=ToolId.chatgpt,
            planId="team",
            seats=2,
            monthlySpend=60.0  # 2 seats * $30/mo
        )
    ]
    
    result = run_audit(tools, team_size=2, use_case=UseCase.mixed)
    
    # We expect 1 recommendation which is a downgrade
    assert len(result.recommendations) == 1
    rec = result.recommendations[0]
    
    assert rec.toolId == "chatgpt"
    assert rec.recommendedAction == RecommendationType.downgrade
    assert rec.recommendedPlan == "Plus ($20/user)"
    assert rec.estimatedSavings == 20.0  # (30 - 20) * 2 = $20 saved
    assert rec.priority == Priority.high
    assert "identical GPT-4o access on Plus" in rec.reason


def test_cursor_business_to_pro_downgrade():
    """
    Test 2: Cursor Business to Pro Downgrade.
    A team size <= 10 on Cursor Business ($40/seat) should be advised to downgrade to
    Cursor Pro ($20/seat) if they don't need advanced SSO/compliance.
    """
    tools = [
        SelectedTool(
            toolId=ToolId.cursor,
            planId="business",
            seats=4,
            monthlySpend=160.0  # 4 seats * $40/mo
        )
    ]
    
    result = run_audit(tools, team_size=4, use_case=UseCase.coding)
    
    assert len(result.recommendations) == 1
    rec = result.recommendations[0]
    
    assert rec.toolId == "cursor"
    assert rec.recommendedAction == RecommendationType.downgrade
    assert rec.recommendedPlan == "Pro ($20/user)"
    assert rec.estimatedSavings == 80.0  # (40 - 20) * 4 = $80 saved
    assert rec.priority == Priority.high
    assert "Pro gives identical AI completion limits" in rec.reason


def test_copilot_cursor_redundancy():
    """
    Test 3: Copilot + Cursor Redundancy.
    If both Cursor and GitHub Copilot are in the stack, we should flag the redundancy
    and suggest switching or consolidating.
    """
    tools = [
        SelectedTool(
            toolId=ToolId.cursor,
            planId="pro",
            seats=3,
            monthlySpend=60.0
        ),
        SelectedTool(
            toolId=ToolId.copilot,
            planId="business",
            seats=3,
            monthlySpend=57.0  # 3 * 19
        )
    ]
    
    result = run_audit(tools, team_size=3, use_case=UseCase.coding)
    
    # We should have a switch recommendation for Copilot because of the Cursor overlap
    copilot_rec = next(r for r in result.recommendations if r.toolId == "copilot")
    
    assert copilot_rec.recommendedAction == RecommendationType.switch
    assert copilot_rec.alternativeTool == "Cursor (you already pay for it)"
    assert copilot_rec.estimatedSavings > 0
    assert copilot_rec.priority == Priority.high
    assert "paying for both Cursor and GitHub Copilot" in copilot_rec.reason


def test_openai_api_spend_optimization():
    """
    Test 4: OpenAI API Spend Optimization.
    If monthly API spend is high (> $300), suggest model tiering/routing to gpt-4o-mini.
    """
    tools = [
        SelectedTool(
            toolId=ToolId.openai_api,
            planId="payg",
            seats=1,
            monthlySpend=600.0
        )
    ]
    
    result = run_audit(tools, team_size=1, use_case=UseCase.coding)
    
    assert len(result.recommendations) == 1
    rec = result.recommendations[0]
    
    assert rec.toolId == "openai_api"
    assert rec.recommendedAction == RecommendationType.optimize_seats
    assert rec.estimatedSavings == 210.0  # 600 * 35% = 210
    assert rec.priority == Priority.high
    assert "gpt-4o-mini" in rec.reason


def test_optimal_detection():
    """
    Test 5: Optimal Detection.
    If a tool is already on the most cost-effective plan and matches list pricing,
    it should return an "optimal" recommendation with 0 savings.
    """
    tools = [
        SelectedTool(
            toolId=ToolId.chatgpt,
            planId="plus",
            seats=1,
            monthlySpend=20.0
        )
    ]
    
    result = run_audit(tools, team_size=1, use_case=UseCase.writing)
    
    assert len(result.recommendations) == 1
    rec = result.recommendations[0]
    
    assert rec.toolId == "chatgpt"
    assert rec.recommendedAction == RecommendationType.optimal
    assert rec.estimatedSavings == 0.0
    assert rec.priority == Priority.low
    assert "right ChatGPT plan" in rec.reason
