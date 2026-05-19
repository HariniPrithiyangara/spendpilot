import AuditWizard from '@/components/AuditWizard'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'AI Spend Audit — SpendPilot',
  description: 'Enter your AI tools and spending to get an instant optimization report.',
}

export default function AssessmentPage() {
  return <AuditWizard />
}
