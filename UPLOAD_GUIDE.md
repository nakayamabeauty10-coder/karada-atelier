# アップロード手順ガイド

## 1. ドメイン取得

**おすすめ：** お名前.com、ムームードメイン、Xserver ドメイン

```
取得するドメイン: karada-atelier.jp
```

## 2. サーバー契約

**おすすめ（初心者向け）：**
- **Xserver** - 安定性高い、月額990円〜
- **ConoHa WING** - 速い、月額880円〜
- **ロリポップ** - 安い、月額220円〜

## 3. アップロードするファイル

```
karada-atelier/
├── index.html          ← トップページ
├── service.html        ← サービス
├── price.html          ← 料金
├── staff.html          ← スタッフ
├── access.html         ← アクセス
├── faq.html            ← よくある質問
├── contact.html        ← お問い合わせ
├── favicon.ico         ← ファビコン
├── robots.txt          ← 検索エンジン用
├── sitemap.xml         ← サイトマップ
├── css/
│   └── style.css       ← スタイルシート
├── images/
│   ├── ogp-default.png ← OGP画像
│   ├── apple-touch-icon.png
│   ├── favicon-16x16.png
│   └── favicon-32x32.png
└── blog/
    └── template.html   ← ブログテンプレート
```

## 4. アップロード方法

### FTPの場合（FileZilla等）
1. サーバーからFTP情報を取得
2. FileZillaでサーバーに接続
3. 上記ファイルをすべてアップロード

### ファイルマネージャーの場合
1. サーバーの管理画面にログイン
2. ファイルマネージャーを開く
3. public_html（またはwww）フォルダに全ファイルをアップロード

## 5. SSL設定（https化）

1. サーバー管理画面で「SSL設定」を開く
2. ドメインを選択して「無料SSL」を有効化
3. 反映まで数時間待つ

## 6. 動作確認

- https://karada-atelier.jp にアクセス
- 各ページが表示されるか確認
- モバイルでも確認

## 7. 公開後にやること

### すぐやる
- [ ] Google Search Console に登録
- [ ] sitemap.xml を送信
- [ ] Google Analytics を設定

### 1週間以内
- [ ] Googleビジネスプロフィール に登録
- [ ] サイトURLを登録

### 電話番号が決まったら
- [ ] 全ページの「開業準備中」を電話番号に変更
- [ ] 構造化データの telephone を更新
- [ ] Googleビジネスプロフィールにも電話番号を追加

---

## 電話番号更新時のコマンド（参考）

電話番号が決まったら、以下のように一括置換できます：

```bash
# 例: 053-123-4567 に変更する場合
cd /Users/nakayamaakira/karada-atelier

# 「開業準備中」を電話番号に変更
sed -i '' 's|<span>開業準備中</span>|<a href="tel:053-123-4567">053-123-4567</a>|g' *.html
sed -i '' 's|<dd>開業準備中</dd>|<dd><a href="tel:053-123-4567">053-123-4567</a></dd>|g' *.html
sed -i '' 's|<p>開業準備中</p>|<p><a href="tel:053-123-4567">053-123-4567</a></p>|g' *.html

# 構造化データ
sed -i '' 's|"telephone": "",|"telephone": "053-123-4567",|g' index.html
```

---

## 困ったときは

- サーバー会社のサポートに問い合わせ
- 各サーバー会社のマニュアルを参照
