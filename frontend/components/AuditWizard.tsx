'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuditStore } from '@/lib/store'
import { TOOL_DEFINITIONS, ALL_TOOLS } from '@/lib/tools'
import { auditService } from '@/services/api'
import ToolCard from './ToolCard'
import UsageDetails from './UsageDetails'
import ProgressBar from './ProgressBar'
import AuditSummaryPanel from './AuditSummaryPanel'
import { AuditRequest, SelectedTool } from '@/types'
import { ArrowRight, Loader2, AlertCircle } from 'lucide-react'
import toast from 'react-hot-toast'

const STEP_LABELS = ['Select Tools', 'Usage Details', 'Run Analysis']

export default function AuditWizard() {
  const router = useRouter()
  const {
    currentStep, setStep,
    selectedTools, toolDetails,
    teamSize, useCase,
    setAuditResult, setLoading, isLoading,
  } = useAuditStore()

  const [error, setError] = useState<string | null>(null)

  const handleRunAudit = async () => {
    setError(null)
    setLoading(true)

    // Build request payload
    const tools: SelectedTool[] = selectedTools.map(toolId => {
      const detail = toolDetails[toolId] || {}
      return {
        toolId,
        planId: detail.planId || 'free',
        seats: detail.seats || 1,
        monthlySpend: detail.monthlySpend || 0,
      }
    })

    const request: AuditRequest = { tools, teamSize, useCase }

    try {
      const result = await auditService.createAudit(request)
      setAuditResult({
        ...result,
        createdAt: new Date().toISOString(),
      })
      router.push(`/report/${result.auditId}`)
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to run audit'
      setError(msg)
      toast.error('Audit failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ minHeight: '100vh', paddingTop: 80, paddingBottom: 60, background: '#080A0F' }}>
      {/* Header */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0,
        background: 'rgba(8,10,15,0.95)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid #1E2535', zIndex: 50,
        padding: '0 24px',
      }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', alignItems: 'center', height: 64, gap: 24 }}>
          <span style={{
            fontSize: '1rem', fontWeight: 700, color: '#F1F5F9', letterSpacing: '-0.02em',
            cursor: 'pointer',
          }} onClick={() => router.push('/')}>
            SpendPilot
          </span>
          <div style={{ flex: 1 }}>
            <ProgressBar currentStep={currentStep} totalSteps={3} labels={STEP_LABELS} />
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 40, alignItems: 'start' }} className="wizard-grid">
          {/* Main panel */}
          <div>
            {currentStep === 1 && (
              <Step1
                onNext={() => setStep(2)}
              />
            )}
            {currentStep === 2 && (
              <UsageDetails
                onNext={() => setStep(3)}
                onBack={() => setStep(1)}
              />
            )}
            {currentStep === 3 && (
              <Step3
                onBack={() => setStep(2)}
                onRun={handleRunAudit}
                isLoading={isLoading}
                error={error}
              />
            )}
          </div>

          {/* Side summary */}
          <AuditSummaryPanel />
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .wizard-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}

// ─── Step 1: Select Tools ──────────────────────────────────────────────────────

function Step1({ onNext }: { onNext: () => void }) {
  const { selectedTools } = useAuditStore()

  return (
    <div>
      <h2 style={{ fontSize: '1.7rem', fontWeight: 800, color: '#F1F5F9', marginBottom: 6, letterSpacing: '-0.03em' }}>
        Which AI tools do you use?
      </h2>
      <p style={{ color: '#64748B', marginBottom: 32, fontSize: '0.95rem' }}>
        Select all the subscriptions and API services your company is currently paying for.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, marginBottom: 40 }} className="tool-grid">
        {ALL_TOOLS.map(toolId => (
          <ToolCard key={toolId} toolId={toolId} />
        ))}
      </div>

      <button
        onClick={onNext}
        disabled={selectedTools.length === 0}
        style={{
          width: '100%',
          background: selectedTools.length > 0 ? 'linear-gradient(135deg, #7C3AED, #9333EA)' : '#1E2535',
          color: selectedTools.length > 0 ? 'white' : '#374151',
          fontWeight: 700, borderRadius: 10, padding: '14px 24px',
          border: 'none', cursor: selectedTools.length > 0 ? 'pointer' : 'not-allowed',
          fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          transition: 'all 0.2s ease',
          boxShadow: selectedTools.length > 0 ? '0 4px 20px rgba(124,58,237,0.35)' : 'none',
        }}
      >
        Continue to Usage Details
        <ArrowRight size={16} />
      </button>

      {selectedTools.length === 0 && (
        <p style={{ textAlign: 'center', fontSize: '0.8rem', color: '#374151', marginTop: 10 }}>
          Select at least one tool to continue
        </p>
      )}

      <style jsx>{`
        @media (max-width: 480px) {
          .tool-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}

// ─── Step 3: Review & Run ─────────────────────────────────────────────────────

function Step3({
  onBack, onRun, isLoading, error,
}: {
  onBack: () => void
  onRun: () => void
  isLoading: boolean
  error: string | null
}) {
  const { selectedTools, toolDetails, teamSize, useCase } = useAuditStore()

  const totalSpend = selectedTools.reduce((sum, tid) => {
    return sum + (toolDetails[tid]?.monthlySpend || 0)
  }, 0)

  return (
    <div>
      <h2 style={{ fontSize: '1.7rem', fontWeight: 800, color: '#F1F5F9', marginBottom: 6, letterSpacing: '-0.03em' }}>
        Ready to analyze your spend
      </h2>
      <p style={{ color: '#64748B', marginBottom: 32, fontSize: '0.95rem' }}>
        Review your selections below, then run the audit to see your optimization report.
      </p>

      {/* Summary table */}
      <div style={{ background: '#12151C', border: '1px solid #1E2535', borderRadius: 14, overflow: 'hidden', marginBottom: 28 }}>
        <div style={{ padding: '16px 22px', borderBottom: '1px solid #1E2535', display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#F1F5F9' }}>Tool</span>
          <div style={{ display: 'flex', gap: 48 }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#F1F5F9' }}>Plan</span>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#F1F5F9' }}>Seats</span>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#F1F5F9' }}>Monthly</span>
          </div>
        </div>
        {selectedTools.map(tid => {
          const tool = TOOL_DEFINITIONS[tid]
          const detail = toolDetails[tid] || {}
          const plan = tool.plans.find(p => p.id === detail.planId)
          return (
            <div key={tid} style={{
              padding: '14px 22px', borderBottom: '1px solid #1E2535',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{
                  width: 30, height: 30, borderRadius: 7,
                  background: `${tool.color}20`, border: `1px solid ${tool.color}30`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.65rem', fontWeight: 800, color: tool.color,
                }}>{tool.shortName}</div>
                <span style={{ fontSize: '0.875rem', color: '#F1F5F9', fontWeight: 600 }}>{tool.name}</span>
              </div>
              <div style={{ display: 'flex', gap: 48, alignItems: 'center' }}>
                <span style={{ fontSize: '0.82rem', color: '#64748B' }}>{plan?.name || '—'}</span>
                <span style={{ fontSize: '0.82rem', color: '#64748B' }}>{detail.seats || '—'}</span>
                <span style={{ fontSize: '0.875rem', color: '#F1F5F9', fontWeight: 700 }}>
                  ${detail.monthlySpend || 0}/mo
                </span>
              </div>
            </div>
          )
        })}
        <div style={{ padding: '14px 22px', display: 'flex', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 16 }}>
            <span style={{ fontSize: '0.8rem', color: '#64748B' }}>Team size: <strong style={{ color: '#94A3B8' }}>{teamSize}</strong></span>
            <span style={{ fontSize: '0.8rem', color: '#64748B' }}>Use case: <strong style={{ color: '#94A3B8' }}>{useCase}</strong></span>
          </div>
          <span style={{ fontSize: '0.95rem', fontWeight: 800, color: '#F1F5F9' }}>Total: ${totalSpend}/mo</span>
        </div>
      </div>

      {error && (
        <div style={{
          background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)',
          borderRadius: 10, padding: '12px 16px', marginBottom: 20,
          display: 'flex', gap: 10, alignItems: 'center',
        }}>
          <AlertCircle size={16} color="#EF4444" />
          <p style={{ fontSize: '0.875rem', color: '#EF4444' }}>{error}</p>
        </div>
      )}

      <div style={{ display: 'flex', gap: 12 }}>
        <button onClick={onBack} style={{
          background: 'transparent', color: '#94A3B8', fontWeight: 600,
          borderRadius: 10, padding: '13px 24px', border: '1px solid #1E2535',
          cursor: 'pointer', fontSize: '0.9rem',
        }}>
          ← Back
        </button>
        <button
          onClick={onRun}
          disabled={isLoading}
          style={{
            flex: 1,
            background: isLoading ? '#1E2535' : 'linear-gradient(135deg, #7C3AED, #9333EA)',
            color: 'white', fontWeight: 700, borderRadius: 10, padding: '13px 32px',
            border: 'none', cursor: isLoading ? 'wait' : 'pointer',
            fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
            transition: 'all 0.2s ease',
            boxShadow: isLoading ? 'none' : '0 4px 24px rgba(124,58,237,0.4)',
          }}
        >
          {isLoading ? (
            <>
              <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} />
              Analyzing your spend…
            </>
          ) : (
            <>
              Run Audit Now
              <ArrowRight size={16} />
            </>
          )}
        </button>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
