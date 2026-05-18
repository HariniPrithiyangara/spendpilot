"""
SpendPilot FastAPI backend main application entrypoint.
Conforms to Next.js 15 frontend requirements, setting up CORS, Routers, and Rate Limiting.
"""
import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from slowapi import _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded

from app.api.audit import router as audit_router
from app.api.summary import router as summary_router
from app.api.leads import router as leads_router, limiter
from app.api.report import router as report_router

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="SpendPilot API",
    description="FastAPI service analyzing AI subscription spending and generating optimization reports.",
    version="1.0.0",
)

# Set up Rate Limiting state
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

# CORS middleware config - allows frontend on port 3000 as well as production deployments
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "https://spendpilot.vercel.app", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register Routers
app.include_router(audit_router, prefix="/api", tags=["Audit"])
app.include_router(summary_router, prefix="/api", tags=["Summary"])
app.include_router(leads_router, prefix="/api", tags=["Leads"])
app.include_router(report_router, prefix="/api", tags=["Report"])


@app.get("/health")
async def health_check():
    """Health check endpoint for container/deployment monitoring."""
    return {"status": "healthy", "service": "SpendPilot API"}
