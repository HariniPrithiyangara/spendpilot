'use client'

import { ToolId } from '@/types'
import { TOOL_DEFINITIONS } from '@/lib/tools'
import { useAuditStore } from '@/lib/store'
import { Check } from 'lucide-react'

interface ToolCardProps {
  toolId: ToolId
}

export default function ToolCard({ toolId }: ToolCardProps) {
  const tool = TOOL_DEFINITIONS[toolId]
  const { selectedTools, toggleTool } = useAuditStore()
  const isSelected = selectedTools.includes(toolId)

  return (
    <button
      onClick={() => toggleTool(toolId)}
      style={{
        background: isSelected ? `${tool.bgColor}` : '#12151C',
        border: `1px solid ${isSelected ? tool.color + '60' : '#1E2535'}`,
        borderRadius: 12,
        padding: '16px 18px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        position: 'relative',
        transition: 'all 0.2s ease',
        width: '100%',
        textAlign: 'left',
        boxShadow: isSelected ? `0 0 0 1px ${tool.color}40, 0 4px 16px ${tool.color}15` : 'none',
      }}
      onMouseOver={(e) => {
        if (!isSelected) {
          e.currentTarget.style.borderColor = `${tool.color}40`
          e.currentTarget.style.background = `${tool.bgColor}`
          e.currentTarget.style.transform = 'translateY(-1px)'
        }
      }}
      onMouseOut={(e) => {
        if (!isSelected) {
          e.currentTarget.style.borderColor = '#1E2535'
          e.currentTarget.style.background = '#12151C'
          e.currentTarget.style.transform = 'none'
        }
      }}
    >
      {/* Icon */}
      <div style={{
        width: 40, height: 40,
        background: `${tool.color}20`,
        border: `1px solid ${tool.color}30`,
        borderRadius: 8,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '0.75rem', fontWeight: 800,
        color: tool.color,
        flexShrink: 0,
        letterSpacing: '-0.01em',
      }}>
        {tool.shortName}
      </div>

      {/* Name */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{
          fontSize: '0.9rem', fontWeight: 600,
          color: isSelected ? '#F1F5F9' : '#94A3B8',
          letterSpacing: '-0.01em',
        }}>
          {tool.name}
        </p>
        <p style={{ fontSize: '0.72rem', color: '#374151', marginTop: 2 }}>
          {tool.plans.length} plans
        </p>
      </div>

      {/* Check */}
      {isSelected && (
        <div style={{
          width: 22, height: 22,
          background: tool.color,
          borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          <Check size={12} color="white" strokeWidth={3} />
        </div>
      )}
    </button>
  )
}
