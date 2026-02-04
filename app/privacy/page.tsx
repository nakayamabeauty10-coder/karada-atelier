'use client'

import ScrollAnimation from '@/components/ScrollAnimation'

export default function PrivacyPage() {
  return (
    <div className="pt-20 min-h-screen">
      <section className="py-20 md:py-32">
        <div className="max-w-3xl mx-auto px-6">
          <ScrollAnimation className="text-center mb-16">
            <span className="text-accent-gold text-sm tracking-[0.3em]">PRIVACY POLICY</span>
            <h1 className="mt-4 text-3xl md:text-4xl font-light text-white tracking-wider">
              プライバシーポリシー
            </h1>
          </ScrollAnimation>

          <ScrollAnimation delay={0.2}>
            <div className="prose prose-invert max-w-none">
              <div className="space-y-10 text-white/80 leading-loose">

                <section>
                  <p>
                    からだのアトリエ（以下「当施設」といいます）は、ご利用者様の個人情報の保護を重要な責務と認識し、以下のプライバシーポリシーに基づき、個人情報を適切に取り扱います。
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-medium text-white mb-4">1. 収集する個人情報</h2>
                  <p>当施設は、以下の個人情報を収集することがあります。</p>
                  <ul className="list-disc list-inside mt-3 space-y-2">
                    <li>氏名、住所、電話番号、メールアドレス</li>
                    <li>生年月日、性別</li>
                    <li>健康状態、既往歴、服薬情報</li>
                    <li>ご予約・ご利用履歴</li>
                    <li>その他、サービス提供に必要な情報</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-medium text-white mb-4">2. 個人情報の利用目的</h2>
                  <p>収集した個人情報は、以下の目的で利用します。</p>
                  <ul className="list-disc list-inside mt-3 space-y-2">
                    <li>リハビリテーションサービスの提供</li>
                    <li>ご予約の確認・変更のご連絡</li>
                    <li>サービス向上のための分析</li>
                    <li>ご請求・お支払いに関する事務</li>
                    <li>当施設からのお知らせ・ご案内</li>
                    <li>法令に基づく対応</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-medium text-white mb-4">3. 個人情報の第三者提供</h2>
                  <p>
                    当施設は、以下の場合を除き、ご利用者様の同意なく個人情報を第三者に提供することはありません。
                  </p>
                  <ul className="list-disc list-inside mt-3 space-y-2">
                    <li>法令に基づく場合</li>
                    <li>人の生命、身体または財産の保護のために必要な場合</li>
                    <li>公衆衛生の向上または児童の健全な育成の推進のために必要な場合</li>
                    <li>国の機関等への協力が必要な場合</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-medium text-white mb-4">4. 個人情報の安全管理</h2>
                  <p>
                    当施設は、個人情報の漏洩、滅失、毀損を防止するため、適切な安全管理措置を講じます。また、個人情報を取り扱うスタッフに対して、適切な監督を行います。
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-medium text-white mb-4">5. 個人情報の開示・訂正・削除</h2>
                  <p>
                    ご利用者様は、当施設が保有するご自身の個人情報について、開示・訂正・削除を請求することができます。ご希望の場合は、下記のお問い合わせ先までご連絡ください。
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-medium text-white mb-4">6. Cookieの使用について</h2>
                  <p>
                    当施設のウェブサイトでは、利便性向上のためCookieを使用することがあります。Cookieの使用を希望されない場合は、ブラウザの設定で無効にすることができます。
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-medium text-white mb-4">7. プライバシーポリシーの変更</h2>
                  <p>
                    当施設は、必要に応じて本ポリシーを変更することがあります。変更後のポリシーは、当施設ウェブサイトに掲載した時点で効力を生じます。
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-medium text-white mb-4">8. お問い合わせ</h2>
                  <p>個人情報の取り扱いに関するお問い合わせは、下記までご連絡ください。</p>
                  <div className="mt-4 p-6 bg-white/5 rounded-lg">
                    <p className="text-white font-medium">からだのアトリエ</p>
                    <p className="mt-2">
                      〒430-0923 静岡県浜松市中央区幸1-15-27 1F<br />
                      メール：info@karada-atelier.jp
                    </p>
                  </div>
                </section>

                <section className="pt-6 border-t border-white/10">
                  <p className="text-white/60 text-sm">
                    制定日：2026年1月1日<br />
                    からだのアトリエ
                  </p>
                </section>

              </div>
            </div>
          </ScrollAnimation>
        </div>
      </section>
    </div>
  )
}
