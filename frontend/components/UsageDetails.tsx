'use client'

import { useAuditStore } from '@/lib/store'
import { TOOL_DEFINITIONS } from '@/lib/tools'
import { ToolId, UseCase } from '@/types'
import { USE_CASE_LABELS } from '@/lib/tools'
import { ChevronDown } from 'lucide-react'

interface UsageDetailsProps {
  onNext: () => void
  onBack: () => void
}

export default function UsageDetails({ onNext, onBack }: UsageDetailsProps) {
  const { selectedTools, toolDetails, updateToolDetail, teamSize, setTeamSize, useCase, setUseCase } = useAuditStore()

  const allFilled = selectedTools.every(tid => {
    const d = toolDetails[tid]
    return d?.planId && d?.seats && d?.seats > 0 && d?.monthlySpend !== undefined
  })

  return (
    <div>
      <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#F1F5F9', marginBottom: 6, letterSpacing: '-0.03em' }}>
        Usage Details
      </h2>
      <p style={{ color: '#64748B', marginBottom: 32, fontSize: '0.95rem' }}>
        Tell us your current plan, seats, and actual monthly spend for each tool.
      </p>

      {/* Tool details */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 32 }}>
        {selectedTools.map((toolId, idx) => (
          <ToolDetailCard key={toolId} toolId={toolId} index={idx} />
        ))}
      </div>

      {/* Global fields */}
      <div style={{
        background: '#12151C', border: '1px solid #1E2535', borderRadius: 14, padding: 24, marginBottom: 32,
      }}>
        <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#F1F5F9', marginBottom: 20 }}>
          Team & Use Case
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div>
            <label style={labelStyle}>Team Size (total people)</label>
            <input
              type="number"
              value={teamSize}
              min={1}
              onChange={(e) => setTeamSize(Number(e.target.value))}
              style={inputStyle}
              placeholder="e.g. 8"
            />
          </div>
          <div>
            <label style={labelStyle}>Primary Use Case</label>
            <div style={{ position: 'relative' }}>
              <select
                value={useCase}
                onChange={(e) => setUseCase(e.target.value as UseCase)}
                style={{ ...inputStyle, appearance: 'none', paddingRight: 36 }}
              >
                {Object.entries(USE_CASE_LABELS).map(([val, label]) => (
                  <option key={val} value={val} style={{ background: '#12151C' }}>{label}</option>
                ))}
              </select>
              <ChevronDown size={14} color="#64748B" style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Nav buttons */}
      <div style={{ display: 'flex', gap: 12, justifyContent: 'space-between' }}>
        <button onClick={onBack} style={{
          background: 'transparent', color: '#94A3B8', fontWeight: 600,
          borderRadius: 10, padding: '12px 24px',
          border: '1px solid #1E2535', cursor: 'pointer', fontSize: '0.9rem',
          transition: 'all 0.2s ease',
        }}>
          ← Back
        </button>
        <button
          onClick={onNext}
          disabled={!allFilled}
          style={{
            background: allFilled ? 'linear-gradient(135deg, #7C3AED, #9333EA)' : '#1E2535',
            color: allFilled ? 'white' : '#374151',
            fontWeight: 700, borderRadius: 10, padding: '12px 32px',
            border: 'none', cursor: allFilled ? 'pointer' : 'not-allowed',
            fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: 8,
            transition: 'all 0.2s ease',
            boxShadow: allFilled ? '0 4px 20px rgba(124,58,237,0.35)' : 'none',
          }}
        >
          Continue to Analysis →
        </button>
      </div>

      {!allFilled && selectedTools.length > 0 && (
        <p style={{ textAlign: 'center', fontSize: '0.8rem', color: '#374151', marginTop: 12 }}>
          Fill in all tool details to continue
        </p>
      )}
    </div>
  )
}

function ToolDetailCard({ toolId, index }: { toolId: ToolId; index: number }) {
  const { toolDetails, updateToolDetail } = useAuditStore()
  const tool = TOOL_DEFINITIONS[toolId]
  const detail = toolDetails[toolId] || {}

  const selectedPlan = tool.plans.find(p => p.id === detail.planId)
  const estimatedCost = selectedPlan && detail.seats
    ? selectedPlan.pricePerSeat * detail.seats
    : 0

  return (
    <div style={{
      background: '#12151C', border: '1px solid #1E2535', borderRadius: 14, padding: 20,
      transition: 'border-color 0.2s ease',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <div style={{
          width: 36, height: 36,
          background: `${tool.color}20`, border: `1px solid ${tool.color}30`,
          borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '0.72rem', fontWeight: 800, color: tool.color,
        }}>
          {tool.shortName}
        </div>
        <div>
          <p style={{ fontSize: '0.95rem', fontWeight: 700, color: '#F1F5F9' }}>{tool.name}</p>
          {estimatedCost > 0 && detail.monthlySpend === undefined && (
            <p style={{ fontSize: '0.72rem', color: '#64748B' }}>Est. list price: ${estimatedCost}/mo</p>
          )}
        </div>
        <div style={{
          marginLeft: 'auto',
          width: 26, height: 26, background: '#0E1117', border: '1px solid #1E2535',
          borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '0.72rem', fontWeight: 700, color: '#374151',
        }}>
          {index + 1}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
        {/* Plan */}
        <div>
          <label style={labelStyle}>Current Plan</label>
          <div style={{ position: 'relative' }}>
            <select
              value={detail.planId || ''}
              onChange={(e) => updateToolDetail(toolId, { planId: e.target.value })}
              style={{ ...inputStyle, appearance: 'none', paddingRight: 32, fontSize: '0.82rem' }}
            >
              <option value="" style={{ background: '#12151C' }}>Select plan…</option>
              {tool.plans.map(plan => (
                <option key={plan.id} value={plan.id} style={{ background: '#12151C' }}>
                  {plan.name} {plan.pricePerSeat > 0 ? `($${plan.pricePerSeat}/user)` : '(Free/PAYG)'}
                </option>
              ))}
            </select>
            <ChevronDown size={12} color="#64748B" style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
          </div>
        </div>

        {/* Seats */}
        <div>
          <label style={labelStyle}>Number of Seats</label>
          <input
            type="number"
            value={detail.seats || ''}
            min={1}
            onChange={(e) => updateToolDetail(toolId, { seats: Number(e.target.value) })}
            placeholder="e.g. 5"
            style={{ ...inputStyle, fontSize: '0.82rem' }}
          />
        </div>

        {/* Actual spend */}
        <div>
          <label style={labelStyle}>Monthly Spend ($)</label>
          <input
            type="number"
            value={detail.monthlySpend ?? ''}
            min={0}
            onChange={(e) => updateToolDetail(toolId, { monthlySpend: Number(e.target.value) })}
            placeholder="e.g. 150"
            style={{ ...inputStyle, fontSize: '0.82rem' }}
          />
        </div>
      </div>
    </div>
  )
}

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: '0.75rem',
  color: '#64748B',
  fontWeight: 600,
  marginBottom: 6,
  letterSpacing: '0.01em',
}

const inputStyle: React.CSSProperties = {
  background: '#0E1117',
  border: '1px solid #1E2535',
  borderRadius: 8,
  padding: '9px 12px',
  color: '#F1F5F9',
  fontSize: '0.875rem',
  width: '100%',
  transition: 'all 0.2s ease',
  outline: 'none',
  fontFamily: 'Inter, sans-serif',
}
