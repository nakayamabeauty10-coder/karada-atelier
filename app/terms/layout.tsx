import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '利用規約',
  description: 'からだのアトリエの利用規約です。サービスのご利用条件についてご確認ください。',
}

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
