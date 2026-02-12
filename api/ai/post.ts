import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const DATA_FILE = path.join(process.cwd(), 'data', 'bbs-posts.json');

// キャラクター設定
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

const TOPICS = [
  'ローンチタイトル',
  'Tower拡張システム',
  'VGE-Booster',
  'サウンドチップ',
  'ネットワーク機能',
  '価格',
  'デザイン',
];

const FEATURES = [
  'PowerPCプロセッサ',
  'ポリゴン描画能力',
  'サウンド',
  'コントローラー',
  '拡張スロット',
  'OS',
];

function generateAiContent(character: 'sega_staff' | 'game_fan'): string {
  const charConfig = AI_CHARACTERS[character];
  const name = charConfig.names[Math.floor(Math.random() * charConfig.names.length)];
  const template = charConfig.templates[Math.floor(Math.random() * charConfig.templates.length)];
  const topic = TOPICS[Math.floor(Math.random() * TOPICS.length)];
  const feature = FEATURES[Math.floor(Math.random() * FEATURES.length)];

  return template
    .replace('{topic}', topic)
    .replace('{feature}', feature);
}

function getRandomAiCharacter(): { name: string; content: string; aiCharacter: 'sega_staff' | 'game_fan' } {
  const isStaff = Math.random() < 0.4; // 40%の確率でSEGA社員
  const character: 'sega_staff' | 'game_fan' = isStaff ? 'sega_staff' : 'game_fan';
  const charConfig = AI_CHARACTERS[character];
  const name = charConfig.names[Math.floor(Math.random() * charConfig.names.length)];
  const content = generateAiContent(character);

  return { name, content, aiCharacter: character };
}

// AIによる自動投稿
export async function POST(request: NextRequest) {
  try {
    // データファイルが存在しない場合は作成
    try {
      await fs.access(DATA_FILE);
    } catch {
      const dataDir = path.join(process.cwd(), 'data');
      await fs.mkdir(dataDir, { recursive: true });
      await fs.writeFile(DATA_FILE, JSON.stringify({ posts: [] }, null, 2));
    }

    const body = await request.json();
    const { replyToPostId } = body;

    const data = await fs.readFile(DATA_FILE, 'utf-8');
    const { posts } = JSON.parse(data);

    const aiPost = getRandomAiCharacter();

    if (replyToPostId) {
      // 返信モード
      const postIndex = posts.findIndex((p: any) => p.id === replyToPostId);
      if (postIndex === -1) {
        return NextResponse.json({ error: 'Post not found' }, { status: 404 });
      }

      const newReply = {
        id: Date.now().toString() + Math.random().toString(36).slice(2, 9),
        name: aiPost.name,
        content: aiPost.content,
        timestamp: new Date().toISOString(),
        isAi: true,
        aiCharacter: aiPost.aiCharacter,
      };

      if (!posts[postIndex].replies) {
        posts[postIndex].replies = [];
      }

      posts[postIndex].replies.push(newReply);

      await fs.writeFile(DATA_FILE, JSON.stringify({ posts }, null, 2));

      return NextResponse.json({ reply: newReply }, { status: 201 });
    } else {
      // 新規投稿モード
      const newPost = {
        id: Date.now().toString() + Math.random().toString(36).slice(2, 9),
        name: aiPost.name,
        content: aiPost.content,
        timestamp: new Date().toISOString(),
        isAi: true,
        aiCharacter: aiPost.aiCharacter,
        replies: [],
      };

      posts.push(newPost);

      await fs.writeFile(DATA_FILE, JSON.stringify({ posts }, null, 2));

      return NextResponse.json({ post: newPost }, { status: 201 });
    }
  } catch (error) {
    console.error('Error creating AI post:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
