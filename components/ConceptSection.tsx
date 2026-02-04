'use client'

import ScrollAnimation from './ScrollAnimation'

export default function ConceptSection() {
  return (
    <section id="concept" className="relative py-32 md:py-40 overflow-hidden">
      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-8">
        <ScrollAnimation className="text-center mb-16">
          <span className="section-title">CONCEPT</span>
          <h2 className="section-heading text-white">からだのアトリエについて</h2>
        </ScrollAnimation>

        <div className="space-y-8 text-center">
          <ScrollAnimation delay={0.2}>
            <p className="text-lg md:text-xl leading-loose tracking-wider text-white">
              保険適用の制限を超えて、
              <br className="hidden md:block" />
              納得いくまでケアを受けられる場所。
            </p>
          </ScrollAnimation>

          <ScrollAnimation delay={0.4}>
            <p className="text-base md:text-lg leading-loose tracking-wide text-white/90">
              からだのアトリエは、
              <br />
              理学療法士による
              <br />
              <span className="text-accent-gold">自費リハビリテーション</span>施設です。
            </p>
          </ScrollAnimation>

          <ScrollAnimation delay={0.6}>
            <p className="text-base md:text-lg leading-loose tracking-wide text-white/90">
              病院でのリハビリには
              <br />
              時間や回数の制限があります。
              <br />
              「もっと続けたい」「もっとケアを受けたい」
              <br />
              そんな想いに応えるために生まれました。
            </p>
          </ScrollAnimation>

          <ScrollAnimation delay={0.8}>
            <p className="text-base md:text-lg leading-loose tracking-wide text-white/90">
              完全個室・マンツーマンで、
              <br />
              お一人おひとりの体と向き合い、
              <br />
              あなたらしい生活を取り戻す
              <br />
              お手伝いをいたします。
            </p>
          </ScrollAnimation>
        </div>

        {/* Decorative Line */}
        <ScrollAnimation delay={1} className="mt-16 flex justify-center">
          <div className="w-px h-20 bg-gradient-to-b from-transparent via-accent-gold to-transparent" />
        </ScrollAnimation>
      </div>
    </section>
  )
}
