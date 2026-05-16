"""
Pydantic schemas — match exactly the TypeScript types in frontend/types/index.ts
"""
from pydantic import BaseModel, EmailStr, field_validator
from typing import Optional, List, Literal
from enum import Enum


# ─── Enums ────────────────────────────────────────────────────────────────────

class ToolId(str, Enum):
    chatgpt = "chatgpt"
    claude = "claude"
    cursor = "cursor"
    copilot = "copilot"
    gemini = "gemini"
    openai_api = "openai_api"
    anthropic_api = "anthropic_api"
    windsurf = "windsurf"


class UseCase(str, Enum):
    coding = "coding"
    writing = "writing"
    data = "data"
    research = "research"
    mixed = "mixed"


class RecommendationType(str, Enum):
    downgrade = "downgrade"
    switch = "switch"
    right_sized = "right_sized"
    optimize_seats = "optimize_seats"
    credits = "credits"
    optimal = "optimal"


class Priority(str, Enum):
    high = "high"
    medium = "medium"
    low = "low"


# ─── Request Schemas ──────────────────────────────────────────────────────────

class SelectedTool(BaseModel):
    toolId: ToolId
    planId: str
    seats: int
    monthlySpend: float

    @field_validator("seats")
    @classmethod
    def seats_positive(cls, v: int) -> int:
        if v < 1:
            raise ValueError("Seats must be at least 1")
        return v

    @field_validator("monthlySpend")
    @classmethod
    def spend_non_negative(cls, v: float) -> float:
        if v < 0:
            raise ValueError("Monthly spend cannot be negative")
        return v


class AuditRequest(BaseModel):
    tools: List[SelectedTool]
    teamSize: int = 1
    useCase: UseCase = UseCase.mixed

    @field_validator("tools")
    @classmethod
    def tools_not_empty(cls, v: List[SelectedTool]) -> List[SelectedTool]:
        if not v:
            raise ValueError("At least one tool is required")
        return v


class SummaryRequest(BaseModel):
    audit_id: str


class LeadRequest(BaseModel):
    email: str
    company: Optional[str] = None
    role: Optional[str] = None
    teamSize: Optional[int] = None
    auditId: str

    @field_validator("email")
    @classmethod
    def email_valid(cls, v: str) -> str:
        if "@" not in v or "." not in v.split("@")[-1]:
            raise ValueError("Invalid email address")
        return v.lower().strip()


# ─── Response Schemas ─────────────────────────────────────────────────────────

class ToolRecommendation(BaseModel):
    toolId: str
    toolName: str
    currentPlan: str
    currentSpend: float
    recommendedAction: RecommendationType
    recommendedPlan: Optional[str] = None
    alternativeTool: Optional[str] = None
    estimatedSavings: float
    reason: str
    priority: Priority


class SpendBreakdownItem(BaseModel):
    toolId: str
    toolName: str
    amount: float
    percentage: float
    color: str


class AuditResponse(BaseModel):
    auditId: str
    totalCurrentSpend: float
    totalOptimizedSpend: float
    monthlySavings: float
    annualSavings: float
    optimizationScore: int
    recommendations: List[ToolRecommendation]
    spendBreakdown: List[SpendBreakdownItem]


class SummaryResponse(BaseModel):
    summary: str
    isAIGenerated: bool


class LeadResponse(BaseModel):
    success: bool
    message: str


class ReportResponse(AuditResponse):
    summary: Optional[str] = None
    createdAt: str
    teamSize: Optional[int] = None
    useCase: Optional[str] = None
