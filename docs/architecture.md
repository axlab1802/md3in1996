# アーキテクチャ設計

## 構成
- フロント: `components/BBSSection.tsx`
- API: `app/api/posts/route.ts`, `app/api/create-reply/route.ts`, `app/api/ai-post/route.ts`, `app/api/generate-image/route.ts`
- ストレージ層: `lib/bbsStore.ts`
- AI生成層: `lib/geminiAIClient.ts`
- データ: `data/bbs-posts.json`

## 設計方針
- BBSデータI/Oと正規化処理を `lib/bbsStore.ts` に集約。
- APIルートは `readPosts()` / `writePosts()` を利用し、ルートごとのパース重複を排除。
- ユーザー投稿時の自動返信生成は `lib/geminiAIClient.ts` に集約し、Gemini失敗時はテンプレート返信にフォールバック。
- 画像は `data:image/...` 形式で保存し、`post.image` / `reply.image` として管理。
- AI画像生成は `app/api/generate-image` でスレッド文脈を組み立て、Gemini画像モデルへ委譲。
- フロント側はレスポンス正規化とエラー表示を実装し、表示不能を防止。

## データフロー
1. `BBSSection` が `/api/posts` を取得。
2. `app/api/posts` が `lib/bbsStore` 経由でデータを正規化して返却。
3. `app/api/posts` は新規投稿保存時に `lib/geminiAIClient` でAI返信を生成し、同一投稿の `replies` に追加保存。
4. 投稿/返信/AI投稿時も `lib/bbsStore` で同一形式で保存。
5. スレッドのAI返信ボタン押下時、`BBSSection` が `/api/ai-post` に `replyToPostId` を渡してAI返信を生成。
6. 画像生成時、`BBSSection` が `/api/generate-image` を呼び出し、返却画像を投稿/返信ペイロードに含めて保存。
7. フロントはサムネイル表示し、クリックでモーダル拡大表示。
