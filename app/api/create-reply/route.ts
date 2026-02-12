import { NextRequest, NextResponse } from 'next/server';
import { readPosts, writePosts } from '@/lib/bbsStore';

const parseImage = (body: unknown) => {
  if (!body || typeof body !== 'object') {
    return undefined;
  }
  const payload = body as Record<string, unknown>;
  const dataUrl = typeof payload.imageDataUrl === 'string' ? payload.imageDataUrl : '';
  if (!dataUrl.startsWith('data:image/')) {
    return undefined;
  }
  const source = payload.imageSource === 'ai' ? 'ai' : 'upload';
  const prompt = typeof payload.imagePrompt === 'string'
    ? payload.imagePrompt.slice(0, 200)
    : undefined;
  return {
    dataUrl: dataUrl.slice(0, 2_000_000),
    source,
    prompt,
  } as const;
};

// POST - 返信作成
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { postId, name, content } = body;
    const image = parseImage(body);

    if (!postId || !name || (!content && !image)) {
      return NextResponse.json(
        { error: 'postId, name, and (content or image) are required' },
        { status: 400 }
      );
    }

    const posts = await readPosts();

    const postIndex = posts.findIndex((p: any) => p.id === postId);

    if (postIndex === -1) {
      return NextResponse.json(
        { error: 'Post not found' },
        { status: 404 }
      );
    }

    const newReply = {
      id: Date.now().toString() + Math.random().toString(36).slice(2, 9),
      name: String(name).slice(0, 50),
      content: (content ? String(content) : '').slice(0, 500),
      timestamp: new Date().toISOString(),
      isAi: false,
      image,
    };

    posts[postIndex].replies.push(newReply);

    await writePosts(posts);

    return NextResponse.json({ reply: newReply }, { status: 201 });
  } catch (error) {
    console.error('Error creating reply:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
