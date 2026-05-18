"""
GET /api/report/{id} — full report (with company/email if lead captured)
GET /api/share/{id} — public report (PII stripped)
"""
import logging
from datetime import datetime
from fastapi import APIRouter, HTTPException
from app.schemas.models import ReportResponse
from app.database.supabase_client import get_supabase

router = APIRouter()
logger = logging.getLogger(__name__)


def _audit_to_report(audit: dict) -> ReportResponse:
    """Convert Supabase audit row → ReportResponse."""
    created_at = audit.get("created_at", datetime.utcnow().isoformat())
    if hasattr(created_at, "isoformat"):
        created_at = created_at.isoformat()

    return ReportResponse(
        auditId=audit["id"],
        totalCurrentSpend=audit.get("total_current_spend", 0),
        totalOptimizedSpend=audit.get("total_optimized_spend", 0),
        monthlySavings=audit.get("monthly_savings", 0),
        annualSavings=audit.get("annual_savings", 0),
        optimizationScore=audit.get("optimization_score", 0),
        recommendations=audit.get("recommendations", []),
        spendBreakdown=audit.get("spend_breakdown", []),
        summary=audit.get("summary"),
        teamSize=audit.get("team_size"),
        useCase=audit.get("use_case"),
        createdAt=str(created_at),
    )


@router.get("/report/{audit_id}", response_model=ReportResponse)
async def get_report(audit_id: str) -> ReportResponse:
    """Full report — used by /report/[id] page."""
    try:
        db = get_supabase()
        response = db.table("audits").select("*").eq("id", audit_id).single().execute()

        if not response.data:
            raise HTTPException(status_code=404, detail="Report not found")

        return _audit_to_report(response.data)

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Report fetch failed for {audit_id}: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail="Failed to fetch report")


@router.get("/share/{audit_id}", response_model=ReportResponse)
async def get_share_report(audit_id: str) -> ReportResponse:
    """
    Public share report — PII stripped.
    Only tools, savings, recommendations shown. No email/company data.
    """
    try:
        db = get_supabase()
        # Select only non-PII columns
        response = (
            db.table("audits")
            .select(
                "id,monthly_savings,annual_savings,optimization_score,"
                "total_current_spend,total_optimized_spend,"
                "recommendations,spend_breakdown,summary,created_at,team_size,use_case"
            )
            .eq("id", audit_id)
            .single()
            .execute()
        )

        if not response.data:
            raise HTTPException(status_code=404, detail="Report not found")

        return _audit_to_report(response.data)

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Share report fetch failed for {audit_id}: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail="Failed to fetch report")
