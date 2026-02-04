# からだのアトリエ HP デザインデータ

## 概要
浜松市中央区にある自費リハビリテーション施設「からだのアトリエ」のホームページ。
理学療法士（中山栞）による完全個室・マンツーマン対応のリハビリサービスを提供。

---

## 1. サイト基本情報

| 項目 | 内容 |
|------|------|
| サイト名 | からだのアトリエ |
| URL | https://karada-atelier.jp/ |
| ターゲット | リハビリを必要とする方、保険適用外で十分なケアを受けたい方 |
| 技術スタック | Next.js, TypeScript, Tailwind CSS, GSAP |
| ホスティング | 未定（開業準備中） |

---

## 2. カラーパレット

### メインカラー
```css
--color-primary: #2E7D6B;       /* 深いティールグリーン - 信頼感・安心感 */
--color-primary-dark: #236355;  /* ホバー時の濃いグリーン */
--color-primary-light: #E8F5E9; /* 背景用の薄いグリーン */
```

### アクセントカラー
```css
--color-accent: #FF8F00;        /* オレンジ - CTAボタン、強調 */
--color-accent-light: #FFB74D;  /* 薄いオレンジ */
```

### ニュートラルカラー
```css
--color-text: #333333;          /* メインテキスト */
--color-text-muted: #666666;    /* サブテキスト */
--color-bg: #FAFAFA;            /* 背景色 */
--color-white: #FFFFFF;         /* 白 */
--color-border: #E0E0E0;        /* ボーダー */
```

### SNSカラー
```css
LINE: #06C755;
Instagram: linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888);
```

---

## 3. タイポグラフィ

### フォントファミリー
```css
--font-japanese: 'Noto Sans JP', sans-serif;  /* 本文・見出し */
--font-english: 'Montserrat', sans-serif;     /* 英語ラベル・数字 */
```

### フォントウェイト
- 400: 本文
- 500: ナビゲーション、ボタン
- 600: 英語ラベル
- 700: 見出し

### フォントサイズ（レスポンシブ）
```css
/* ヒーロータイトル */
font-size: clamp(2rem, 5vw, 3.5rem);

/* セクションタイトル */
font-size: clamp(1.8rem, 4vw, 2.5rem);

/* 本文 */
font-size: 1rem (16px);

/* 小さいテキスト */
font-size: 0.85rem - 0.95rem;
```

---

## 4. ページ構成

### トップページ (index.html)
1. **ローディング画面** - ロゴがパルスアニメーション
2. **ヘッダー** - 固定、スクロールで背景白に変化
3. **ヒーローセクション** - フルスクリーン、キャッチコピー、CTAボタン
4. **特徴セクション (FEATURES)** - 3カラムカード
5. **サービスセクション (SERVICES)** - 2カラムカード
6. **アクセスセクション (ACCESS)** - Google Map + 店舗情報
7. **CTAセクション** - LINE誘導
8. **フッター** - 3カラム（ブランド、ナビ、連絡先）
9. **固定LINEボタン** - 右下常時表示

### その他のページ
- service.html - サービス詳細
- price.html - 料金表
- staff.html - スタッフ紹介
- access.html - アクセス詳細
- faq.html - よくある質問
- contact.html - お問い合わせフォーム

---

## 5. デザインシステム

### ボタンスタイル
```css
/* 共通 */
border-radius: 50px;  /* 角丸ピル型 */
padding: 1rem 2rem;
transition: all 0.3s;

/* プライマリ */
.btn-primary {
  background: #2E7D6B;
  color: white;
}

/* セカンダリ */
.btn-secondary {
  background: transparent;
  border: 2px solid #2E7D6B;
  color: #2E7D6B;
}

/* LINE */
.btn-line {
  background: #06C755;
  color: white;
}
```

### カード
```css
border-radius: 16px;
box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);  /* 通常 */
box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);  /* ホバー */
```

### セクション
```css
padding: 6rem 2rem;  /* デスクトップ */
padding: 4rem 1.5rem;  /* モバイル */
max-width: 1200px;  /* コンテンツ幅 */
```

---

## 6. アニメーション

### 使用ライブラリ
- GSAP (GreenSock Animation Platform)
- ScrollTrigger

### アニメーションパターン
```javascript
// フェードイン + 上スライド
{
  opacity: 0 → 1,
  transform: translateY(30px) → translateY(0),
  duration: 0.6-1s,
  ease: 'power3.out'
}

// スタガー（順次表示）
{
  stagger: 0.15-0.2s
}

// スクロールトリガー
{
  trigger: element,
  start: 'top 70%',
  toggleActions: 'play none none reverse'
}
```

### ホバーエフェクト
```css
transform: translateY(-2px) to translateY(-5px);
box-shadow増加;
transition: 0.3s - 0.4s;
```

---

## 7. レスポンシブブレイクポイント

```css
/* デスクトップ */
@media (min-width: 1025px) { ... }

/* タブレット */
@media (max-width: 1024px) { ... }

/* モバイル */
@media (max-width: 768px) { ... }

/* 小さいモバイル */
@media (max-width: 480px) { ... }
```

---

## 8. コンテンツ

### キャッチコピー
- メイン: 「あなたの"からだ"と向き合う場所」
- サブ: 「保険の制限なく、納得いくまで。浜松市中央区の理学療法士による自費リハビリテーション」

### 3つの特徴
1. 完全個室・マンツーマン
2. 時間・回数の制限なし
3. 訪問サービスも対応

### サービス
1. **店舗リハビリ** - 60分 8,800円〜
2. **訪問リハビリ** - 40分 6,600円〜

### 店舗情報
- 住所: 〒430-0923 静岡県浜松市中央区幸1-15-27 1F
- 営業時間: 9:00〜20:00（最終受付19:00）
- 定休日: 不定休（完全予約制）
- アクセス: 遠鉄バス「泉町」停 徒歩2分
- 駐車場: 3台完備

---

## 9. 現在の課題・改善点候補

### デザイン面
- ヒーローセクションに実際の写真がない（グラデーション背景のみ）
- サービスカードのアイコンが絵文字
- 全体的にシンプルで汎用的なデザイン
- スタッフ写真が未設定

### 機能面
- LINE URLが未設定（#LINE_URL）
- Instagram URLが未設定
- 電話番号が「開業準備中」
- お問い合わせフォームの送信機能

### 検討事項
- より温かみ/親しみやすさを出すデザイン
- 施術イメージの写真追加
- ビフォーアフター事例
- お客様の声セクション
- ブログ/コラムセクション

---

## 10. 技術詳細

### ファイル構成
```
karada-atelier/
├── index.html          # トップページ（静的HTML）
├── service.html
├── price.html
├── staff.html
├── access.html
├── faq.html
├── contact.html
├── app/                # Next.js App Router
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── faq/
│   ├── privacy/
│   ├── review/
│   └── terms/
├── components/         # Reactコンポーネント
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── HeroSection.tsx
│   ├── FeaturesSection.tsx
│   ├── MenuSection.tsx
│   ├── SalonSection.tsx
│   ├── StaffSection.tsx
│   ├── GallerySection.tsx
│   ├── ConceptSection.tsx
│   ├── PageBackground.tsx
│   └── ScrollAnimation.tsx
├── css/
│   └── style.css
├── images/
└── public/
```

### 依存関係 (package.json)
```json
{
  "dependencies": {
    "next": "latest",
    "react": "latest",
    "react-dom": "latest"
  },
  "devDependencies": {
    "typescript": "latest",
    "tailwindcss": "latest",
    "postcss": "latest"
  }
}
```

---

## 11. SEO設定

### メタタグ
```html
<title>からだのアトリエ | 浜松市の自費リハビリ | 理学療法士による完全個室ケア</title>
<meta name="description" content="浜松市中央区の自費リハビリテーション施設...">
```

### 構造化データ
- LocalBusiness スキーマ実装済み

### OGP
- og:title, og:description, og:image 設定済み

---

このデータをもとに、デザインのブラッシュアップ案を検討できます。
