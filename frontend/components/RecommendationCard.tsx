'use client'

import { ToolRecommendation, RecommendationType } from '@/types'
import { formatCurrency } from '@/utils'
import { TOOL_DEFINITIONS } from '@/lib/tools'
import { ArrowRight, TrendingDown, AlertTriangle, CheckCircle2, Zap, Info } from 'lucide-react'

interface RecommendationCardProps {
  recommendation: ToolRecommendation
}

const TYPE_CONFIG: Record<RecommendationType, { label: string; color: string; bg: string; border: string; icon: React.ReactNode }> = {
  downgrade: {
    label: 'Downgrade Plan',
    color: '#F59E0B',
    bg: 'rgba(245,158,11,0.08)',
    border: 'rgba(245,158,11,0.25)',
    icon: <TrendingDown size={14} />,
  },
  switch: {
    label: 'Switch Tool',
    color: '#7C3AED',
    bg: 'rgba(124,58,237,0.08)',
    border: 'rgba(124,58,237,0.25)',
    icon: <ArrowRight size={14} />,
  },
  optimize_seats: {
    label: 'Reduce Seats',
    color: '#EF4444',
    bg: 'rgba(239,68,68,0.08)',
    border: 'rgba(239,68,68,0.25)',
    icon: <AlertTriangle size={14} />,
  },
  right_sized: {
    label: 'Right Sized',
    color: '#10B981',
    bg: 'rgba(16,185,129,0.08)',
    border: 'rgba(16,185,129,0.25)',
    icon: <CheckCircle2 size={14} />,
  },
  credits: {
    label: 'Use Credits',
    color: '#06B6D4',
    bg: 'rgba(6,182,212,0.08)',
    border: 'rgba(6,182,212,0.25)',
    icon: <Zap size={14} />,
  },
  optimal: {
    label: 'Optimal',
    color: '#10B981',
    bg: 'rgba(16,185,129,0.08)',
    border: 'rgba(16,185,129,0.25)',
    icon: <CheckCircle2 size={14} />,
  },
}

const PRIORITY_COLOR: Record<string, string> = {
  high: '#EF4444',
  medium: '#F59E0B',
  low: '#10B981',
}

export default function RecommendationCard({ recommendation: rec }: RecommendationCardProps) {
  const typeConfig = TYPE_CONFIG[rec.recommendedAction]
  const tool = TOOL_DEFINITIONS[rec.toolId as keyof typeof TOOL_DEFINITIONS]
  const hasSavings = rec.estimatedSavings > 0

  return (
    <div style={{
      background: '#12151C',
      border: '1px solid #1E2535',
      borderRadius: 14,
      padding: '20px 22px',
      transition: 'all 0.2s ease',
      position: 'relative',
    }}
      onMouseOver={(e) => {
        e.currentTarget.style.borderColor = '#2A3040'
        e.currentTarget.style.transform = 'translateX(3px)'
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.borderColor = '#1E2535'
        e.currentTarget.style.transform = 'none'
      }}
    >
      {/* Priority indicator */}
      <div style={{
        position: 'absolute', top: 0, left: 0, bottom: 0, width: 3,
        background: PRIORITY_COLOR[rec.priority],
        borderRadius: '14px 0 0 14px',
      }} />

      <div style={{ paddingLeft: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
        {/* Left: Tool info */}
        <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
          {tool && (
            <div style={{
              width: 40, height: 40, borderRadius: 10,
              background: `${tool.color}20`, border: `1px solid ${tool.color}30`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.72rem', fontWeight: 800, color: tool.color, flexShrink: 0,
            }}>
              {tool.shortName}
            </div>
          )}
          <div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 4, flexWrap: 'wrap' }}>
              <h3 style={{ fontSize: '0.975rem', fontWeight: 700, color: '#F1F5F9', letterSpacing: '-0.01em' }}>
                {rec.toolName}
              </h3>
              <div style={{
                background: typeConfig.bg,
                border: `1px solid ${typeConfig.border}`,
                borderRadius: 100, padding: '2px 10px',
                fontSize: '0.7rem', color: typeConfig.color, fontWeight: 700,
                display: 'flex', alignItems: 'center', gap: 4,
              }}>
                {typeConfig.icon}
                {typeConfig.label}
              </div>
            </div>

            {/* Current → Recommended */}
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8, flexWrap: 'wrap' }}>
              <span style={{
                fontSize: '0.78rem', color: '#64748B',
                background: '#0E1117', border: '1px solid #1E2535',
                borderRadius: 6, padding: '2px 8px',
              }}>
                {rec.currentPlan}
              </span>
              {rec.recommendedPlan && (
                <>
                  <ArrowRight size={12} color="#374151" />
                  <span style={{
                    fontSize: '0.78rem', color: '#10B981',
                    background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)',
                    borderRadius: 6, padding: '2px 8px',
                  }}>
                    {rec.recommendedPlan}
                  </span>
                </>
              )}
              {rec.alternativeTool && (
                <>
                  <ArrowRight size={12} color="#374151" />
                  <span style={{
                    fontSize: '0.78rem', color: '#7C3AED',
                    background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.25)',
                    borderRadius: 6, padding: '2px 8px',
                  }}>
                    Switch to {rec.alternativeTool}
                  </span>
                </>
              )}
            </div>

            {/* Reason */}
            <p style={{ fontSize: '0.82rem', color: '#64748B', lineHeight: 1.55 }}>
              {rec.reason}
            </p>
          </div>
        </div>

        {/* Right: Savings */}
        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          {hasSavings ? (
            <div>
              <p style={{
                fontSize: '1.3rem', fontWeight: 900, letterSpacing: '-0.03em',
                color: '#10B981',
              }}>
                -{formatCurrency(rec.estimatedSavings)}
              </p>
              <p style={{ fontSize: '0.72rem', color: '#64748B' }}>/month</p>
              <p style={{ fontSize: '0.7rem', color: '#374151', marginTop: 2 }}>
                {formatCurrency(rec.estimatedSavings * 12)}/yr
              </p>
            </div>
          ) : (
            <div style={{
              background: 'rgba(16,185,129,0.08)',
              border: '1px solid rgba(16,185,129,0.2)',
              borderRadius: 8, padding: '6px 12px',
            }}>
              <p style={{ fontSize: '0.75rem', color: '#10B981', fontWeight: 700 }}>✓ Optimal</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
