'use client'

import ScrollAnimation from './ScrollAnimation'

const features = [
  {
    number: '01',
    title: '完全個室・マンツーマン',
    description: 'プライバシーに配慮した完全個室で、理学療法士がお一人おひとりに向き合います。周りを気にせず、リラックスして施術を受けていただけます。',
  },
  {
    number: '02',
    title: '時間・回数の制限なし',
    description: '保険適用のリハビリとは異なり、時間や回数に制限がありません。納得いくまでケアを受けることができ、しっかりと体の改善を目指せます。',
  },
  {
    number: '03',
    title: '訪問サービスも対応',
    description: 'ご自宅への訪問リハビリや、買い物・外出のサポート、病院への付き添いなど、外出が難しい方にも安心のサービスをご用意しています。',
  },
]

export default function FeaturesSection() {
  return (
    <section id="features" className="py-32 md:py-40">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <ScrollAnimation className="text-center mb-20">
          <span className="section-title">FEATURES</span>
          <h2 className="section-heading text-white">選ばれる3つの理由</h2>
        </ScrollAnimation>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {features.map((feature, index) => (
            <ScrollAnimation
              key={feature.number}
              delay={index * 0.15}
            >
              <div className="bg-white/5 backdrop-blur-sm rounded-lg p-8 md:p-10 hover:bg-white/10 transition-colors duration-300 h-full text-center">
                <span className="text-accent-gold text-4xl font-light tracking-wider">
                  {feature.number}
                </span>
                <h3 className="text-white text-xl font-medium mt-4 mb-4">
                  {feature.title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  )
}
