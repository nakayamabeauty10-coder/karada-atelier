import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'よくあるご質問（FAQ）',
  description: 'からだのアトリエへよくいただくご質問をまとめました。自費リハビリ、予約方法、料金、アクセスなどについてお答えします。',
  openGraph: {
    title: 'よくあるご質問（FAQ） | からだのアトリエ',
    description: 'からだのアトリエへよくいただくご質問をまとめました。自費リハビリ、予約方法、料金、アクセスなどについてお答えします。',
  },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'からだのアトリエは何をしてくれるところですか？',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '理学療法士による自費リハビリテーション施設です。保険適用のリハビリには時間や回数に制限がありますが、当施設では制限なく納得いくまでケアを受けられます。',
      },
    },
    {
      '@type': 'Question',
      name: '保険は使えますか？',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '自費（保険適用外）のサービスとなります。時間や回数の制限なく、ご自身のペースでケアを続けられます。',
      },
    },
    {
      '@type': 'Question',
      name: '料金体系を教えてください',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '店舗リハビリは60分 8,800円〜、訪問リハビリは40分 6,600円〜となっております。',
      },
    },
    {
      '@type': 'Question',
      name: '駐車場はありますか？',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'はい、駐車場を3台分完備しております。',
      },
    },
  ],
}

export default function FAQLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {children}
    </>
  )
}
