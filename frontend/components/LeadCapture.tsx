'use client'

import { useState } from 'react'
import { auditService } from '@/services/api'
import { X, Mail, Building2, Briefcase, Users, Loader2, CheckCircle } from 'lucide-react'
import toast from 'react-hot-toast'

interface LeadCaptureProps {
  auditId: string
  annualSavings: number
  onClose: () => void
}

export default function LeadCapture({ auditId, annualSavings, onClose }: LeadCaptureProps) {
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')
  const [teamSize, setTeamSize] = useState('')
  const [honeypot, setHoneypot] = useState('') // abuse protection
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  const isHighSavings = annualSavings >= 500 * 12

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (honeypot) return // bot trap

    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      toast.error('Please enter a valid email address')
      return
    }

    setLoading(true)
    try {
      await auditService.saveLead({
        email,
        company: company || undefined,
        role: role || undefined,
        teamSize: teamSize ? Number(teamSize) : undefined,
        auditId,
      })
      setDone(true)
      toast.success('Report sent! Check your inbox.')
    } catch {
      toast.error('Failed to send report. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 200,
      background: 'rgba(8,10,15,0.85)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '24px',
    }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div style={{
        background: '#12151C',
        border: '1px solid #1E2535',
        borderRadius: 20,
        padding: '36px',
        maxWidth: 460,
        width: '100%',
        position: 'relative',
        boxShadow: '0 40px 80px rgba(0,0,0,0.6)',
      }}>
        {/* Close */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute', top: 16, right: 16,
            width: 32, height: 32, borderRadius: '50%',
            background: '#1E2535', border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#64748B', transition: 'all 0.15s ease',
          }}
          onMouseOver={(e) => e.currentTarget.style.background = '#2A3040'}
          onMouseOut={(e) => e.currentTarget.style.background = '#1E2535'}
        >
          <X size={14} />
        </button>

        {done ? (
          <SuccessState annualSavings={annualSavings} onClose={onClose} />
        ) : (
          <>
            {/* Header */}
            <div style={{ marginBottom: 24 }}>
              <div style={{
                width: 48, height: 48, borderRadius: 12,
                background: 'linear-gradient(135deg, #7C3AED20, #9333EA15)',
                border: '1px solid rgba(124,58,237,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: 16,
              }}>
                <Mail size={22} color="#a78bfa" />
              </div>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#F1F5F9', letterSpacing: '-0.03em', marginBottom: 8 }}>
                Get your full report
              </h2>
              <p style={{ fontSize: '0.875rem', color: '#64748B', lineHeight: 1.55 }}>
                We found{' '}
                <strong style={{ color: '#10B981' }}>
                  ${(annualSavings).toLocaleString()} in annual savings
                </strong>
                . Enter your email to receive the detailed PDF breakdown.
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Honeypot field (hidden) */}
              <input
                type="text"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                style={{ display: 'none' }}
                tabIndex={-1}
                aria-hidden="true"
                autoComplete="off"
              />

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 20 }}>
                <FormField
                  icon={<Mail size={14} />}
                  label="Work Email *"
                  type="email"
                  value={email}
                  onChange={setEmail}
                  placeholder="founder@startup.com"
                  required
                />
                <FormField
                  icon={<Building2 size={14} />}
                  label="Company Name"
                  value={company}
                  onChange={setCompany}
                  placeholder="Acme Corp"
                />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <FormField
                    icon={<Briefcase size={14} />}
                    label="Your Role"
                    value={role}
                    onChange={setRole}
                    placeholder="CTO"
                  />
                  <FormField
                    icon={<Users size={14} />}
                    label="Team Size"
                    type="number"
                    value={teamSize}
                    onChange={setTeamSize}
                    placeholder="12"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || !email}
                style={{
                  width: '100%',
                  background: email && !loading
                    ? 'linear-gradient(135deg, #7C3AED, #9333EA)'
                    : '#1E2535',
                  color: email && !loading ? 'white' : '#374151',
                  fontWeight: 700, borderRadius: 10, padding: '13px',
                  border: 'none', cursor: email && !loading ? 'pointer' : 'not-allowed',
                  fontSize: '0.975rem', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', gap: 8,
                  transition: 'all 0.2s ease',
                  boxShadow: email && !loading ? '0 4px 20px rgba(124,58,237,0.35)' : 'none',
                }}
              >
                {loading ? (
                  <><Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /> Sending…</>
                ) : (
                  'Email My Report'
                )}
              </button>

              <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginTop: 14 }}>
                <span style={{ fontSize: '0.72rem', color: '#374151', display: 'flex', alignItems: 'center', gap: 4 }}>
                  🔒 Privacy Protected
                </span>
                <span style={{ fontSize: '0.72rem', color: '#374151', display: 'flex', alignItems: 'center', gap: 4 }}>
                  🚫 No Spam
                </span>
              </div>
            </form>

            {isHighSavings && (
              <div style={{
                marginTop: 20, padding: '14px 16px',
                background: 'rgba(124,58,237,0.08)',
                border: '1px solid rgba(124,58,237,0.2)',
                borderRadius: 10,
              }}>
                <p style={{ fontSize: '0.78rem', color: '#a78bfa', fontWeight: 600, marginBottom: 4 }}>
                  💡 You qualify for Credex savings
                </p>
                <p style={{ fontSize: '0.72rem', color: '#64748B', lineHeight: 1.5 }}>
                  With ${annualSavings.toLocaleString()}/year in potential savings, Credex discounted AI credits
                  could save you even more. We&apos;ll reach out after sending your report.
                </p>
              </div>
            )}
          </>
        )}

        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    </div>
  )
}

function FormField({
  icon, label, type = 'text', value, onChange, placeholder, required,
}: {
  icon: React.ReactNode
  label: string
  type?: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  required?: boolean
}) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: '0.75rem', color: '#64748B', fontWeight: 600, marginBottom: 6 }}>
        {label}
      </label>
      <div style={{ position: 'relative' }}>
        <div style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#374151' }}>
          {icon}
        </div>
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          style={{
            background: '#0E1117', border: '1px solid #1E2535',
            borderRadius: 8, padding: '10px 12px 10px 36px',
            color: '#F1F5F9', fontSize: '0.875rem', width: '100%',
            outline: 'none', transition: 'all 0.2s ease',
            fontFamily: 'Inter, sans-serif',
          }}
          onFocus={(e) => e.target.style.borderColor = '#7C3AED'}
          onBlur={(e) => e.target.style.borderColor = '#1E2535'}
        />
      </div>
    </div>
  )
}

function SuccessState({ annualSavings, onClose }: { annualSavings: number; onClose: () => void }) {
  return (
    <div style={{ textAlign: 'center', padding: '20px 0' }}>
      <div style={{
        width: 64, height: 64, borderRadius: '50%',
        background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        margin: '0 auto 20px',
      }}>
        <CheckCircle size={30} color="#10B981" />
      </div>
      <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#F1F5F9', marginBottom: 10 }}>
        Report sent! 🎉
      </h2>
      <p style={{ fontSize: '0.875rem', color: '#64748B', lineHeight: 1.6, marginBottom: 24 }}>
        Check your inbox for your full audit report with {' '}
        <strong style={{ color: '#10B981' }}>${annualSavings.toLocaleString()}/year</strong> in savings opportunities.
      </p>
      <button
        onClick={onClose}
        style={{
          background: 'linear-gradient(135deg, #7C3AED, #9333EA)',
          color: 'white', fontWeight: 700, borderRadius: 10, padding: '11px 28px',
          border: 'none', cursor: 'pointer', fontSize: '0.9rem',
          boxShadow: '0 4px 16px rgba(124,58,237,0.35)',
        }}
      >
        Back to Report
      </button>
    </div>
  )
}
