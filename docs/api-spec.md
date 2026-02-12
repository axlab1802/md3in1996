# API仕様

## GET `/api/posts`
- 概要: 投稿一覧取得
- 成功: `200 { posts: StoredPost[] }`
- 動作:
  - ファイル初期化
  - `data/bbs-posts.json` 読み込み
  - `[{...}]` / `{ posts: [{...}] }` 両形式を受容
  - 正規化して時刻降順で返却

## POST `/api/posts`
- 概要: 新規投稿
- リクエスト: `{ name: string, content?: string, imageDataUrl?: string, imageSource?: "upload" | "ai", imagePrompt?: string }`
- 成功: `201 { post: StoredPost }`
- バリデーション: `name` 必須、`content` または `imageDataUrl` のいずれか必須
- 動作:
  - ユーザー投稿を作成
  - 投稿本文を元にGemini返信を1件生成（1.5秒以内に応答がなければテンプレート返信）
  - 生成返信を `post.replies[]` に追加して保存

## POST `/api/create-reply`
- 概要: 返信投稿
- リクエスト: `{ postId: string, name: string, content?: string, imageDataUrl?: string, imageSource?: "upload" | "ai", imagePrompt?: string }`
- 成功: `201 { reply: StoredReply }`
- 失敗: `404` (post not found)

## POST `/api/ai-post`
- 概要: AI投稿/AI返信作成
- リクエスト: `{ replyToPostId?: string }`
- 成功: `201 { post | reply }`
- 動作:
  - `replyToPostId` 未指定: AI新規投稿を作成
  - `replyToPostId` 指定: 対象投稿にAI返信を追加
  - 返信生成時は「元投稿 + 直近返信（最大5件）」を文脈としてGeminiプロンプトに渡す

## POST `/api/generate-image`
- 概要: スレッド文脈を元にAI画像を生成
- リクエスト: `{ postId?: string, content?: string, prompt?: string }`
- 成功: `200 { image: { dataUrl: string, source: "ai", prompt?: string } }`
- 動作:
  - `postId` 指定時: 対象スレッド（元投稿+直近返信）を文脈化
  - `postId` 未指定時: 投稿下書き `content` を文脈化
  - Gemini `gemini-3-pro-image-preview` で画像生成
