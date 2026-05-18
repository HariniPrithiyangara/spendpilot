"""
POST /api/audit — runs the audit engine and saves to Supabase.
This route is intentionally thin — all logic is in audit_engine.py.
"""
import uuid
import logging
from fastapi import APIRouter, HTTPException
from app.schemas.models import AuditRequest, AuditResponse
from app.services.audit_engine import run_audit
from app.database.supabase_client import get_supabase

router = APIRouter()
logger = logging.getLogger(__name__)


@router.post("/audit", response_model=AuditResponse)
async def create_audit(request: AuditRequest) -> AuditResponse:
    """
    Run audit engine and persist result to Supabase.
    Returns auditId for the client to navigate to /report/{id}.
    """
    try:
        # Run the audit engine
        result = run_audit(request.tools, request.teamSize, request.useCase)

        # Persist to Supabase
        audit_id = str(uuid.uuid4())
        db = get_supabase()

        db.table("audits").insert({
            "id": audit_id,
            "tools_data": [t.model_dump() for t in request.tools],
            "monthly_savings": result.monthly_savings,
            "annual_savings": result.annual_savings,
            "optimization_score": result.optimization_score,
            "total_current_spend": result.total_current_spend,
            "total_optimized_spend": result.total_optimized_spend,
            "recommendations": [r.model_dump() for r in result.recommendations],
            "spend_breakdown": [b.model_dump() for b in result.spend_breakdown],
            "team_size": request.teamSize,
            "use_case": request.useCase.value,
        }).execute()

        return AuditResponse(
            auditId=audit_id,
            totalCurrentSpend=result.total_current_spend,
            totalOptimizedSpend=result.total_optimized_spend,
            monthlySavings=result.monthly_savings,
            annualSavings=result.annual_savings,
            optimizationScore=result.optimization_score,
            recommendations=result.recommendations,
            spendBreakdown=result.spend_breakdown,
        )

    except ValueError as e:
        raise HTTPException(status_code=422, detail=str(e))
    except Exception as e:
        logger.error(f"Audit creation failed: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail="Failed to create audit. Please try again.")
