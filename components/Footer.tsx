'use client'

import Link from 'next/link'

const footerLinks = [
  { name: 'コンセプト', href: '/#concept' },
  { name: '選ばれる理由', href: '/#features' },
  { name: 'サービス', href: '/#menu' },
  { name: 'スタッフ', href: '/#staff' },
  { name: 'アクセス', href: '/#salon' },
  { name: 'FAQ', href: '/faq' },
]

const legalLinks = [
  { name: '利用規約', href: '/terms' },
  { name: 'プライバシーポリシー', href: '/privacy' },
]

export default function Footer() {
  return (
    <footer className="relative z-10 bg-primary-900 text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-20">
        <div className="grid md:grid-cols-3 gap-12 md:gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-1">
            <Link href="/" className="inline-block">
              <span className="text-2xl font-serif tracking-wider">
                からだのアトリエ
              </span>
            </Link>
            <p className="mt-4 text-white/60 text-sm leading-relaxed">
              浜松市中央区の自費リハビリテーション施設。
              <br />
              理学療法士による完全個室・マンツーマン対応で、
              <br />
              保険の制限なく納得いくまでケアいたします。
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="#"
                className="w-11 h-11 rounded-full bg-[#06C755] flex items-center justify-center hover:opacity-80 transition-opacity"
                aria-label="LINE公式アカウント"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
                  <path d="M12 2C6.48 2 2 5.82 2 10.5c0 2.55 1.25 4.84 3.23 6.5-.15.85-.5 2-.93 2.95-.1.25.1.5.35.45 1.15-.2 2.75-.7 3.85-1.2.95.3 2 .45 3.05.45 5.52 0 10-3.82 10-8.5S17.52 2 12 2z"/>
                </svg>
              </a>
              <a
                href="#"
                className="w-11 h-11 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] flex items-center justify-center hover:opacity-80 transition-opacity"
                aria-label="Instagram"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-1">
            <h4 className="text-accent-gold text-sm tracking-[0.2em] mb-6">
              MENU
            </h4>
            <nav className="space-y-3">
              {footerLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="block text-white/70 text-sm hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-1">
            <h4 className="text-accent-gold text-sm tracking-[0.2em] mb-6">
              CONTACT
            </h4>
            <div className="space-y-4 text-white/70 text-sm">
              <div>
                <p className="text-white/90 leading-relaxed">
                  〒430-0923<br />
                  静岡県浜松市中央区幸1-15-27 1F
                </p>
              </div>
              <div>
                <a
                  href="mailto:info@karada-atelier.jp"
                  className="hover:text-accent-gold transition-colors"
                >
                  info@karada-atelier.jp
                </a>
              </div>
              <div className="pt-2">
                <p>営業時間: 9:00〜20:00</p>
                <p>定休日: 不定休（完全予約制）</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex gap-6">
              {legalLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-white/50 text-xs hover:text-white/80 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <p className="text-white/40 text-xs">
              © 2026 からだのアトリエ All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
