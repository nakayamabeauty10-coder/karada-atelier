'use client'

import ScrollAnimation from '@/components/ScrollAnimation'

export default function TermsPage() {
  return (
    <div className="pt-20 min-h-screen">
      <section className="py-20 md:py-32">
        <div className="max-w-3xl mx-auto px-6">
          <ScrollAnimation className="text-center mb-16">
            <span className="text-accent-gold text-sm tracking-[0.3em]">TERMS</span>
            <h1 className="mt-4 text-3xl md:text-4xl font-light text-white tracking-wider">
              利用規約
            </h1>
          </ScrollAnimation>

          <ScrollAnimation delay={0.2}>
            <div className="prose prose-invert max-w-none">
              <div className="space-y-10 text-white/80 leading-loose">

                <section>
                  <h2 className="text-xl font-medium text-white mb-4">第1条（適用）</h2>
                  <p>
                    本規約は、からだのアトリエ（以下「当施設」といいます）が提供するサービスの利用条件を定めるものです。ご利用者様には、本規約に従って当施設のサービスをご利用いただきます。
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-medium text-white mb-4">第2条（サービス内容）</h2>
                  <p>当施設は、以下のサービスを提供します。</p>
                  <ul className="list-disc list-inside mt-3 space-y-2">
                    <li>店舗での自費リハビリテーション</li>
                    <li>訪問リハビリテーション</li>
                    <li>外出・買い物サポート</li>
                    <li>病院付き添いサービス</li>
                    <li>その他、当施設が提供するサービス</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-medium text-white mb-4">第3条（予約・キャンセル）</h2>
                  <ol className="list-decimal list-inside space-y-3">
                    <li>当施設は完全予約制となっております。</li>
                    <li>ご予約のキャンセル・変更は、前日までにご連絡ください。</li>
                    <li>当日キャンセルの場合、キャンセル料が発生する場合があります。</li>
                    <li>無断キャンセルが続く場合、今後のご予約をお断りする場合があります。</li>
                  </ol>
                </section>

                <section>
                  <h2 className="text-xl font-medium text-white mb-4">第4条（料金・支払い）</h2>
                  <ol className="list-decimal list-inside space-y-3">
                    <li>サービス料金は、当施設が別途定める料金表に従います。</li>
                    <li>お支払いは、サービス提供後に現金またはその他当施設が認める方法でお願いいたします。</li>
                    <li>当施設のサービスは自費（保険適用外）となります。</li>
                  </ol>
                </section>

                <section>
                  <h2 className="text-xl font-medium text-white mb-4">第5条（禁止事項）</h2>
                  <p>ご利用者様は、以下の行為をしてはなりません。</p>
                  <ul className="list-disc list-inside mt-3 space-y-2">
                    <li>他のご利用者様または当施設スタッフへの迷惑行為</li>
                    <li>施設内での喫煙、飲酒</li>
                    <li>施設の設備・備品の損壊</li>
                    <li>その他、当施設が不適切と判断する行為</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-xl font-medium text-white mb-4">第6条（免責事項）</h2>
                  <ol className="list-decimal list-inside space-y-3">
                    <li>当施設は、サービス提供において細心の注意を払いますが、効果を保証するものではありません。</li>
                    <li>ご利用者様の既往症や体調により、施術をお断りする場合があります。</li>
                    <li>施術後の体調変化については、事前にご説明した範囲内において当施設は責任を負いません。</li>
                  </ol>
                </section>

                <section>
                  <h2 className="text-xl font-medium text-white mb-4">第7条（個人情報）</h2>
                  <p>
                    当施設は、ご利用者様の個人情報を別途定めるプライバシーポリシーに従い、適切に取り扱います。
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-medium text-white mb-4">第8条（規約の変更）</h2>
                  <p>
                    当施設は、必要に応じて本規約を変更することがあります。変更後の規約は、当施設ウェブサイトに掲載した時点で効力を生じます。
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-medium text-white mb-4">第9条（準拠法・管轄）</h2>
                  <p>
                    本規約の解釈については日本法を準拠法とし、当施設に関連する紛争については、静岡地方裁判所浜松支部を第一審の専属的合意管轄裁判所とします。
                  </p>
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
