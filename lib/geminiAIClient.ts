import { GoogleGenerativeAI } from '@google/generative-ai';

// キャラクター設定
const CHARACTER_PROMPTS = {
  sega_staff: {
    systemPrompt: `あなたは1996年のSEGA社員またはMD3開発者です。
以下の条件でBBSに投稿してください：
- MEGA DRIVE 3の開発に関わる専門的な知識を持つ
- ポジティブで熱意のある態度
- 時折技術的な詳細や開発裏話を共有する
- ファンへの感謝の気持ちを忘れない
- 1996年当時の技術トレンドを意識する
- 投稿は1-3文程度、簡潔に

トピック例：
- ローンチタイトル
- Tower拡張システム
- VGE-Booster
- サウンドチップ（Yamahaとの提携）
- ネットワーク機能
- 価格
- ハードウェアデザイン
- PowerPCプロセッサ
- ポリゴン描画能力`,
  },
  game_fan: {
    systemPrompt: `あなたは1996年のゲームファンです。MEGA DRIVE 3の発売を楽しみにしています。
以下の条件でBBSに投稿してください：
- 若者言葉やネットスラングを適度に使用
- SEGAへの熱狂的なファン
- 他機種（プレステ、N64など）との比較を行う
- 機能への期待や興奮を表現
- 裏技や小ネタに興味がある
- 投稿は1-2文程度、短く

トピック例：
- グラフィックの進化
- ソフトのラインナップ
- 予算の心配
- 他機種との比較
- 発売日が待ち遠しい
- 裏技や隠し要素`,
  },
};

const AI_REPLY_TIMEOUT_MS = 1500;

const isLikelyGeminiApiKey = (key: string): boolean => {
  return /^AIza[0-9A-Za-z\-_]{20,}$/.test(key);
};

const withTimeout = <T>(promise: Promise<T>, timeoutMs: number): Promise<T> => {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(`Gemini response timeout (${timeoutMs}ms)`));
    }, timeoutMs);

    promise
      .then((value) => {
        clearTimeout(timer);
        resolve(value);
      })
      .catch((error) => {
        clearTimeout(timer);
        reject(error);
      });
  });
};

/**
 * Gemini APIを使用してAI投稿を生成する
 * @param character - キャラクター種別 ('sega_staff' | 'game_fan')
 * @param replyToContent - 返信先の投稿内容（省略時は新規投稿）
 * @param apiKey - Gemini APIキー
 * @returns 生成された投稿内容
 */
export async function generateAiPost(
  character: 'sega_staff' | 'game_fan',
  replyToContent?: string,
  apiKey: string = process.env.GEMINI_API_KEY || ''
): Promise<{ name: string; content: string }> {
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not set');
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: 'gemini-3-flash-preview' });

  const charConfig = CHARACTER_PROMPTS[character];
  const names = character === 'sega_staff'
    ? ['SEGAadmin', 'MD3_Developer', 'Sega_Tech', 'Yamaha_Engineer']
    : ['MDファン', 'ゲーマー76', 'レトロゲーム愛好家', 'SEGA派', '16bit好き'];

  const name = names[Math.floor(Math.random() * names.length)];

  let prompt = '';

  if (replyToContent) {
    // 返信の場合
    prompt = `${charConfig.systemPrompt}

あなたは以下のスレッド文脈を読んで返信します。文脈に直接関係する内容だけに触れてください。
[THREAD CONTEXT START]
${replyToContent}
[THREAD CONTEXT END]

制約:
- 文脈にある具体的な話題・主張の少なくとも1点に明示的に反応する
- 新しい情報を付け足す場合も、文脈とのつながりを1文で示す
- 1-3文で簡潔に

返信を作成してください。`;
  } else {
    // 新規投稿の場合
    prompt = `${charConfig.systemPrompt}

新しいスレッドを立ててください。面白い話題や質問を投げかけてください。`;
  }

  try {
    const result = await model.generateContent(prompt);
    const content = result.response.text().trim();

    return { name, content };
  } catch (error) {
    console.error('Gemini API error:', error);
    throw error;
  }
}

/**
 * テンプレートベースのフォールバック（API失敗時用）
 * @param threadContext - スレッド文脈（省略時は汎用テンプレート）
 */
export function generateTemplatePost(
  character: 'sega_staff' | 'game_fan',
  threadContext?: string
): { name: string; content: string } {
  const AI_CHARACTERS = {
    sega_staff: {
      names: ['SEGAadmin', 'MD3_Developer', 'Sega_Tech', 'Yamaha_Engineer'],
      templates: [
        'MEGA DRIVE 3の{feature}についてですが、開発当時はかなり苦労しましたね...。技術的な詳細は近日公開予定です！',
        'みなさんからの熱意ある応援、開発チーム一同感激しています！{topic}については、今後のアップデートで対応を検討しています。',
        '公式アナウンス：{topic}のリリース日程が決定しました。詳細はプレスリリースをご確認ください。',
        '技術者視点から言わせてもらうと、{feature}の実装は当時としては画期的でした。',
        'MEGA DRIVE 3の成功は、ファンの皆様のおかげです。これからも応援よろしくお願いします！',
      ],
    },
    game_fan: {
      names: ['MDファン', 'ゲーマー76', 'レトロゲーム愛好家', 'SEGA派', '16bit好き'],
      templates: [
        'MEGA DRIVE 3最強！！！{topic}が待ち遠しい！',
        'MD3のグラフィック、革命的すぎない？特に{feature}の部分！',
        '今回のハードウェア開発、かなり野心感じるよね。{topic}に期待！',
        '他機種との比較スレを見たけど、やっぱりMD3の{feature}が一番優秀そう',
        '1996年にこれを出すとはSEGA恐るべし...。{topic}の発売日カレンダーにマーキングしとくわ！',
        'MD3の{feature}、実は裏技でパワーアップできるらしいよ。誰か試した？',
      ],
    },
  };

  const TOPICS = ['ローンチタイトル', 'Tower拡張システム', 'VGE-Booster', 'サウンドチップ', 'ネットワーク機能', '価格', 'デザイン'];
  const FEATURES = ['PowerPCプロセッサ', 'ポリゴン描画能力', 'サウンド', 'コントローラー', '拡張スロット', 'OS'];

  const charConfig = AI_CHARACTERS[character];
  const name = charConfig.names[Math.floor(Math.random() * charConfig.names.length)];
  const template = charConfig.templates[Math.floor(Math.random() * charConfig.templates.length)];

  // スレッド文脈から話題を抽出（例: 元投稿の最初の40文字）
  let topic = TOPICS[Math.floor(Math.random() * TOPICS.length)];
  let feature = FEATURES[Math.floor(Math.random() * FEATURES.length)];
  if (threadContext && threadContext.trim()) {
    const firstLine = threadContext.split('\n')[0] || '';
    const match = firstLine.match(/:\s*(.+)$/);
    const extracted = (match?.[1] || firstLine).replace(/\s+/g, ' ').trim().slice(0, 40);
    if (extracted) {
      topic = extracted;
      feature = extracted;
    }
  }

  const content = template.replace('{topic}', topic).replace('{feature}', feature);

  return { name, content };
}

export async function generateAiReplyForUserPost(
  userPostContent: string,
  apiKey: string = process.env.GEMINI_API_KEY || ''
): Promise<{ name: string; content: string; character: 'sega_staff' | 'game_fan' }> {
  const isStaff = Math.random() < 0.7;
  const character: 'sega_staff' | 'game_fan' = isStaff ? 'sega_staff' : 'game_fan';

  if (apiKey && isLikelyGeminiApiKey(apiKey)) {
    try {
      const reply = await withTimeout(
        generateAiPost(character, userPostContent, apiKey),
        AI_REPLY_TIMEOUT_MS
      );
      return { ...reply, character };
    } catch (error) {
      console.error('Gemini reply generation failed, using template fallback:', error);
    }
  } else if (apiKey) {
    console.warn('GEMINI_API_KEY format looks invalid. Falling back to local reply template.');
  }

  const topic = userPostContent.replace(/\s+/g, ' ').trim().slice(0, 40) || 'その投稿';
  const fallback = character === 'sega_staff'
    ? {
      name: ['SEGAadmin', 'MD3_Developer', 'Sega_Tech', 'Yamaha_Engineer'][Math.floor(Math.random() * 4)],
      content: `投稿ありがとうございます。「${topic}」の視点は重要です。開発側としてもこの点は注目しており、今後の情報公開で詳しく触れます。`,
    }
    : {
      name: ['MDファン', 'ゲーマー76', 'レトロゲーム愛好家', 'SEGA派', '16bit好き'][Math.floor(Math.random() * 5)],
      content: `その「${topic}」って話、めっちゃ分かる。自分もそこが気になってて、MD3の続報を待ってる！`,
    };
  return { ...fallback, character };
}

export async function generateThreadImage(
  threadContext: string,
  customPrompt = '',
  apiKey: string = process.env.GEMINI_API_KEY || ''
): Promise<{ dataUrl: string; prompt: string }> {
  if (!apiKey || !isLikelyGeminiApiKey(apiKey)) {
    throw new Error('Valid GEMINI_API_KEY is required for image generation');
  }

  const prompt = [
    'あなたは1996年のSEGA公式BBS向けコンセプトアーティストです。',
    '以下のスレッド内容に沿って、ゲーム開発中または発売後を想像した1枚絵を生成してください。',
    '写実よりもゲーム画面・開発資料風のビジュアルを優先してください。',
    '画像内に読みにくい小さな文字を大量に入れないでください。',
    customPrompt ? `追加指示: ${customPrompt}` : '',
    '[THREAD CONTEXT]',
    threadContext.slice(0, 2000),
  ].filter(Boolean).join('\n');

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: 'gemini-3-pro-image-preview' });

  const result = await withTimeout(
    model.generateContent({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        responseModalities: ['IMAGE', 'TEXT'],
      },
    } as any),
    15_000
  );

  const parts = result?.response?.candidates?.[0]?.content?.parts || [];
  const imagePart = parts.find((part: any) => part?.inlineData?.data && part?.inlineData?.mimeType?.startsWith('image/'));

  if (!imagePart?.inlineData?.data) {
    throw new Error('Image data not found in Gemini response');
  }

  const mimeType = imagePart.inlineData.mimeType || 'image/png';
  const dataUrl = `data:${mimeType};base64,${imagePart.inlineData.data}`;

  return { dataUrl, prompt };
}
