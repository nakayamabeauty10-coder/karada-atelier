'use client'

import ScrollAnimation from './ScrollAnimation'

export default function StaffSection() {
  return (
    <section id="staff" className="py-32 md:py-40">
      <div className="max-w-4xl mx-auto px-6 md:px-8">
        <ScrollAnimation className="text-center mb-20">
          <span className="section-title">STAFF</span>
          <h2 className="section-heading text-white">スタッフ紹介</h2>
        </ScrollAnimation>

        <ScrollAnimation delay={0.2}>
          <div className="bg-white/5 backdrop-blur-sm rounded-lg overflow-hidden">
            <div className="flex flex-col md:flex-row">
              {/* Image */}
              <div className="md:w-2/5">
                <div className="aspect-square md:aspect-auto md:h-full placeholder-image">
                  <span className="text-sm">staff.jpg</span>
                </div>
              </div>

              {/* Info */}
              <div className="md:w-3/5 p-8 md:p-12 flex flex-col justify-center">
                <p className="text-accent-gold text-sm tracking-wider mb-2">
                  代表 / 理学療法士
                </p>
                <h3 className="text-white text-3xl font-light tracking-wider mb-6">
                  中山 栞
                </h3>
                <p className="text-white/80 leading-loose mb-6">
                  理学療法士として病院やクリニックでリハビリテーションに従事してきました。
                </p>
                <p className="text-white/80 leading-loose mb-6">
                  保険適用のリハビリには時間や回数の制限があり、
                  「もっとケアを続けたい」「もっと良くなりたい」という
                  患者様の声を多く聞いてきました。
                </p>
                <p className="text-white/80 leading-loose mb-6">
                  そんな想いに応えるため、
                  制限なく納得いくまでケアを受けられる
                  自費リハビリテーション施設として
                  「からだのアトリエ」を開業しました。
                </p>
                <p className="text-white/80 leading-loose">
                  完全個室・マンツーマンで、
                  お一人おひとりの体と向き合い、
                  あなたらしい生活を取り戻すお手伝いをいたします。
                </p>

                {/* Qualification */}
                <div className="mt-8 pt-6 border-t border-white/10">
                  <p className="text-white/50 text-xs tracking-wider mb-3">保有資格</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-4 py-2 bg-white/10 text-white/80 text-sm rounded-full">
                      理学療法士（国家資格）
                    </span>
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
