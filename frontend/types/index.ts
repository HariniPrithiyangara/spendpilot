// ─── Tool Types ────────────────────────────────────────────────────────────────

export type ToolId =
  | 'chatgpt'
  | 'claude'
  | 'cursor'
  | 'copilot'
  | 'gemini'
  | 'openai_api'
  | 'anthropic_api'
  | 'windsurf'

export type UseCase = 'coding' | 'writing' | 'data' | 'research' | 'mixed'

export interface ToolPlan {
  id: string
  name: string
  pricePerSeat: number // monthly, per seat
  minSeats?: number
  maxSeats?: number
  features: string[]
}

export interface ToolDefinition {
  id: ToolId
  name: string
  shortName: string
  category: 'assistant' | 'coding' | 'api'
  icon: string           // 2-letter abbreviation
  color: string          // hex
  bgColor: string        // hex with alpha
  plans: ToolPlan[]
  useCases: UseCase[]
}

export interface SelectedTool {
  toolId: ToolId
  planId: string
  seats: number
  monthlySpend: number   // user-entered actual spend
}

// ─── Audit Types ───────────────────────────────────────────────────────────────

export type RecommendationType =
  | 'downgrade'
  | 'switch'
  | 'right_sized'
  | 'optimize_seats'
  | 'credits'
  | 'optimal'

export interface ToolRecommendation {
  toolId: ToolId
  toolName: string
  currentPlan: string
  currentSpend: number
  recommendedAction: RecommendationType
  recommendedPlan?: string
  alternativeTool?: string
  estimatedSavings: number
  reason: string
  priority: 'high' | 'medium' | 'low'
}

export interface AuditResult {
  auditId: string
  totalCurrentSpend: number
  totalOptimizedSpend: number
  monthlySavings: number
  annualSavings: number
  optimizationScore: number  // 0-100
  recommendations: ToolRecommendation[]
  summary?: string
  spendBreakdown: SpendBreakdownItem[]
  createdAt: string
}

export interface SpendBreakdownItem {
  toolId: ToolId
  toolName: string
  amount: number
  percentage: number
  color: string
}

// ─── Form Types ────────────────────────────────────────────────────────────────

export interface AuditFormData {
  tools: SelectedTool[]
  teamSize: number
  useCase: UseCase
}

export interface LeadFormData {
  email: string
  company?: string
  role?: string
  teamSize?: number
  auditId: string
}

// ─── API Types ─────────────────────────────────────────────────────────────────

export interface AuditRequest {
  tools: SelectedTool[]
  teamSize: number
  useCase: UseCase
}

export interface AuditResponse {
  auditId: string
  monthlySavings: number
  annualSavings: number
  optimizationScore: number
  totalCurrentSpend: number
  totalOptimizedSpend: number
  recommendations: ToolRecommendation[]
  spendBreakdown: SpendBreakdownItem[]
}

export interface SummaryResponse {
  summary: string
  isAIGenerated: boolean
}

export interface LeadResponse {
  success: boolean
  message: string
}

export interface ReportResponse extends AuditResponse {
  summary?: string
  createdAt: string
}

// ─── Store Types ───────────────────────────────────────────────────────────────

export interface AuditStore {
  // Step management
  currentStep: 1 | 2 | 3
  setStep: (step: 1 | 2 | 3) => void

  // Form data
  selectedTools: ToolId[]
  toolDetails: Record<ToolId, Partial<SelectedTool>>
  teamSize: number
  useCase: UseCase

  // Actions
  toggleTool: (id: ToolId) => void
  updateToolDetail: (toolId: ToolId, detail: Partial<SelectedTool>) => void
  setTeamSize: (size: number) => void
  setUseCase: (useCase: UseCase) => void
  resetAudit: () => void

  // Result
  auditResult: AuditResult | null
  setAuditResult: (result: AuditResult) => void
  isLoading: boolean
  setLoading: (loading: boolean) => void
}
