import type { Metadata, Viewport } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PageBackground from '@/components/PageBackground'

const siteConfig = {
  name: 'からだのアトリエ',
  description: '浜松市中央区の自費リハビリテーション施設。理学療法士による完全個室・マンツーマン対応で、保険の制限なく納得いくまでケアいたします。',
  url: 'https://karada-atelier.jp',
  ogImage: 'https://karada-atelier.jp/images/ogp.jpg',
}

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | 浜松市の自費リハビリ | 理学療法士による完全個室ケア`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    '自費リハビリ',
    '浜松市',
    '理学療法士',
    'リハビリテーション',
    '完全個室',
    'マンツーマン',
    '訪問リハビリ',
    '浜松市中央区',
    'からだのアトリエ',
  ],
  authors: [{ name: '中山栞', url: siteConfig.url }],
  creator: '中山栞（理学療法士）',
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: siteConfig.url,
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#1a1a2e',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    email: 'info@karada-atelier.jp',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '幸1-15-27 1F',
      addressLocality: '浜松市中央区',
      addressRegion: '静岡県',
      postalCode: '430-0923',
      addressCountry: 'JP',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 34.7108,
      longitude: 137.7261,
    },
    openingHours: 'Mo-Su 09:00-20:00',
    priceRange: '¥6,600〜',
    image: siteConfig.ogImage,
    founder: {
      '@type': 'Person',
      name: '中山栞',
      jobTitle: '理学療法士',
    },
    medicalSpecialty: 'Physical Therapy',
    areaServed: {
      '@type': 'City',
      name: '浜松市',
    },
  }

  return (
    <html lang="ja">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        <PageBackground />
        <Header />
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
