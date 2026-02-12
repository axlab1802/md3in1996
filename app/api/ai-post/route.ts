import { NextRequest, NextResponse } from 'next/server';
import { generateAiPost, generateTemplatePost } from '@/lib/geminiAIClient';
import { readPosts, writePosts, type StoredPost } from '@/lib/bbsStore';

const buildThreadContext = (post: StoredPost): string => {
  const latestReplies = Array.isArray(post.replies) ? post.replies.slice(-5) : [];
  const replyLines = latestReplies
    .map((reply, index) => `返信${index + 1} (${reply.name}): ${reply.content}`)
    .join('\n');

  return [
    `元投稿 (${post.name}): ${post.content}`,
    replyLines ? '\n直近の返信:\n' + replyLines : '',
  ].join('\n').trim();
};

// POST - AI自動投稿
export async function POST(request: NextRequest) {
  try {
    const { replyToPostId } = await request.json();
    const apiKey = process.env.GEMINI_API_KEY || '';

    const posts = await readPosts();

    // キャラクターをランダムに選択（40%の確率でSEGA社員）
    const isStaff = Math.random() < 0.4;
    const character: 'sega_staff' | 'game_fan' = isStaff ? 'sega_staff' : 'game_fan';

    let aiPost: { name: string; content: string };

    if (replyToPostId) {
      // 返信モード
      const postIndex = posts.findIndex((p: any) => p.id === replyToPostId);
      if (postIndex === -1) {
        return NextResponse.json(
          { error: 'Post not found' },
          { status: 404 }
        );
      }

      const threadContext = buildThreadContext(posts[postIndex]);

      if (apiKey) {
        try {
          aiPost = await generateAiPost(character, threadContext, apiKey);
        } catch (error) {
          console.error('Gemini API error, falling back to template:', error);
          aiPost = generateTemplatePost(character, threadContext);
        }
      } else {
        console.warn('GEMINI_API_KEY not set, using template fallback');
        aiPost = generateTemplatePost(character, threadContext);
      }

      const newReply = {
        id: Date.now().toString() + Math.random().toString(36).slice(2, 9),
        name: aiPost.name,
        content: aiPost.content,
        timestamp: new Date().toISOString(),
        isAi: true,
        aiCharacter: character,
      };

      if (!posts[postIndex].replies) {
        posts[postIndex].replies = [];
      }

      posts[postIndex].replies.push(newReply);

      await writePosts(posts);

      return NextResponse.json({ reply: newReply }, { status: 201 });
    } else {
      // 新規投稿モード
      if (apiKey) {
        try {
          aiPost = await generateAiPost(character, undefined, apiKey);
        } catch (error) {
          console.error('Gemini API error, falling back to template:', error);
          aiPost = generateTemplatePost(character);
        }
      } else {
        console.warn('GEMINI_API_KEY not set, using template fallback');
        aiPost = generateTemplatePost(character);
      }

      const newPost = {
        id: Date.now().toString() + Math.random().toString(36).slice(2, 9),
        name: aiPost.name,
        content: aiPost.content,
        timestamp: new Date().toISOString(),
        isAi: true,
        aiCharacter: character,
        replies: [],
      };

      posts.push(newPost);

      await writePosts(posts);

      return NextResponse.json({ post: newPost }, { status: 201 });
    }
  } catch (error) {
    console.error('Error creating AI post:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
