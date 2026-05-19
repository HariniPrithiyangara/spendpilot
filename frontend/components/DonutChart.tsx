'use client'

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { SpendBreakdownItem } from '@/types'
import { formatCurrency } from '@/utils'

interface DonutChartProps {
  data: SpendBreakdownItem[]
  title?: string
  totalLabel?: string
}

const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ payload: SpendBreakdownItem }> }) => {
  if (active && payload && payload.length) {
    const item = payload[0].payload
    return (
      <div style={{
        background: '#12151C', border: '1px solid #1E2535',
        borderRadius: 10, padding: '10px 14px',
      }}>
        <p style={{ fontSize: '0.85rem', fontWeight: 700, color: '#F1F5F9', marginBottom: 4 }}>
          {item.toolName}
        </p>
        <p style={{ fontSize: '0.8rem', color: '#64748B' }}>
          {formatCurrency(item.amount)}/mo ({item.percentage.toFixed(1)}%)
        </p>
      </div>
    )
  }
  return null
}

const CustomLegend = ({ payload }: { payload?: Array<{ color: string; value: string; payload: { payload: SpendBreakdownItem } }> }) => {
  if (!payload) return null
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '0 12px' }}>
      {payload.map((entry, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 10, height: 10, borderRadius: 2, background: entry.color, flexShrink: 0 }} />
          <span style={{ fontSize: '0.78rem', color: '#94A3B8' }}>
            {entry.value}
          </span>
          <span style={{ fontSize: '0.78rem', color: '#64748B', marginLeft: 'auto' }}>
            {(entry.payload?.payload?.percentage || 0).toFixed(0)}%
          </span>
        </div>
      ))}
    </div>
  )
}

export default function DonutChart({ data, title = 'Spend Breakdown', totalLabel }: DonutChartProps) {
  const total = data.reduce((s, d) => s + d.amount, 0)

  return (
    <div style={{
      background: '#12151C', border: '1px solid #1E2535',
      borderRadius: 14, padding: 24,
    }}>
      <h3 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#F1F5F9', marginBottom: 20 }}>
        {title}
      </h3>

      <div style={{ display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', width: 180, height: 180, flexShrink: 0 }}>
          <ResponsiveContainer width={180} height={180}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={56}
                outerRadius={80}
                paddingAngle={3}
                dataKey="amount"
                nameKey="toolName"
                strokeWidth={0}
              >
                {data.map((entry, i) => (
                  <Cell key={`cell-${i}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>

          {/* Center label */}
          <div style={{
            position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
            textAlign: 'center', pointerEvents: 'none',
          }}>
            <p style={{ fontSize: '1.1rem', fontWeight: 900, color: '#F1F5F9', letterSpacing: '-0.03em' }}>
              {formatCurrency(total)}
            </p>
            <p style={{ fontSize: '0.65rem', color: '#64748B' }}>{totalLabel || 'per month'}</p>
          </div>
        </div>

        {/* Legend */}
        <div style={{ flex: 1, minWidth: 120 }}>
          <CustomLegend
            payload={data.map(d => ({
              color: d.color,
              value: d.toolName,
              payload: { payload: d },
            }))}
          />
        </div>
      </div>
    </div>
  )
}
