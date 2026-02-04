'use client'

import ScrollAnimation from './ScrollAnimation'

const menuItems = [
  {
    id: 1,
    name: '店舗リハビリ',
    price: '60分 8,800円〜',
    target: 'からだの不調を根本から改善したい方',
    description:
      '完全個室での施術。理学療法士の手技による丁寧なケアで、からだの不調を根本から改善します。保険適用のリハビリでは物足りない方、じっくりとケアを受けたい方におすすめです。',
    features: ['完全個室対応', '丁寧なカウンセリング', '根本改善', 'オーダーメイド施術'],
  },
  {
    id: 2,
    name: '訪問リハビリ',
    price: '40分 6,600円〜',
    target: '外出が難しい方、ご自宅でケアを受けたい方',
    description:
      'ご自宅への出張施術や、買い物・外出のサポート、病院への付き添いなど、暮らしに寄り添うサービス。移動が困難な方でも安心してリハビリを受けられます。',
    features: ['自宅訪問対応', '外出サポート', '病院付き添い', '生活支援'],
  },
]

export default function MenuSection() {
  return (
    <section id="menu" className="py-32 md:py-40">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        {/* Section Title */}
        <ScrollAnimation className="text-center mb-12">
          <span className="section-title">SERVICES</span>
          <h2 className="section-heading text-white">サービス内容</h2>
        </ScrollAnimation>

        {/* Introduction */}
        <ScrollAnimation delay={0.2} className="text-center mb-20">
          <p className="text-white/80 leading-loose">
            店舗での施術から訪問リハビリまで、
            <br className="hidden md:block" />
            お客様のニーズに合わせたサービスをご提供します。
          </p>
        </ScrollAnimation>

        {/* Menu Cards */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-10">
          {menuItems.map((menu, index) => (
            <ScrollAnimation
              key={menu.id}
              delay={0.15 * index}
              direction={index % 2 === 0 ? 'left' : 'right'}
            >
              <div className="bg-white/5 backdrop-blur-sm rounded-lg overflow-hidden hover:bg-white/10 transition-colors duration-300 h-full">
                {/* Header */}
                <div className="bg-gradient-to-r from-accent-gold/20 to-transparent p-8 text-center">
                  <h3 className="text-2xl font-light tracking-wider text-white mb-2">
                    {menu.name}
                  </h3>
                  <p className="text-accent-gold text-lg font-medium tracking-wider">
                    {menu.price}
                  </p>
                </div>

                {/* Content */}
                <div className="p-8">
                  <div className="mb-6">
                    <span className="text-accent-gold text-sm tracking-wider">
                      こんな方におすすめ
                    </span>
                    <p className="mt-2 text-white/80 text-sm leading-relaxed">
                      {menu.target}
                    </p>
                  </div>

                  <p className="text-white/70 leading-loose text-sm mb-6">
                    {menu.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {menu.features.map((feature, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-white/10 text-white/80 text-xs rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>

        {/* Note */}
        <ScrollAnimation delay={0.5} className="mt-16 text-center">
          <p className="text-white/50 text-sm">
            ※ 初回カウンセリングで、あなたのお悩みをじっくりお聞かせください
          </p>
        </ScrollAnimation>
      </div>
    </section>
  )
}
