import { NextRequest, NextResponse } from 'next/server';
import { readPosts } from '@/lib/bbsStore';
import { generateThreadImage } from '@/lib/geminiAIClient';

const MAX_PROMPT_LENGTH = 300;

const buildThreadContext = async (postId?: string, content?: string): Promise<string> => {
  if (postId) {
    const posts = await readPosts();
    const post = posts.find((p) => p.id === postId);
    if (!post) {
      throw new Error('Post not found');
    }
    const recentReplies = (post.replies || []).slice(-5);
    const lines = [
      `元投稿 (${post.name}): ${post.content}`,
      ...recentReplies.map((reply, index) => `返信${index + 1} (${reply.name}): ${reply.content}`),
    ];
    return lines.join('\n').slice(0, 3000);
  }

  if (content && content.trim()) {
    return `投稿下書き: ${content.trim().slice(0, 2000)}`;
  }

  return 'MEGA DRIVE 3 のゲーム開発中または発売後の画面を想像した画像';
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const postId = typeof body?.postId === 'string' ? body.postId : undefined;
    const content = typeof body?.content === 'string' ? body.content : undefined;
    const prompt = typeof body?.prompt === 'string'
      ? body.prompt.slice(0, MAX_PROMPT_LENGTH)
      : '';

    const threadContext = await buildThreadContext(postId, content);
    const generated = await generateThreadImage(threadContext, prompt);

    return NextResponse.json({
      image: {
        dataUrl: generated.dataUrl,
        source: 'ai',
        prompt: prompt || undefined,
      },
    });
  } catch (error) {
    console.error('Error generating image:', error);
    return NextResponse.json(
      { error: 'Failed to generate image' },
      { status: 500 }
    );
  }
}
