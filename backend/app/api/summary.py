"""
POST /api/summary — generates AI summary for an existing audit.
"""
import logging
from fastapi import APIRouter, HTTPException
from app.schemas.models import SummaryRequest, SummaryResponse
from app.services.ai_service import generate_audit_summary
from app.database.supabase_client import get_supabase

router = APIRouter()
logger = logging.getLogger(__name__)


@router.post("/summary", response_model=SummaryResponse)
async def generate_summary(request: SummaryRequest) -> SummaryResponse:
    """
    Fetch the audit from Supabase, generate an AI summary,
    save it back to the audit record, and return it.
    """
    try:
        db = get_supabase()

        # Fetch the audit
        response = db.table("audits").select("*").eq("id", request.audit_id).single().execute()

        if not response.data:
            raise HTTPException(status_code=404, detail="Audit not found")

        audit = response.data

        # Check if summary already exists
        if audit.get("summary"):
            return SummaryResponse(summary=audit["summary"], isAIGenerated=True)

        # Generate new summary
        summary, is_ai = generate_audit_summary(
            total_current_spend=audit.get("total_current_spend", 0),
            monthly_savings=audit.get("monthly_savings", 0),
            annual_savings=audit.get("annual_savings", 0),
            optimization_score=audit.get("optimization_score", 0),
            recommendations=audit.get("recommendations", []),
            team_size=audit.get("team_size", 1),
            use_case=audit.get("use_case", "mixed"),
        )

        # Save summary back to audit
        db.table("audits").update({"summary": summary}).eq("id", request.audit_id).execute()

        return SummaryResponse(summary=summary, isAIGenerated=is_ai)

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Summary generation failed for {request.audit_id}: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail="Failed to generate summary")
