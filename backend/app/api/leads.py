"""
POST /api/leads — saves lead and sends report email.
Abuse protection: honeypot is checked client-side; rate limiting via slowapi.
"""
import logging
from fastapi import APIRouter, HTTPException, Request
from slowapi import Limiter
from slowapi.util import get_remote_address
from app.schemas.models import LeadRequest, LeadResponse
from app.services.email_service import send_report_email
from app.database.supabase_client import get_supabase

router = APIRouter()
logger = logging.getLogger(__name__)
limiter = Limiter(key_func=get_remote_address)


@router.post("/leads", response_model=LeadResponse)
@limiter.limit("5/minute")
async def save_lead(request: Request, body: LeadRequest) -> LeadResponse:
    """
    Save lead to Supabase and send transactional email.
    Rate limited to 5 requests/minute per IP (abuse protection).
    """
    try:
        db = get_supabase()

        # Check if this email already submitted for this audit
        existing = (
            db.table("leads")
            .select("id")
            .eq("email", body.email)
            .eq("audit_id", body.auditId)
            .execute()
        )
        if existing.data:
            return LeadResponse(success=True, message="Report already sent to this email.")

        # Fetch audit for email content
        audit_resp = db.table("audits").select(
            "monthly_savings,annual_savings"
        ).eq("id", body.auditId).single().execute()

        monthly_savings = 0.0
        annual_savings = 0.0
        if audit_resp.data:
            monthly_savings = audit_resp.data.get("monthly_savings", 0)
            annual_savings = audit_resp.data.get("annual_savings", 0)

        # Save lead
        db.table("leads").insert({
            "audit_id": body.auditId,
            "email": body.email,
            "company": body.company,
            "role": body.role,
            "team_size": body.teamSize,
        }).execute()

        # Send email (non-blocking — failure doesn't break the response)
        try:
            send_report_email(
                to_email=body.email,
                audit_id=body.auditId,
                monthly_savings=monthly_savings,
                annual_savings=annual_savings,
                company=body.company,
            )
        except Exception as email_err:
            logger.warning(f"Email send failed (non-fatal): {email_err}")

        return LeadResponse(success=True, message="Report sent! Check your inbox.")

    except Exception as e:
        logger.error(f"Lead save failed: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail="Failed to save your details. Please try again.")
