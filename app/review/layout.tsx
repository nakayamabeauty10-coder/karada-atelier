import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'お客様の声',
  description: 'からだのアトリエをご利用いただいたお客様からの感想・口コミをご紹介します。自費リハビリの効果を実感された方々の声をご覧ください。',
  openGraph: {
    title: 'お客様の声 | からだのアトリエ',
    description: 'からだのアトリエをご利用いただいたお客様からの感想・口コミをご紹介します。',
  },
}

export default function ReviewLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
