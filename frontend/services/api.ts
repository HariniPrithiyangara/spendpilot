import {
  AuditRequest,
  AuditResponse,
  LeadFormData,
  LeadResponse,
  ReportResponse,
  SummaryResponse,
} from '@/types'

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

async function apiCall<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: 'Request failed' }))
    throw new Error(err.detail || `HTTP ${res.status}`)
  }

  return res.json()
}

export const auditService = {
  createAudit: (data: AuditRequest): Promise<AuditResponse> =>
    apiCall<AuditResponse>('/api/audit', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  generateSummary: (auditId: string): Promise<SummaryResponse> =>
    apiCall<SummaryResponse>('/api/summary', {
      method: 'POST',
      body: JSON.stringify({ audit_id: auditId }),
    }),

  saveLead: (data: LeadFormData): Promise<LeadResponse> =>
    apiCall<LeadResponse>('/api/leads', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getReport: (id: string): Promise<ReportResponse> =>
    apiCall<ReportResponse>(`/api/report/${id}`),

  getShareReport: (id: string): Promise<ReportResponse> =>
    apiCall<ReportResponse>(`/api/share/${id}`),
}
