"""
Email Service — Sends transactional emails via Resend.
Gracefully skips if RESEND_API_KEY is not configured.
"""
import os
import logging
from typing import Optional
from dotenv import load_dotenv

load_dotenv()
logger = logging.getLogger(__name__)

RESEND_API_KEY = os.getenv("RESEND_API_KEY", "")
FROM_EMAIL = os.getenv("RESEND_FROM_EMAIL", "onboarding@resend.dev")
FRONTEND_URL = os.getenv("FRONTEND_URL", "http://localhost:3000")


def send_report_email(
    to_email: str,
    audit_id: str,
    monthly_savings: float,
    annual_savings: float,
    company: Optional[str] = None,
) -> bool:
    """
    Send audit report email.
    Returns True on success, False if skipped or failed.
    Abuse protection: rate limiting is handled at the API layer (slowapi).
    """
    if not RESEND_API_KEY:
        logger.info(f"Email skipped (no RESEND_API_KEY): would send to {to_email}")
        return False

    try:
        import resend
        resend.api_key = RESEND_API_KEY

        company_line = f" for {company}" if company else ""
        report_url = f"{FRONTEND_URL}/report/{audit_id}"
        share_url = f"{FRONTEND_URL}/share/{audit_id}"

        html_body = f"""
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Your SpendPilot Audit Report</title>
</head>
<body style="background:#080A0F;color:#F1F5F9;font-family:Inter,sans-serif;margin:0;padding:40px 20px;">
  <div style="max-width:560px;margin:0 auto;">
    <!-- Logo -->
    <div style="margin-bottom:32px;">
      <span style="font-size:1.1rem;font-weight:800;color:#F1F5F9;letter-spacing:-0.02em;">
        ⚡ SpendPilot
      </span>
    </div>

    <!-- Header -->
    <h1 style="font-size:1.8rem;font-weight:900;color:#F1F5F9;letter-spacing:-0.04em;margin-bottom:8px;">
      Your AI Spend Audit{company_line}
    </h1>
    <p style="color:#64748B;font-size:0.95rem;margin-bottom:32px;">
      Here's what we found in your audit.
    </p>

    <!-- Savings box -->
    <div style="background:#12151C;border:1px solid #1E2535;border-radius:14px;padding:28px;margin-bottom:28px;">
      <p style="font-size:0.75rem;color:#7C3AED;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:16px;">
        Savings Found
      </p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">
        <div>
          <p style="font-size:0.8rem;color:#64748B;margin-bottom:4px;">Monthly Savings</p>
          <p style="font-size:2rem;font-weight:900;color:#10B981;letter-spacing:-0.04em;">${monthly_savings:,.0f}</p>
          <p style="font-size:0.75rem;color:#374151;">per month</p>
        </div>
        <div>
          <p style="font-size:0.8rem;color:#64748B;margin-bottom:4px;">Annual Savings</p>
          <p style="font-size:2rem;font-weight:900;color:#a78bfa;letter-spacing:-0.04em;">${annual_savings:,.0f}</p>
          <p style="font-size:0.75rem;color:#374151;">per year</p>
        </div>
      </div>
    </div>

    <!-- CTA -->
    <div style="text-align:center;margin-bottom:32px;">
      <a href="{report_url}"
         style="display:inline-block;background:linear-gradient(135deg,#7C3AED,#9333EA);color:white;font-weight:700;border-radius:10px;padding:14px 32px;text-decoration:none;font-size:1rem;box-shadow:0 4px 20px rgba(124,58,237,0.35);">
        View Full Report →
      </a>
    </div>

    <!-- Share -->
    <div style="background:#0E1117;border:1px solid #1E2535;border-radius:10px;padding:16px 20px;margin-bottom:28px;">
      <p style="font-size:0.8rem;color:#64748B;margin-bottom:8px;">Share your results (no PII included):</p>
      <a href="{share_url}" style="color:#7C3AED;font-size:0.85rem;word-break:break-all;">{share_url}</a>
    </div>

    {"<!-- Credex CTA for high savings -->" if monthly_savings >= 500 else ""}
    {f'''
    <div style="background:rgba(124,58,237,0.1);border:1px solid rgba(124,58,237,0.25);border-radius:12px;padding:20px 24px;margin-bottom:28px;">
      <p style="font-size:0.8rem;color:#a78bfa;font-weight:700;margin-bottom:8px;">💡 Save even more with Credex</p>
      <p style="font-size:0.85rem;color:#64748B;line-height:1.6;margin-bottom:12px;">
        With ${monthly_savings:,.0f}/month in savings identified, you qualify for Credex discounted AI credits —
        sourced from companies that overforecast. Additional savings beyond what plan changes achieve.
      </p>
      <a href="https://credex.rocks" style="color:#a78bfa;font-size:0.85rem;font-weight:600;">Learn more →</a>
    </div>
    ''' if monthly_savings >= 500 else ""}

    <!-- Footer -->
    <p style="font-size:0.75rem;color:#374151;text-align:center;border-top:1px solid #1E2535;padding-top:20px;">
      SpendPilot · Powered by Credex · credex.rocks<br>
      You're receiving this because you requested an audit report.
    </p>
  </div>
</body>
</html>
"""

        params = {
            "from": FROM_EMAIL,
            "to": [to_email],
            "subject": f"Your AI Spend Audit — ${monthly_savings:,.0f}/mo in savings found",
            "html": html_body,
        }

        email = resend.Emails.send(params)
        logger.info(f"Email sent to {to_email}: {email}")
        return True

    except Exception as e:
        logger.error(f"Email failed to {to_email}: {e}")
        return False
