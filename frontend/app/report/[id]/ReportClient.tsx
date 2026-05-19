'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { auditService } from '@/services/api'
import { useAuditStore } from '@/lib/store'
import { AuditResult } from '@/types'
import SavingsCard from '@/components/SavingsCard'
import DonutChart from '@/components/DonutChart'
import RecommendationCard from '@/components/RecommendationCard'
import LeadCapture from '@/components/LeadCapture'
import {
  Download, Share2, Twitter, Linkedin, Mail, Zap, RefreshCw,
  Sparkles, ArrowRight, ExternalLink
} from 'lucide-react'
import { formatCurrency, generateShareUrl, getTwitterShareUrl, getLinkedInShareUrl, getScoreColor, getScoreLabel } from '@/utils'
import toast from 'react-hot-toast'

interface ReportClientProps {
  auditId: string
}

export default function ReportClient({ auditId }: ReportClientProps) {
  const router = useRouter()
  const { auditResult } = useAuditStore()
  const [report, setReport] = useState<AuditResult | null>(auditResult)
  const [loading, setLoading] = useState(!auditResult)
  const [showLead, setShowLead] = useState(false)
  const [summaryText, setSummaryText] = useState('')

  useEffect(() => {
    if (!report) {
      // Fetch from backend if navigated directly
      auditService.getReport(auditId)
        .then(r => {
          setReport({ ...r, createdAt: new Date().toISOString() })
        })
        .catch(() => {
          // Use demo data when backend isn't ready
          setReport(DEMO_REPORT)
        })
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [auditId, report])

  useEffect(() => {
    if (report && !report.summary) {
      // Fetch AI summary
      auditService.generateSummary(auditId)
        .then(r => setSummaryText(r.summary))
        .catch(() => {
          if (report) {
            setSummaryText(buildFallbackSummary(report))
          }
        })
    } else if (report?.summary) {
      setSummaryText(report.summary)
    }
  }, [report, auditId])

  if (loading) return <LoadingState />

  if (!report) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#080A0F' }}>
      <div style={{ textAlign: 'center' }}>
        <p style={{ color: '#64748B', marginBottom: 20 }}>Report not found.</p>
        <button onClick={() => router.push('/assessment')} style={{ color: '#a78bfa', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.9rem' }}>
          Run a new audit →
        </button>
      </div>
    </div>
  )

  const shareUrl = generateShareUrl(auditId)
  const twitterText = `I just found $${report.monthlySavings}/month ($${report.annualSavings}/yr) in AI tool savings using @SpendPilot — free audit in 60 seconds:`

  const copyShareUrl = () => {
    navigator.clipboard.writeText(shareUrl).then(() => toast.success('Share link copied!'))
  }

  const isHighSavings = report.annualSavings >= 500 * 12

  return (
    <div style={{ minHeight: '100vh', background: '#080A0F', paddingTop: 72 }}>
      {/* Navbar */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        background: 'rgba(8,10,15,0.95)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid #1E2535', padding: '0 24px',
        display: 'flex', alignItems: 'center', height: 64, gap: 16,
      }}>
        <span style={{ fontSize: '1rem', fontWeight: 700, color: '#F1F5F9', cursor: 'pointer' }}
          onClick={() => router.push('/')}>
          SpendPilot
        </span>
        <div style={{ flex: 1 }} />
        <button onClick={() => router.push('/assessment')} style={{
          background: 'none', border: '1px solid #1E2535', borderRadius: 8, padding: '7px 14px',
          color: '#64748B', cursor: 'pointer', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: 6,
        }}>
          <RefreshCw size={13} /> New Audit
        </button>
        <button onClick={() => setShowLead(true)} style={{
          background: 'linear-gradient(135deg, #7C3AED, #9333EA)',
          color: 'white', fontWeight: 700, borderRadius: 8, padding: '8px 18px',
          border: 'none', cursor: 'pointer', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: 6,
          boxShadow: '0 4px 16px rgba(124,58,237,0.35)',
        }}>
          <Download size={14} /> Get Full Report
        </button>
      </nav>

      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '40px 24px 80px' }}>
        {/* Header */}
        <div style={{ marginBottom: 36 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <h1 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.4rem)', fontWeight: 900, color: '#F1F5F9', letterSpacing: '-0.04em', marginBottom: 8 }}>
                Your Optimization Report
              </h1>
              <p style={{ color: '#64748B', fontSize: '0.9rem' }}>
                Generated {new Date(report.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                {' · '}
                <span style={{ color: '#374151' }}>ID: {auditId.slice(0, 8)}…</span>
              </p>
            </div>
            {/* Share bar */}
            <div style={{ display: 'flex', gap: 8 }}>
              <ShareButton icon={<Twitter size={14} />} label="Tweet" onClick={() => window.open(getTwitterShareUrl(twitterText, shareUrl))} />
              <ShareButton icon={<Linkedin size={14} />} label="LinkedIn" onClick={() => window.open(getLinkedInShareUrl(shareUrl))} />
              <ShareButton icon={<Share2 size={14} />} label="Copy Link" onClick={copyShareUrl} />
            </div>
          </div>
        </div>

        {/* Savings metrics */}
        <div style={{ marginBottom: 32 }}>
          <SavingsCard
            monthlySavings={report.monthlySavings}
            annualSavings={report.annualSavings}
            optimizationScore={report.optimizationScore}
            totalCurrentSpend={report.totalCurrentSpend}
            totalOptimizedSpend={report.totalOptimizedSpend}
          />
        </div>

        {/* AI Summary */}
        {summaryText && (
          <div style={{
            background: '#12151C', border: '1px solid rgba(124,58,237,0.2)',
            borderRadius: 14, padding: '24px 28px', marginBottom: 32,
            position: 'relative', overflow: 'hidden',
          }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, #7C3AED, #9333EA, #06B6D4)' }} />
            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div style={{
                width: 36, height: 36, borderRadius: 9,
                background: 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(147,51,234,0.1))',
                border: '1px solid rgba(124,58,237,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <Sparkles size={16} color="#a78bfa" />
              </div>
              <div>
                <p style={{ fontSize: '0.72rem', color: '#7C3AED', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>
                  AI-Generated Analysis
                </p>
                <p style={{ fontSize: '0.9rem', color: '#94A3B8', lineHeight: 1.7 }}>
                  {summaryText}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Charts row */}
        {report.spendBreakdown && report.spendBreakdown.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 32 }} className="chart-grid">
            <DonutChart data={report.spendBreakdown} title="Current Spend Breakdown" />
            <OptimizationScore score={report.optimizationScore} />
          </div>
        )}

        {/* Recommendations */}
        <div style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#F1F5F9', marginBottom: 16, letterSpacing: '-0.02em' }}>
            Tool-by-Tool Recommendations
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {report.recommendations.map((rec, i) => (
              <RecommendationCard key={i} recommendation={rec} />
            ))}
          </div>
        </div>

        {/* High savings CTA for Credex */}
        {isHighSavings && (
          <div style={{
            background: 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(147,51,234,0.08))',
            border: '1px solid rgba(124,58,237,0.3)',
            borderRadius: 16, padding: '28px 32px',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            flexWrap: 'wrap', gap: 20, marginBottom: 32,
          }}>
            <div>
              <p style={{ fontSize: '0.75rem', color: '#a78bfa', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
                Ready to save more? · Credex
              </p>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#F1F5F9', letterSpacing: '-0.02em', marginBottom: 6 }}>
                Get discounted AI credits through Credex
              </h3>
              <p style={{ fontSize: '0.875rem', color: '#64748B', maxWidth: 400 }}>
                We source discounted Cursor, Claude, and ChatGPT credits from companies that overforecast.
                Substantial savings beyond what any plan change can achieve.
              </p>
            </div>
            <button onClick={() => setShowLead(true)} style={{
              background: 'linear-gradient(135deg, #7C3AED, #9333EA)',
              color: 'white', fontWeight: 700, borderRadius: 10, padding: '13px 24px',
              border: 'none', cursor: 'pointer', fontSize: '0.9rem',
              display: 'flex', alignItems: 'center', gap: 8,
              boxShadow: '0 4px 20px rgba(124,58,237,0.4)',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}>
              Book a Consultation <ExternalLink size={14} />
            </button>
          </div>
        )}

        {/* Share section */}
        <div style={{
          background: '#12151C', border: '1px solid #1E2535', borderRadius: 14, padding: '24px 28px',
          textAlign: 'center',
        }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#F1F5F9', marginBottom: 8 }}>
            Share this report
          </h3>
          <p style={{ fontSize: '0.85rem', color: '#64748B', marginBottom: 20 }}>
            Your identifying details are hidden in the public version. Only tools and savings are shown.
          </p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={() => window.open(getTwitterShareUrl(twitterText, shareUrl))} style={socialBtnStyle('#1DA1F2')}>
              <Twitter size={15} /> Share on Twitter
            </button>
            <button onClick={() => window.open(getLinkedInShareUrl(shareUrl))} style={socialBtnStyle('#0A66C2')}>
              <Linkedin size={15} /> Share on LinkedIn
            </button>
            <button onClick={copyShareUrl} style={socialBtnStyle('#7C3AED')}>
              <Share2 size={15} /> Copy Public Link
            </button>
          </div>
        </div>
      </div>

      {/* Lead capture modal */}
      {showLead && (
        <LeadCapture
          auditId={auditId}
          annualSavings={report.annualSavings}
          onClose={() => setShowLead(false)}
        />
      )}

      <style jsx>{`
        @media (max-width: 700px) {
          .chart-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}

function ShareButton({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <button onClick={onClick} style={{
      background: '#12151C', border: '1px solid #1E2535', borderRadius: 8,
      padding: '7px 14px', cursor: 'pointer', color: '#64748B', fontSize: '0.78rem', fontWeight: 600,
      display: 'flex', alignItems: 'center', gap: 5, transition: 'all 0.15s ease',
    }}
      onMouseOver={(e) => e.currentTarget.style.borderColor = '#7C3AED'}
      onMouseOut={(e) => e.currentTarget.style.borderColor = '#1E2535'}
    >
      {icon} {label}
    </button>
  )
}

function OptimizationScore({ score }: { score: number }) {
  const color = getScoreColor(score)
  const label = getScoreLabel(score)
  const circumference = 2 * Math.PI * 52
  const offset = circumference - (score / 100) * circumference

  return (
    <div style={{
      background: '#12151C', border: '1px solid #1E2535', borderRadius: 14, padding: 24,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    }}>
      <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#F1F5F9', marginBottom: 24, alignSelf: 'flex-start' }}>
        Optimization Score
      </h3>
      <div style={{ position: 'relative', width: 140, height: 140 }}>
        <svg width={140} height={140} style={{ transform: 'rotate(-90deg)' }}>
          <circle cx={70} cy={70} r={52} fill="none" stroke="#1E2535" strokeWidth={10} />
          <circle
            cx={70} cy={70} r={52} fill="none"
            stroke={color} strokeWidth={10}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 1s ease', filter: `drop-shadow(0 0 6px ${color}60)` }}
          />
        </svg>
        <div style={{
          position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          textAlign: 'center',
        }}>
          <p style={{ fontSize: '2rem', fontWeight: 900, color: '#F1F5F9', letterSpacing: '-0.04em', lineHeight: 1 }}>{score}</p>
          <p style={{ fontSize: '0.65rem', color, fontWeight: 600, marginTop: 4 }}>{label}</p>
        </div>
      </div>
      <p style={{ fontSize: '0.8rem', color: '#64748B', marginTop: 16, textAlign: 'center', lineHeight: 1.5 }}>
        {score >= 85
          ? 'Your AI stack is well-optimized.'
          : score >= 60
          ? 'Some improvements available.'
          : 'Significant savings opportunities exist.'}
      </p>
    </div>
  )
}

function LoadingState() {
  return (
    <div style={{ minHeight: '100vh', background: '#080A0F', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{
          width: 56, height: 56, borderRadius: '50%',
          border: '3px solid #1E2535', borderTopColor: '#7C3AED',
          animation: 'spin 1s linear infinite', margin: '0 auto 20px',
        }} />
        <p style={{ color: '#64748B', fontSize: '0.9rem' }}>Loading your report…</p>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    </div>
  )
}

function buildFallbackSummary(report: AuditResult): string {
  const count = report.recommendations.filter(r => r.estimatedSavings > 0).length
  const topRec = report.recommendations.sort((a, b) => b.estimatedSavings - a.estimatedSavings)[0]
  return `Your audit reveals ${formatCurrency(report.monthlySavings)} in monthly savings (${formatCurrency(report.annualSavings)}/year) across ${count} tools. ${topRec ? `The highest-impact action is to ${topRec.recommendedAction} ${topRec.toolName}, saving ${formatCurrency(topRec.estimatedSavings)}/month — ${topRec.reason}` : ''} Implementing these changes would optimize your optimization score from the current level.`
}

const socialBtnStyle = (accent: string): React.CSSProperties => ({
  background: `${accent}15`,
  border: `1px solid ${accent}30`,
  color: '#94A3B8',
  borderRadius: 8, padding: '10px 18px',
  cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600,
  display: 'flex', alignItems: 'center', gap: 8,
  transition: 'all 0.2s ease',
})

// Demo report for when backend isn't available
const DEMO_REPORT: AuditResult = {
  auditId: 'demo',
  totalCurrentSpend: 420,
  totalOptimizedSpend: 249,
  monthlySavings: 171,
  annualSavings: 2052,
  optimizationScore: 62,
  createdAt: new Date().toISOString(),
  summary: 'Your team is overspending on AI subscriptions by approximately $171/month. The primary opportunity is switching your ChatGPT Team plan to Plus (you only have 2 users) and reducing over-provisioned Cursor seats. These changes alone would save $2,052/year with zero capability reduction.',
  spendBreakdown: [
    { toolId: 'chatgpt', toolName: 'ChatGPT', amount: 180, percentage: 42.9, color: '#10A37F' },
    { toolId: 'cursor', toolName: 'Cursor', amount: 120, percentage: 28.6, color: '#7C3AED' },
    { toolId: 'claude', toolName: 'Claude', amount: 80, percentage: 19.0, color: '#D97706' },
    { toolId: 'copilot', toolName: 'Copilot', amount: 40, percentage: 9.5, color: '#6366F1' },
  ],
  recommendations: [
    {
      toolId: 'chatgpt',
      toolName: 'ChatGPT',
      currentPlan: 'Team ($30/user)',
      currentSpend: 180,
      recommendedAction: 'downgrade',
      recommendedPlan: 'Plus ($20/user)',
      estimatedSavings: 80,
      reason: 'Team plan requires minimum 2 users but provides admin features you don\'t use. Plus gives identical model access at $20/seat.',
      priority: 'high',
    },
    {
      toolId: 'cursor',
      toolName: 'Cursor',
      currentPlan: 'Business ($40/user)',
      currentSpend: 120,
      recommendedAction: 'downgrade',
      recommendedPlan: 'Pro ($20/user)',
      estimatedSavings: 60,
      reason: 'Business plan adds SSO and audit logs — features a 3-person team doesn\'t need. Pro includes unlimited completions.',
      priority: 'high',
    },
    {
      toolId: 'claude',
      toolName: 'Claude',
      currentPlan: 'Team ($30/user)',
      currentSpend: 80,
      recommendedAction: 'optimize_seats',
      estimatedSavings: 31,
      reason: 'You\'re paying for more seats than active users. Audit seat usage and remove inactive accounts.',
      priority: 'medium',
    },
    {
      toolId: 'copilot',
      toolName: 'GitHub Copilot',
      currentPlan: 'Business ($19/user)',
      currentSpend: 40,
      recommendedAction: 'optimal',
      estimatedSavings: 0,
      reason: 'You\'re on the right plan for your team size and usage patterns. Business tier audit logs are valuable at this size.',
      priority: 'low',
    },
  ],
}
