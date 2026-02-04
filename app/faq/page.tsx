'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ScrollAnimation from '@/components/ScrollAnimation'

// Note: metadata is exported from a separate file for client components

const faqData = [
  {
    category: 'サービスについて',
    items: [
      {
        question: 'からだのアトリエは何をしてくれるところですか？',
        answer:
          '理学療法士による自費リハビリテーション施設です。保険適用のリハビリには時間や回数に制限がありますが、当施設では制限なく納得いくまでケアを受けられます。完全個室・マンツーマンで、お一人おひとりの体と向き合います。',
      },
      {
        question: '保険は使えますか？',
        answer:
          '自費（保険適用外）のサービスとなります。保険適用のリハビリでは物足りない方、もっとじっくりケアを受けたい方向けのサービスです。時間や回数の制限なく、ご自身のペースでケアを続けられます。',
      },
      {
        question: '訪問リハビリとはどのようなサービスですか？',
        answer:
          'ご自宅への出張施術だけでなく、買い物・外出のサポート、病院への付き添いなども行っています。移動が困難な方、外出に不安のある方でも安心してリハビリを受けられます。',
      },
      {
        question: '理学療法士とはどんな資格ですか？',
        answer:
          '理学療法士は医療系国家資格の1つで、国が認めた体の専門家です。国が定めた3年以上の養成校を卒業し、国家試験に合格した者のみが取得できる資格です。病院やクリニックでリハビリテーションを行う専門職として活躍しています。',
      },
    ],
  },
  {
    category: 'ご予約について',
    items: [
      {
        question: '予約は必須ですか？予約方法は？',
        answer:
          '完全予約制となっております。公式LINEまたはメール（info@karada-atelier.jp）でご予約いただけます。初回カウンセリングで、あなたのお悩みをじっくりお聞かせください。',
      },
      {
        question: '予約をキャンセルしたい場合はどうしたら良いですか？',
        answer:
          'ご予約前日までに、公式LINEまたはメールでご連絡ください。',
      },
    ],
  },
  {
    category: 'ご来店について',
    items: [
      {
        question: '年齢や性別の制限はありますか？',
        answer:
          'ございません。お子様からご年配の方まで、性別問わずどなたでもご利用いただけます。',
      },
      {
        question: 'どのような服装で行けば良いですか？',
        answer:
          '動きやすい服装でお越しいただくことをおすすめします。お着替えのご用意も可能ですので、お仕事帰りなどでもお気軽にお越しください。',
      },
      {
        question: '駐車場はありますか？',
        answer:
          'はい、駐車場を3台分完備しております。',
      },
      {
        question: 'アクセスを教えてください',
        answer:
          '遠鉄バス「泉町」停から徒歩2分です。〒430-0923 静岡県浜松市中央区幸1-15-27 1F',
      },
    ],
  },
  {
    category: '料金について',
    items: [
      {
        question: '料金体系を教えてください',
        answer:
          '店舗リハビリは60分 8,800円〜、訪問リハビリは40分 6,600円〜となっております。詳しい料金については、初回カウンセリング時にご案内いたします。',
      },
    ],
  },
]

function AccordionItem({
  question,
  answer,
  isOpen,
  onClick,
}: {
  question: string
  answer: string
  isOpen: boolean
  onClick: () => void
}) {
  return (
    <div className="border-b border-white/10">
      <button
        onClick={onClick}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span className="text-white/90 pr-4 group-hover:text-accent-gold transition-colors">
          {question}
        </span>
        <span
          className={`shrink-0 w-6 h-6 flex items-center justify-center text-accent-gold transition-transform duration-300 ${
            isOpen ? 'rotate-45' : ''
          }`}
        >
          +
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-white/70 leading-loose">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQPage() {
  const [openItems, setOpenItems] = useState<{ [key: string]: boolean }>({})

  const toggleItem = (categoryIndex: number, itemIndex: number) => {
    const key = `${categoryIndex}-${itemIndex}`
    setOpenItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  return (
    <div className="pt-20 min-h-screen">
      {/* Hero */}
      <section className="py-20 md:py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-accent-gold text-sm tracking-[0.3em]">FAQ</span>
          <h1 className="mt-4 text-3xl md:text-4xl font-light text-white tracking-wider">
            よくあるご質問
          </h1>
          <p className="mt-6 text-white/70 leading-relaxed">
            お客様からよくいただくご質問を
            <br className="md:hidden" />
            まとめました
          </p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="pb-32">
        <div className="max-w-3xl mx-auto px-6">
          {faqData.map((category, categoryIndex) => (
            <ScrollAnimation
              key={category.category}
              delay={categoryIndex * 0.1}
              className="mb-16 last:mb-0"
            >
              <h2 className="text-xl font-medium text-white mb-6 pb-3 border-b-2 border-accent-gold">
                {category.category}
              </h2>
              <div>
                {category.items.map((item, itemIndex) => (
                  <AccordionItem
                    key={itemIndex}
                    question={item.question}
                    answer={item.answer}
                    isOpen={openItems[`${categoryIndex}-${itemIndex}`] || false}
                    onClick={() => toggleItem(categoryIndex, itemIndex)}
                  />
                ))}
              </div>
            </ScrollAnimation>
          ))}

          {/* Contact CTA */}
          <ScrollAnimation delay={0.5} className="mt-20 text-center">
            <div className="bg-white/5 backdrop-blur-sm rounded-lg p-8 md:p-12">
              <h3 className="text-xl font-medium text-white mb-4">
                その他のご質問
              </h3>
              <p className="text-white/70 mb-8 leading-relaxed">
                上記以外にご不明な点がございましたら、
                <br className="md:hidden" />
                お気軽にお問い合わせください。
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="mailto:info@karada-atelier.jp"
                  className="px-8 py-3 border border-white/30 text-white tracking-wider hover:bg-white/10 transition-colors rounded-sm"
                >
                  メールでお問い合わせ
                </a>
                <a
                  href="/#salon"
                  className="px-8 py-3 bg-accent-gold text-white tracking-wider hover:bg-accent-bronze transition-colors rounded-sm"
                >
                  ご予約はこちら
                </a>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </section>
    </div>
  )
}
