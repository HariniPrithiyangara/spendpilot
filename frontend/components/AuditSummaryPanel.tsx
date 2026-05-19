'use client'

import { useAuditStore } from '@/lib/store'
import { TOOL_DEFINITIONS } from '@/lib/tools'
import { ToolId } from '@/types'
import { DollarSign, Sparkles, TrendingDown } from 'lucide-react'

const ALL_TOOLS: ToolId[] = ['chatgpt', 'claude', 'cursor', 'copilot', 'gemini', 'openai_api', 'anthropic_api', 'windsurf']

export default function AuditSummaryPanel() {
  const { selectedTools, toolDetails } = useAuditStore()

  const estimatedSpend = selectedTools.reduce((sum, toolId) => {
    const detail = toolDetails[toolId]
    if (detail?.monthlySpend) return sum + detail.monthlySpend
    // fallback estimate from plan
    const tool = TOOL_DEFINITIONS[toolId]
    if (detail?.planId && detail?.seats) {
      const plan = tool.plans.find(p => p.id === detail.planId)
      if (plan) return sum + plan.pricePerSeat * (detail.seats || 1)
    }
    return sum
  }, 0)

  const hasSavingSignal = selectedTools.some(tid => {
    const detail = toolDetails[tid]
    const tool = TOOL_DEFINITIONS[tid]
    if (!detail?.planId || !detail?.seats) return false
    const plan = tool.plans.find(p => p.id === detail.planId)
    // Simple heuristic: team plans with few seats
    return plan && plan.pricePerSeat > 20 && (detail.seats || 1) <= 2
  })

  return (
    <div style={{
      background: '#12151C',
      border: '1px solid #1E2535',
      borderRadius: 14,
      padding: 24,
      position: 'sticky',
      top: 100,
    }}>
      <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#F1F5F9', marginBottom: 20 }}>
        Audit Summary
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <SummaryRow
          label="Tools Selected"
          value={String(selectedTools.length)}
          color="#94A3B8"
        />
        <div style={{ height: 1, background: '#1E2535' }} />
        <div>
          <p style={{ fontSize: '0.78rem', color: '#64748B', marginBottom: 4 }}>Estimated Current Spend</p>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
            <DollarSign size={18} color="#F1F5F9" />
            <span style={{ fontSize: '2rem', fontWeight: 900, color: '#F1F5F9', letterSpacing: '-0.04em' }}>
              {estimatedSpend > 0 ? estimatedSpend.toLocaleString() : '—'}
            </span>
          </div>
          {estimatedSpend > 0 && (
            <p style={{ fontSize: '0.72rem', color: '#374151', marginTop: 2 }}>Based on selected tools and inputs.</p>
          )}
        </div>
      </div>

      {hasSavingSignal && (
        <div style={{
          marginTop: 20,
          background: 'rgba(16,185,129,0.08)',
          border: '1px solid rgba(16,185,129,0.2)',
          borderRadius: 10, padding: '12px 14px',
          display: 'flex', gap: 10, alignItems: 'flex-start',
        }}>
          <div style={{
            width: 28, height: 28, flexShrink: 0,
            background: 'rgba(16,185,129,0.15)',
            borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <TrendingDown size={14} color="#10B981" />
          </div>
          <div>
            <p style={{ fontSize: '0.78rem', fontWeight: 700, color: '#10B981', marginBottom: 2 }}>
              Potential Savings Detected
            </p>
            <p style={{ fontSize: '0.72rem', color: '#64748B', lineHeight: 1.5 }}>
              We found a cheaper plan based on your setup.
            </p>
          </div>
        </div>
      )}

      {selectedTools.length > 0 && (
        <div style={{ marginTop: 20 }}>
          <p style={{ fontSize: '0.72rem', color: '#374151', fontWeight: 600, marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Selected Tools
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {selectedTools.map(tid => {
              const tool = TOOL_DEFINITIONS[tid]
              return (
                <div key={tid} style={{
                  background: `${tool.color}15`,
                  border: `1px solid ${tool.color}30`,
                  borderRadius: 100, padding: '3px 10px',
                  fontSize: '0.72rem', color: tool.color, fontWeight: 600,
                }}>
                  {tool.shortName}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {selectedTools.length === 0 && (
        <div style={{ marginTop: 20, textAlign: 'center', padding: '20px 0' }}>
          <Sparkles size={24} color="#374151" style={{ margin: '0 auto 8px' }} />
          <p style={{ fontSize: '0.8rem', color: '#374151' }}>Select tools to see your audit summary</p>
        </div>
      )}
    </div>
  )
}

function SummaryRow({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span style={{ fontSize: '0.82rem', color: '#64748B' }}>{label}</span>
      <span style={{ fontSize: '0.9rem', fontWeight: 700, color }}>{value}</span>
    </div>
  )
}
