'use client'

import ScrollAnimation from '@/components/ScrollAnimation'

const reviews = [
  {
    id: 1,
    name: 'M.S 様',
    age: '70代女性',
    symptom: '脳梗塞後のリハビリ',
    rating: 5,
    title: '保険のリハビリだけでは物足りなかった私に',
    content:
      '脳梗塞で入院し、退院後もリハビリを続けたかったのですが、保険適用のリハビリには回数制限があり困っていました。こちらでは納得いくまでリハビリを受けられるので、毎回しっかりと体を動かすことができます。完全個室なので周りを気にせずリハビリに集中できるのも良いです。',
    date: '2026年1月',
  },
  {
    id: 2,
    name: 'K.T 様',
    age: '60代男性',
    symptom: '膝の手術後のリハビリ',
    rating: 5,
    title: '病院のリハビリが終わった後も続けられる',
    content:
      '膝の手術後、病院でのリハビリ期間が終了してしまいました。まだ不安があったのですが、こちらで継続してケアを受けられています。理学療法士の先生なので安心感があり、回復の経過も丁寧に説明していただけます。',
    date: '2026年1月',
  },
  {
    id: 3,
    name: 'A.Y 様',
    age: '50代女性',
    symptom: '腰痛・歩行の不安',
    rating: 5,
    title: '訪問サービスがとても助かっています',
    content:
      '腰を痛めてから外出が億劫になっていましたが、自宅に来ていただけるので本当に助かっています。リハビリだけでなく、買い物への付き添いもお願いでき、少しずつ外出への自信が戻ってきました。',
    date: '2025年12月',
  },
  {
    id: 4,
    name: 'R.M 様',
    age: '80代男性',
    symptom: '体力低下・転倒予防',
    rating: 5,
    title: '完全個室で落ち着いてリハビリできます',
    content:
      '年齢とともに体力が落ち、転倒が心配になってきました。こちらでは完全個室でマンツーマンで見ていただけるので、恥ずかしさもなく、自分のペースでリハビリができます。先生もとても丁寧で安心です。',
    date: '2025年12月',
  },
  {
    id: 5,
    name: 'T.H 様',
    age: '40代男性',
    symptom: '肩関節の可動域制限',
    rating: 5,
    title: '時間制限なく、しっかりケアしてもらえる',
    content:
      '五十肩で病院のリハビリに通っていましたが、1回20分程度で物足りなさを感じていました。こちらでは60分じっくり施術していただけ、可動域も着実に改善しています。自費ですが、その価値は十分にあると思います。',
    date: '2025年11月',
  },
]

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <span
          key={i}
          className={`text-lg ${
            i < rating ? 'text-accent-gold' : 'text-white/20'
          }`}
        >
          ★
        </span>
      ))}
    </div>
  )
}

export default function ReviewPage() {
  return (
    <div className="pt-20 min-h-screen">
      {/* Hero */}
      <section className="py-20 md:py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-accent-gold text-sm tracking-[0.3em]">
            REVIEW
          </span>
          <h1 className="mt-4 text-3xl md:text-4xl font-light text-white tracking-wider">
            お客様の声
          </h1>
          <p className="mt-6 text-white/70 leading-relaxed">
            実際にご来店いただいたお客様からの
            <br className="md:hidden" />
            ご感想をご紹介します
          </p>
        </div>
      </section>

      {/* Reviews */}
      <section className="pb-32">
        <div className="max-w-4xl mx-auto px-6">
          <div className="space-y-8">
            {reviews.map((review, index) => (
              <ScrollAnimation key={review.id} delay={index * 0.1}>
                <article className="bg-white/5 backdrop-blur-sm rounded-lg p-8 md:p-10">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-white font-medium">
                          {review.name}
                        </span>
                        <span className="text-white/50 text-sm">
                          {review.age}
                        </span>
                      </div>
                      <p className="text-accent-gold text-sm">{review.symptom}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <StarRating rating={review.rating} />
                      <span className="text-white/40 text-xs">
                        {review.date}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-lg font-medium text-white mb-4">
                    {review.title}
                  </h3>
                  <p className="text-white/70 leading-loose">
                    {review.content}
                  </p>
                </article>
              </ScrollAnimation>
            ))}
          </div>

          {/* CTA */}
          <ScrollAnimation delay={0.5} className="mt-16 text-center">
            <p className="text-white/70 mb-6">
              保険の制限なく、納得いくまでリハビリを受けたい方へ
            </p>
            <a
              href="/#salon"
              className="inline-block px-12 py-4 bg-accent-gold text-white tracking-wider hover:bg-accent-bronze transition-colors rounded-sm"
            >
              無料相談・ご予約
            </a>
          </ScrollAnimation>
        </div>
      </section>
    </div>
  )
}
