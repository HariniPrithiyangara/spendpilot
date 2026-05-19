import ReportClient from './ReportClient'
import type { Metadata } from 'next'

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  return {
    title: `Audit Report ${id.slice(0, 8)} — SpendPilot`,
    description: 'Your AI spend optimization report — see where you\'re overpaying and how much you can save.',
    openGraph: {
      title: 'My AI Spend Audit — SpendPilot',
      description: 'I just found monthly savings on my AI tools. See your own audit in 60 seconds.',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'My AI Spend Audit — SpendPilot',
      description: 'I just found monthly savings on my AI tools.',
    },
  }
}

export default async function ReportPage({ params }: Props) {
  const { id } = await params
  return <ReportClient auditId={id} />
}
