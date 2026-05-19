'use client'

import { formatCurrency } from '@/utils'
import { TrendingDown, Calendar, Zap } from 'lucide-react'

interface SavingsCardProps {
  monthlySavings: number
  annualSavings: number
  optimizationScore: number
  totalCurrentSpend: number
  totalOptimizedSpend: number
}

export default function SavingsCard({
  monthlySavings,
  annualSavings,
  optimizationScore,
  totalCurrentSpend,
  totalOptimizedSpend,
}: SavingsCardProps) {
  const isOptimal = monthlySavings <= 0

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }} className="savings-grid">
      {/* Current Spend */}
      <MetricCard
        label="Current Spend"
        value={formatCurrency(totalCurrentSpend)}
        suffix="/mo"
        color="#EF4444"
        sublabel="What you pay today"
      />

      {/* Optimized */}
      <MetricCard
        label="Optimized Spend"
        value={formatCurrency(totalOptimizedSpend)}
        suffix="/mo"
        color="#10B981"
        sublabel="After recommendations"
      />

      {/* Monthly savings */}
      <div style={{
        background: '#12151C',
        border: `1px solid ${monthlySavings > 0 ? 'rgba(16,185,129,0.3)' : '#1E2535'}`,
        borderRadius: 14, padding: 22,
        boxShadow: monthlySavings > 0 ? '0 0 24px rgba(16,185,129,0.08)' : 'none',
        position: 'relative', overflow: 'hidden',
      }}>
        {monthlySavings > 0 && (
          <div style={{
            position: 'absolute', top: -1, left: -1, right: -1, height: 3,
            background: 'linear-gradient(90deg, #10B981, #34D399)',
          }} />
        )}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
          <span style={{ fontSize: '0.72rem', color: '#64748B', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Monthly Savings
          </span>
          <TrendingDown size={14} color={monthlySavings > 0 ? '#10B981' : '#374151'} />
        </div>
        <div>
          <span style={{
            fontSize: '1.7rem', fontWeight: 900, letterSpacing: '-0.04em',
            color: monthlySavings > 0 ? '#10B981' : '#F1F5F9',
          }}>
            {isOptimal ? '—' : formatCurrency(monthlySavings)}
          </span>
          {!isOptimal && <span style={{ fontSize: '0.8rem', color: '#64748B' }}>/mo</span>}
        </div>
        <p style={{ fontSize: '0.72rem', color: '#374151', marginTop: 6 }}>
          {isOptimal ? 'You\'re spending optimally!' : 'Potential reduction'}
        </p>
      </div>

      {/* Annual */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(124,58,237,0.12), rgba(147,51,234,0.06))',
        border: '1px solid rgba(124,58,237,0.25)',
        borderRadius: 14, padding: 22,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: -1, left: -1, right: -1, height: 3,
          background: 'linear-gradient(90deg, #7C3AED, #9333EA)',
        }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
          <span style={{ fontSize: '0.72rem', color: '#64748B', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Annual Savings
          </span>
          <Calendar size={14} color="#7C3AED" />
        </div>
        <div>
          <span style={{
            fontSize: '1.7rem', fontWeight: 900, letterSpacing: '-0.04em',
            background: annualSavings > 0
              ? 'linear-gradient(135deg, #a78bfa, #7C3AED)'
              : 'linear-gradient(135deg, #F1F5F9, #94A3B8)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>
            {isOptimal ? '—' : formatCurrency(annualSavings)}
          </span>
        </div>
        <p style={{ fontSize: '0.72rem', color: '#374151', marginTop: 6 }}>
          {isOptimal ? 'Already optimal 🎉' : 'Over 12 months'}
        </p>
      </div>

      <style jsx>{`
        @media (max-width: 900px) {
          .savings-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 480px) {
          .savings-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}

function MetricCard({
  label, value, suffix, color, sublabel,
}: {
  label: string; value: string; suffix?: string; color: string; sublabel: string
}) {
  return (
    <div style={{
      background: '#12151C', border: '1px solid #1E2535', borderRadius: 14, padding: 22,
    }}>
      <span style={{ fontSize: '0.72rem', color: '#64748B', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: 10 }}>
        {label}
      </span>
      <div>
        <span style={{ fontSize: '1.7rem', fontWeight: 900, letterSpacing: '-0.04em', color }}>
          {value}
        </span>
        {suffix && <span style={{ fontSize: '0.8rem', color: '#64748B' }}>{suffix}</span>}
      </div>
      <p style={{ fontSize: '0.72rem', color: '#374151', marginTop: 6 }}>{sublabel}</p>
    </div>
  )
}
