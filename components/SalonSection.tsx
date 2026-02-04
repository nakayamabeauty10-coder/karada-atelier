'use client'

import ScrollAnimation from './ScrollAnimation'

export default function SalonSection() {
  return (
    <section id="salon" className="py-32 md:py-40">
      <div className="max-w-5xl mx-auto px-6 md:px-8">
        {/* Section Title */}
        <ScrollAnimation className="text-center mb-12">
          <span className="section-title">ACCESS</span>
          <h2 className="section-heading text-white">アクセス</h2>
        </ScrollAnimation>

        {/* Main Content */}
        <ScrollAnimation delay={0.2}>
          <div className="bg-white/5 backdrop-blur-sm rounded-lg overflow-hidden">
            {/* Map */}
            <div className="aspect-video md:aspect-[21/9]">
              <iframe
                src="https://maps.google.com/maps?q=%E9%9D%99%E5%B2%A1%E7%9C%8C%E6%B5%9C%E6%9D%BE%E5%B8%82%E4%B8%AD%E5%A4%AE%E5%8C%BA%E5%B9%B81-15-27&t=m&z=16&output=embed&iwloc=near"
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="からだのアトリエ 所在地"
              />
            </div>

            {/* Info */}
            <div className="p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-10">
                {/* Left: Details */}
                <div>
                  <h3 className="text-white text-2xl font-light tracking-wider mb-8">
                    からだのアトリエ
                  </h3>

                  <div className="space-y-5">
                    <div className="flex">
                      <span className="w-24 text-white/50 text-sm shrink-0">住所</span>
                      <p className="text-white/90 text-sm">
                        〒430-0923<br />
                        静岡県浜松市中央区幸1-15-27 1F
                      </p>
                    </div>
                    <div className="flex">
                      <span className="w-24 text-white/50 text-sm shrink-0">営業時間</span>
                      <p className="text-white/90 text-sm">9:00〜20:00（最終受付19:00）</p>
                    </div>
                    <div className="flex">
                      <span className="w-24 text-white/50 text-sm shrink-0">定休日</span>
                      <p className="text-white/90 text-sm">不定休（完全予約制）</p>
                    </div>
                    <div className="flex">
                      <span className="w-24 text-white/50 text-sm shrink-0">アクセス</span>
                      <p className="text-white/90 text-sm">遠鉄バス「泉町」停 徒歩2分</p>
                    </div>
                    <div className="flex">
                      <span className="w-24 text-white/50 text-sm shrink-0">メール</span>
                      <a
                        href="mailto:info@karada-atelier.jp"
                        className="text-white/90 text-sm hover:text-accent-gold transition-colors"
                      >
                        info@karada-atelier.jp
                      </a>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-8">
                    <span className="px-4 py-2 bg-accent-gold/20 text-accent-gold text-xs rounded-full">
                      駐車場3台完備
                    </span>
                    <span className="px-4 py-2 bg-accent-gold/20 text-accent-gold text-xs rounded-full">
                      完全予約制
                    </span>
                    <span className="px-4 py-2 bg-accent-gold/20 text-accent-gold text-xs rounded-full">
                      完全個室
                    </span>
                  </div>
                </div>

                {/* Right: CTA */}
                <div className="flex flex-col justify-center">
                  <div className="bg-white/5 rounded-lg p-8 text-center">
                    <p className="text-white text-lg mb-2">まずはお気軽にご相談ください</p>
                    <p className="text-white/60 text-sm mb-8">
                      初回カウンセリングで、<br />
                      あなたのお悩みをじっくりお聞かせください。
                    </p>

                    {/* LINE Button */}
                    <a
                      href="#"
                      className="flex items-center justify-center gap-3 w-full px-6 py-4 bg-[#06C755] text-white text-sm tracking-wider hover:bg-[#05a648] transition-colors rounded-full mb-4"
                    >
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.48 2 2 5.82 2 10.5c0 2.55 1.25 4.84 3.23 6.5-.15.85-.5 2-.93 2.95-.1.25.1.5.35.45 1.15-.2 2.75-.7 3.85-1.2.95.3 2 .45 3.05.45 5.52 0 10-3.82 10-8.5S17.52 2 12 2z"/>
                      </svg>
                      LINEで相談・予約
                    </a>

                    <a
                      href="mailto:info@karada-atelier.jp"
                      className="flex items-center justify-center w-full px-6 py-4 border border-white/30 text-white text-sm tracking-wider hover:bg-white/10 transition-colors rounded-full"
                    >
                      メールでお問い合わせ
                    </a>

                    <p className="text-white/50 text-xs mt-4">
                      24時間受付・お気軽にどうぞ
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  )
}
