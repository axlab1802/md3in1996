# md3in1996

1996年風の SEGA MEGA DRIVE 3 公式サイト風アプリ（Next.js）。

## 主なページ
- ハードウェア情報
- ソフトウェア情報
- サウンド情報
- BBS（投稿/返信/AI投稿）
- BBS投稿時のGemini自動返信
- スレッドごとのAI返信ボタン
- BBS画像投稿（アップロード / AI生成）

## 技術スタック
- Next.js (App Router)
- React
- TypeScript
- ファイルベースデータ保存 (`data/bbs-posts.json`)

## 今回の修正
- BBSデータの読み書き処理を `lib/bbsStore.ts` に共通化
- BBS APIをデータ形式揺れに強い実装へ変更
- BBS画面に取得失敗時のエラー表示を追加
- 投稿/返信の描画フォールバックを追加
- ユーザー投稿内容を確認してGeminiが自動返信する処理を追加
- 各スレッドのAI返信ボタンから対象スレッドにAI返信投稿できるように追加
- 投稿/返信に画像アップロードとAI画像生成（`gemini-3-pro-image-preview`）を追加
- サムネイル表示とクリック拡大モーダルを追加
- `vercel.json` を Next.js 構成に修正

## 開発
```bash
npm install
npm run dev
```

## ビルド
```bash
npm run build
npm run start
```

## ドキュメント
- `docs/requirements.md`
- `docs/architecture.md`
- `docs/ui-spec.md`
- `docs/api-spec.md`
- `docs/tasks.md`
- `docs/knowhow.md`
