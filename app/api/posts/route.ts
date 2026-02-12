import { NextRequest, NextResponse } from 'next/server';
import { readPosts, writePosts, type StoredPost } from '@/lib/bbsStore';
import { generateAiReplyForUserPost } from '@/lib/geminiAIClient';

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

// GET - 投稿一覧取得
export async function GET() {
  try {
    const posts = await readPosts();

    const getLastActivity = (post: { timestamp: string; replies?: { timestamp: string }[] }) => {
      const postTime = new Date(post.timestamp).getTime();
      const replyTimes = (post.replies || []).map((r) => new Date(r.timestamp).getTime());
      return Math.max(postTime, ...replyTimes, 0);
    };

    const sortedPosts = posts.sort((a: any, b: any) =>
      getLastActivity(b) - getLastActivity(a)
    );

    return NextResponse.json({ posts: sortedPosts });
  } catch (error) {
    console.error('Error reading posts:', error);
    return NextResponse.json({ posts: [] }, { status: 200 });
  }
}

// POST - 新規投稿作成
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, content } = body;
    const image = parseImage(body);

    if (!name || (!content && !image)) {
      return NextResponse.json(
        { error: 'Name and (content or image) are required' },
        { status: 400 }
      );
    }

    const posts = await readPosts();

    const newPost: StoredPost = {
      id: Date.now().toString() + Math.random().toString(36).slice(2, 9),
      name: String(name).slice(0, 50),
      content: (content ? String(content) : '').slice(0, 1000),
      timestamp: new Date().toISOString(),
      isAi: false,
      image,
      replies: [],
    };

    const aiReply = await generateAiReplyForUserPost(newPost.content);
    newPost.replies.push({
      id: Date.now().toString() + Math.random().toString(36).slice(2, 9),
      name: aiReply.name,
      content: aiReply.content.slice(0, 500),
      timestamp: new Date().toISOString(),
      isAi: true,
      aiCharacter: aiReply.character,
    });

    posts.push(newPost);

    await writePosts(posts);

    return NextResponse.json({ post: newPost }, { status: 201 });
  } catch (error) {
    console.error('Error creating post:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
