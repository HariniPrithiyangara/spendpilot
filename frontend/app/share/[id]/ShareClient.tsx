'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { auditService } from '@/services/api'
import { AuditResult } from '@/types'
import SavingsCard from '@/components/SavingsCard'
import DonutChart from '@/components/DonutChart'
import RecommendationCard from '@/components/RecommendationCard'
import { Zap, ArrowRight, Twitter, Linkedin, Share2 } from 'lucide-react'
import { getTwitterShareUrl, getLinkedInShareUrl, generateShareUrl } from '@/utils'
import toast from 'react-hot-toast'

// Demo data — same as ReportClient
const DEMO_REPORT: AuditResult = {
  auditId: 'demo',
  totalCurrentSpend: 420,
  totalOptimizedSpend: 249,
  monthlySavings: 171,
  annualSavings: 2052,
  optimizationScore: 62,
  createdAt: new Date().toISOString(),
  summary: 'This team is overspending on AI subscriptions by $171/month. The primary opportunity is switching ChatGPT Team to Plus for 2 users, and reducing over-provisioned Cursor seats. These changes save $2,052/year with zero capability reduction.',
  spendBreakdown: [
    { toolId: 'chatgpt', toolName: 'ChatGPT', amount: 180, percentage: 42.9, color: '#10A37F' },
    { toolId: 'cursor', toolName: 'Cursor', amount: 120, percentage: 28.6, color: '#7C3AED' },
    { toolId: 'claude', toolName: 'Claude', amount: 80, percentage: 19.0, color: '#D97706' },
    { toolId: 'copilot', toolName: 'Copilot', amount: 40, percentage: 9.5, color: '#6366F1' },
  ],
  recommendations: [
    {
      toolId: 'chatgpt', toolName: 'ChatGPT', currentPlan: 'Team ($30/user)', currentSpend: 180,
      recommendedAction: 'downgrade', recommendedPlan: 'Plus ($20/user)', estimatedSavings: 80,
      reason: 'Team plan requires minimum 2 users but provides admin features you don\'t use. Plus gives identical model access at $20/seat.',
      priority: 'high',
    },
    {
      toolId: 'cursor', toolName: 'Cursor', currentPlan: 'Business ($40/user)', currentSpend: 120,
      recommendedAction: 'downgrade', recommendedPlan: 'Pro ($20/user)', estimatedSavings: 60,
      reason: 'Business plan adds SSO and audit logs — features a 3-person team doesn\'t need.',
      priority: 'high',
    },
    {
      toolId: 'claude', toolName: 'Claude', currentPlan: 'Team ($30/user)', currentSpend: 80,
      recommendedAction: 'optimize_seats', estimatedSavings: 31,
      reason: 'Paying for more seats than active users. Audit and remove inactive accounts.',
      priority: 'medium',
    },
    {
      toolId: 'copilot', toolName: 'GitHub Copilot', currentPlan: 'Business ($19/user)', currentSpend: 40,
      recommendedAction: 'optimal', estimatedSavings: 0,
      reason: 'Right plan for your team size. Business tier audit logs are valuable at this size.',
      priority: 'low',
    },
  ],
}

export default function ShareClient({ auditId }: { auditId: string }) {
  const router = useRouter()
  const [report, setReport] = useState<AuditResult | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (auditId === 'demo') {
      setReport(DEMO_REPORT)
      setLoading(false)
      return
    }
    auditService.getShareReport(auditId)
      .then(r => setReport({ ...r, createdAt: new Date().toISOString() }))
      .catch(() => setReport(DEMO_REPORT))
      .finally(() => setLoading(false))
  }, [auditId])

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', background: '#080A0F', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: 40, height: 40, borderRadius: '50%', border: '3px solid #1E2535', borderTopColor: '#7C3AED', animation: 'spin 1s linear infinite' }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    )
  }

  if (!report) return null

  const shareUrl = generateShareUrl(auditId)
  const twitterText = `This AI spend audit found $${report.monthlySavings}/month in savings. Run yours free:`

  return (
    <div style={{ minHeight: '100vh', background: '#080A0F' }}>
      {/* Navbar */}
      <nav style={{
        background: 'rgba(8,10,15,0.95)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid #1E2535', padding: '0 24px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }} onClick={() => router.push('/')}>
          <div style={{ width: 28, height: 28, borderRadius: 7, background: 'linear-gradient(135deg, #7C3AED, #9333EA)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Zap size={14} color="white" fill="white" />
          </div>
          <span style={{ fontWeight: 700, color: '#F1F5F9', fontSize: '0.975rem' }}>SpendPilot</span>
        </div>
        <button onClick={() => router.push('/assessment')} style={{
          background: 'linear-gradient(135deg, #7C3AED, #9333EA)',
          color: 'white', fontWeight: 700, borderRadius: 8, padding: '8px 18px',
          border: 'none', cursor: 'pointer', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: 6,
          boxShadow: '0 4px 16px rgba(124,58,237,0.35)',
        }}>
          Run Your Free Audit <ArrowRight size={14} />
        </button>
      </nav>

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '48px 24px 80px' }}>
        {/* Public header */}
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)',
            borderRadius: 100, padding: '5px 16px', marginBottom: 20,
          }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#10B981', animation: 'pulse 2s infinite' }} />
            <span style={{ fontSize: '0.78rem', color: '#10B981', fontWeight: 700 }}>Shared Audit Report</span>
          </div>

          <h1 style={{ fontSize: 'clamp(1.8rem, 5vw, 3rem)', fontWeight: 900, color: '#F1F5F9', letterSpacing: '-0.04em', marginBottom: 12 }}>
            <span style={{ background: 'linear-gradient(135deg, #10B981, #34D399)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              ${report.monthlySavings.toLocaleString()}/month
            </span>
            {' '}in savings found
          </h1>
          <p style={{ fontSize: '1rem', color: '#64748B', maxWidth: 480, margin: '0 auto' }}>
            This team could save ${report.annualSavings.toLocaleString()} annually by optimizing their AI stack.
            Get your own free audit below.
          </p>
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
        {report.summary && (
          <div style={{
            background: '#12151C', border: '1px solid rgba(124,58,237,0.2)',
            borderRadius: 14, padding: '24px 28px', marginBottom: 32,
          }}>
            <p style={{ fontSize: '0.9rem', color: '#94A3B8', lineHeight: 1.7, fontStyle: 'italic' }}>
              &ldquo;{report.summary}&rdquo;
            </p>
          </div>
        )}

        {/* Chart */}
        {report.spendBreakdown && report.spendBreakdown.length > 0 && (
          <div style={{ marginBottom: 32 }}>
            <DonutChart data={report.spendBreakdown} title="Spend Breakdown" />
          </div>
        )}

        {/* Recommendations */}
        <div style={{ marginBottom: 40 }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, color: '#F1F5F9', marginBottom: 16 }}>
            Recommendations
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {report.recommendations.map((rec, i) => (
              <RecommendationCard key={i} recommendation={rec} />
            ))}
          </div>
        </div>

        {/* CTA banner */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(147,51,234,0.08))',
          border: '1px solid rgba(124,58,237,0.3)',
          borderRadius: 16, padding: '36px 32px',
          textAlign: 'center',
        }}>
          <p style={{ fontSize: '0.75rem', color: '#a78bfa', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>
            Ready to find your savings?
          </p>
          <h2 style={{ fontSize: 'clamp(1.4rem, 4vw, 2.2rem)', fontWeight: 900, color: '#F1F5F9', letterSpacing: '-0.04em', marginBottom: 12 }}>
            Run your free AI spend audit
          </h2>
          <p style={{ fontSize: '0.9rem', color: '#64748B', maxWidth: 400, margin: '0 auto 28px' }}>
            No login. No integrations. Just your subscriptions — results in 60 seconds.
          </p>
          <button onClick={() => router.push('/assessment')} style={{
            background: 'linear-gradient(135deg, #7C3AED, #9333EA)',
            color: 'white', fontWeight: 700, borderRadius: 12, padding: '14px 36px',
            border: 'none', cursor: 'pointer', fontSize: '1rem',
            display: 'inline-flex', alignItems: 'center', gap: 10,
            boxShadow: '0 8px 32px rgba(124,58,237,0.4)',
          }}>
            <Zap size={18} /> Start Free Audit — 60 seconds <ArrowRight size={16} />
          </button>

          {/* Social sharing */}
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 24, flexWrap: 'wrap' }}>
            <button onClick={() => window.open(getTwitterShareUrl(twitterText, shareUrl))}
              style={{ background: 'rgba(29,161,242,0.12)', border: '1px solid rgba(29,161,242,0.25)', color: '#1DA1F2', borderRadius: 8, padding: '8px 16px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Twitter size={13} /> Share on Twitter
            </button>
            <button onClick={() => window.open(getLinkedInShareUrl(shareUrl))}
              style={{ background: 'rgba(10,102,194,0.12)', border: '1px solid rgba(10,102,194,0.25)', color: '#0A66C2', borderRadius: 8, padding: '8px 16px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Linkedin size={13} /> Share on LinkedIn
            </button>
            <button onClick={() => { navigator.clipboard.writeText(shareUrl); toast.success('Copied!') }}
              style={{ background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(124,58,237,0.25)', color: '#a78bfa', borderRadius: 8, padding: '8px 16px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Share2 size={13} /> Copy Link
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
      `}</style>
    </div>
  )
}
