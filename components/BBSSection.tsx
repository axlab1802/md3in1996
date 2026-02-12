'use client';

import React, { useState, useEffect } from 'react';
import { Send, RefreshCw, MessageSquare } from 'lucide-react';
import { BBSPost } from '../types';

interface BBSSectionProps {
  onNavigate?: (page: string) => void;
}

export const BBSSection: React.FC<BBSSectionProps> = () => {
  const [posts, setPosts] = useState<BBSPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [posting, setPosting] = useState(false);
  const [generatingImage, setGeneratingImage] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [newPost, setNewPost] = useState({ name: '', content: '' });
  const [newPostImage, setNewPostImage] = useState<string | null>(null);
  const [newPostImageSource, setNewPostImageSource] = useState<'upload' | 'ai'>('upload');
  const [newPostImagePrompt, setNewPostImagePrompt] = useState('');
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState('');
  const [replyImage, setReplyImage] = useState<string | null>(null);
  const [replyImageSource, setReplyImageSource] = useState<'upload' | 'ai'>('upload');
  const [replyImagePrompt, setReplyImagePrompt] = useState('');
  const [viewerImage, setViewerImage] = useState<string | null>(null);

  const normalizePosts = (payload: unknown): BBSPost[] => {
    if (Array.isArray(payload)) {
      return payload as BBSPost[];
    }
    if (payload && typeof payload === 'object') {
      const data = payload as { posts?: unknown };
      if (Array.isArray(data.posts)) {
        return data.posts as BBSPost[];
      }
    }
    return [];
  };

  const resizeImageFileToDataUrl = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxSide = 960;
          const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
          const width = Math.max(1, Math.round(img.width * scale));
          const height = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            reject(new Error('Failed to create canvas context'));
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.85));
        };
        img.onerror = () => reject(new Error('Invalid image file'));
        img.src = String(reader.result || '');
      };
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsDataURL(file);
    });
  };

  const handleUploadForPost = async (file?: File) => {
    if (!file) return;
    try {
      const dataUrl = await resizeImageFileToDataUrl(file);
      setNewPostImage(dataUrl);
      setNewPostImageSource('upload');
    } catch (uploadError) {
      console.error(uploadError);
      setError('画像の読み込みに失敗しました。');
    }
  };

  const handleUploadForReply = async (file?: File) => {
    if (!file) return;
    try {
      const dataUrl = await resizeImageFileToDataUrl(file);
      setReplyImage(dataUrl);
      setReplyImageSource('upload');
    } catch (uploadError) {
      console.error(uploadError);
      setError('画像の読み込みに失敗しました。');
    }
  };

  const generateImageForPost = async () => {
    try {
      setGeneratingImage(true);
      setError(null);
      const response = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: newPost.content,
          prompt: newPostImagePrompt,
        }),
      });
      if (!response.ok) {
        throw new Error(`Failed to generate image: ${response.status}`);
      }
      const data = await response.json();
      const dataUrl = data?.image?.dataUrl;
      if (typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/')) {
        throw new Error('Invalid generated image');
      }
      setNewPostImage(dataUrl);
      setNewPostImageSource('ai');
    } catch (generateError) {
      console.error(generateError);
      setError('AI画像生成に失敗しました。');
    } finally {
      setGeneratingImage(false);
    }
  };

  const generateImageForReply = async (postId: string) => {
    try {
      setGeneratingImage(true);
      setError(null);
      const response = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          postId,
          prompt: replyImagePrompt,
        }),
      });
      if (!response.ok) {
        throw new Error(`Failed to generate image: ${response.status}`);
      }
      const data = await response.json();
      const dataUrl = data?.image?.dataUrl;
      if (typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/')) {
        throw new Error('Invalid generated image');
      }
      setReplyImage(dataUrl);
      setReplyImageSource('ai');
    } catch (generateError) {
      console.error(generateError);
      setError('AI画像生成に失敗しました。');
    } finally {
      setGeneratingImage(false);
    }
  };

  // 投稿一覧を取得
  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('/api/posts', { cache: 'no-store' });
      if (!response.ok) {
        throw new Error(`Failed to fetch posts: ${response.status}`);
      }
      const data = await response.json();
      setPosts(normalizePosts(data));
    } catch (error) {
      console.error('Failed to fetch posts:', error);
      setPosts([]);
      setError('投稿の取得に失敗しました。時間をおいて再読み込みしてください。');
    } finally {
      setLoading(false);
    }
  };

  // 新規投稿
  const handleSubmitPost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.name.trim() || (!newPost.content.trim() && !newPostImage)) return;

    try {
      setPosting(true);
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newPost.name.trim(),
          content: newPost.content.trim(),
          imageDataUrl: newPostImage || undefined,
          imageSource: newPostImage ? newPostImageSource : undefined,
          imagePrompt: newPostImage && newPostImageSource === 'ai' ? newPostImagePrompt : undefined,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data?.post) {
          setPosts((prev) => [data.post, ...prev]);
        }
        setNewPost({ name: '', content: '' });
        setNewPostImage(null);
        setNewPostImageSource('upload');
        setNewPostImagePrompt('');
      } else {
        throw new Error(`Failed to post: ${response.status}`);
      }
    } catch (error) {
      console.error('Failed to post:', error);
      setError('投稿に失敗しました。入力内容を確認して再試行してください。');
    } finally {
      setPosting(false);
    }
  };

  // 返信投稿
  const handleSubmitReply = async (postId: string) => {
    if (!replyContent.trim() && !replyImage) return;

    try {
      setPosting(true);
      const response = await fetch('/api/create-reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          postId: postId,
          name: newPost.name.trim() || '名無し',
          content: replyContent.trim(),
          imageDataUrl: replyImage || undefined,
          imageSource: replyImage ? replyImageSource : undefined,
          imagePrompt: replyImage && replyImageSource === 'ai' ? replyImagePrompt : undefined,
        }),
      });

      if (response.ok) {
        setReplyContent('');
        setReplyImage(null);
        setReplyImageSource('upload');
        setReplyImagePrompt('');
        setReplyTo(null);
        await fetchPosts();
      } else {
        throw new Error(`Failed to reply: ${response.status}`);
      }
    } catch (error) {
      console.error('Failed to reply:', error);
      setError('返信に失敗しました。時間をおいて再試行してください。');
    } finally {
      setPosting(false);
    }
  };

  // AIによる自動投稿トリガー
  const triggerAiPost = async () => {
    try {
      await fetch('/api/ai-post', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}), // 空のbodyを送る
      });
      await fetchPosts();
    } catch (error) {
      console.error('Failed to trigger AI post:', error);
      setError('AI投稿の生成に失敗しました。');
    }
  };

  const triggerAiReply = async (postId: string) => {
    try {
      setPosting(true);
      setError(null);
      const response = await fetch('/api/ai-post', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ replyToPostId: postId }),
      });

      if (!response.ok) {
        throw new Error(`Failed to generate AI reply: ${response.status}`);
      }

      await fetchPosts();
    } catch (error) {
      console.error('Failed to trigger AI reply:', error);
      setError('AI返信の生成に失敗しました。');
    } finally {
      setPosting(false);
    }
  };

  // ページアクセス時にAI投稿をトリガー（一定確率で）
  useEffect(() => {
    fetchPosts();
    // 30%の確率でAIが自動投稿
    if (Math.random() < 0.3) {
      setTimeout(() => triggerAiPost(), 1000);
    }
  }, []);

  // 定期的なAI投稿（5分に1回チェック）
  useEffect(() => {
    const interval = setInterval(() => {
      // 10%の確率でAIが自動投稿
      if (Math.random() < 0.1) {
        triggerAiPost();
      }
    }, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleString('ja-JP', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    }).replace(/\//g, '/');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* ヘッダー */}
      <div className="border-b-4 border-blue-600 pb-2 mb-6">
        <h2 className="text-3xl font-bold text-white italic flex items-center gap-2">
          <MessageSquare size={32} />
          SEGA BBS - MEGA DRIVE 3 公式掲示板
        </h2>
        <p className="text-blue-400 text-sm">MEGA DRIVE 3について意見交換しよう！</p>
      </div>

      {/* 新規投稿フォーム */}
      <div className="bg-gray-900 border-2 border-blue-800 p-4 shadow-lg">
        <h3 className="text-blue-300 font-bold mb-3 border-b border-blue-800 pb-2">
          新規投稿フォーム
        </h3>
        <form onSubmit={handleSubmitPost} className="space-y-3">
          <div>
            <label className="text-xs text-gray-400 block mb-1">名前（必須）</label>
            <input
              type="text"
              value={newPost.name}
              onChange={(e) => setNewPost({ ...newPost, name: e.target.value })}
              className="w-full bg-black border border-gray-600 text-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
              placeholder="名前を入力..."
              maxLength={50}
            />
          </div>
          <div>
            <label className="text-xs text-gray-400 block mb-1">本文（必須）</label>
            <textarea
              value={newPost.content}
              onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
              className="w-full bg-black border border-gray-600 text-white px-3 py-2 text-sm h-24 focus:border-blue-500 focus:outline-none resize-none"
              placeholder="投稿内容を入力..."
              maxLength={1000}
            />
          </div>
          <div className="space-y-2 border border-gray-700 p-3 bg-black/40">
            <div className="text-xs text-gray-400">画像（アップロード / AI生成）</div>
            <div className="flex flex-col md:flex-row gap-2">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleUploadForPost(e.target.files?.[0])}
                className="text-xs text-gray-300 file:mr-3 file:px-2 file:py-1 file:border file:border-gray-500 file:bg-gray-800 file:text-gray-200"
              />
              <input
                type="text"
                value={newPostImagePrompt}
                onChange={(e) => setNewPostImagePrompt(e.target.value)}
                className="flex-1 bg-gray-900 border border-gray-600 text-white px-2 py-1 text-xs focus:border-blue-500 focus:outline-none"
                placeholder="AI画像の追加指示（任意）"
                maxLength={200}
              />
              <button
                type="button"
                onClick={generateImageForPost}
                disabled={generatingImage}
                className="bg-yellow-700 hover:bg-yellow-600 disabled:bg-gray-700 disabled:cursor-not-allowed text-white px-3 py-1 text-xs border border-yellow-500"
              >
                🤖 AI画像生成
              </button>
            </div>
            {newPostImage && (
              <div className="inline-block">
                <img
                  src={newPostImage}
                  alt="new post thumbnail"
                  className="w-36 h-24 object-cover border border-gray-500 cursor-pointer"
                  onClick={() => setViewerImage(newPostImage)}
                />
                <div className="text-[10px] text-gray-500 mt-1">
                  {newPostImageSource === 'ai' ? 'AI生成画像' : 'アップロード画像'}
                </div>
              </div>
            )}
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={posting || !newPost.name.trim() || (!newPost.content.trim() && !newPostImage)}
              className="flex items-center gap-2 bg-blue-700 hover:bg-blue-600 disabled:bg-gray-700 disabled:cursor-not-allowed text-white px-4 py-2 text-sm font-bold border border-blue-500 transition-colors"
            >
              <Send size={16} />
              投稿する
            </button>
            <button
              type="button"
              onClick={fetchPosts}
              className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 text-sm border border-gray-500 transition-colors"
            >
              <RefreshCw size={16} />
              更新
            </button>
          </div>
        </form>
      </div>

      {/* 投稿一覧 */}
      <div className="space-y-4">
        {error && (
          <div className="border border-red-700 bg-red-950/50 text-red-300 text-sm p-3">
            {error}
          </div>
        )}
        {loading ? (
          <div className="text-center text-gray-400 py-8">
            読み込み中...
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center text-gray-400 py-8 border border-gray-700 space-y-4">
            <p>まだ投稿がありません。最初の投稿をしてください！</p>
            <button
              onClick={triggerAiPost}
              disabled={posting}
              className="bg-yellow-600 hover:bg-yellow-500 disabled:bg-gray-700 disabled:cursor-not-allowed text-black px-6 py-2 text-sm font-bold border border-yellow-400 transition-colors"
            >
              🤖 AIスレッドを生成
            </button>
          </div>
        ) : (
          posts.map((post, postIndex) => {
            const postId = post?.id || `post-${postIndex}`;
            const postName = post?.name || '名無し';
            const postContent = post?.content || '';
            const postReplies = Array.isArray(post?.replies) ? post.replies : [];

            return (
            <div
              key={postId}
              className="bg-black border border-blue-900 p-4 shadow-lg hover:border-blue-700 transition-colors"
            >
              {/* 投稿ヘッダー */}
              <div className="flex justify-between items-start mb-2 pb-2 border-b border-gray-700">
                <div className="flex items-center gap-2">
                  <span className={`font-bold text-sm ${post.isAi ? 'text-yellow-400' : 'text-blue-300'}`}>
                    {postName}
                  </span>
                  {post.isAi && (
                    <span className="text-[10px] bg-yellow-600 text-white px-1 rounded">
                      {post.aiCharacter === 'sega_staff' ? 'SEGA' : 'FAN'}
                    </span>
                  )}
                  <span className="text-xs text-gray-500 font-mono">[{postId.slice(-6)}]</span>
                </div>
                <span className="text-xs text-gray-500 font-mono">{formatDate(post.timestamp)}</span>
              </div>

              {/* 投稿本文 */}
              <div className="text-gray-200 text-sm mb-3 whitespace-pre-wrap break-words">
                {postContent}
              </div>
              {post.image?.dataUrl && (
                <div className="mb-3">
                  <img
                    src={post.image.dataUrl}
                    alt="post image"
                    className="w-48 h-32 object-cover border border-gray-600 cursor-pointer hover:border-blue-500 transition-colors"
                    onClick={() => setViewerImage(post.image?.dataUrl || null)}
                  />
                  <div className="text-[10px] text-gray-500 mt-1">
                    {post.image.source === 'ai' ? 'AI生成画像' : 'アップロード画像'}
                  </div>
                </div>
              )}

              {/* 返信フォーム */}
              {replyTo === postId ? (
                <div className="mt-3 pt-3 border-t border-gray-700">
                  <textarea
                    value={replyContent}
                    onChange={(e) => setReplyContent(e.target.value)}
                    className="w-full bg-gray-900 border border-gray-600 text-white px-3 py-2 text-sm h-20 focus:border-blue-500 focus:outline-none resize-none mb-2"
                    placeholder="返信を入力..."
                    maxLength={500}
                  />
                  <div className="space-y-2 border border-gray-700 p-2 bg-black/30 mb-2">
                    <div className="flex flex-col md:flex-row gap-2">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleUploadForReply(e.target.files?.[0])}
                        className="text-xs text-gray-300 file:mr-3 file:px-2 file:py-1 file:border file:border-gray-500 file:bg-gray-800 file:text-gray-200"
                      />
                      <input
                        type="text"
                        value={replyImagePrompt}
                        onChange={(e) => setReplyImagePrompt(e.target.value)}
                        className="flex-1 bg-gray-900 border border-gray-600 text-white px-2 py-1 text-xs focus:border-blue-500 focus:outline-none"
                        placeholder="AI画像の追加指示（任意）"
                        maxLength={200}
                      />
                      <button
                        type="button"
                        onClick={() => generateImageForReply(postId)}
                        disabled={generatingImage}
                        className="bg-yellow-700 hover:bg-yellow-600 disabled:bg-gray-700 disabled:cursor-not-allowed text-white px-3 py-1 text-xs border border-yellow-500"
                      >
                        🤖 AI画像生成
                      </button>
                    </div>
                    {replyImage && (
                      <img
                        src={replyImage}
                        alt="reply thumbnail"
                        className="w-28 h-20 object-cover border border-gray-500 cursor-pointer"
                        onClick={() => setViewerImage(replyImage)}
                      />
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleSubmitReply(postId)}
                      disabled={posting || (!replyContent.trim() && !replyImage)}
                      className="bg-blue-700 hover:bg-blue-600 disabled:bg-gray-700 disabled:cursor-not-allowed text-white px-3 py-1 text-xs font-bold border border-blue-500 transition-colors"
                    >
                      返信する
                    </button>
                    <button
                      onClick={() => {
                        setReplyTo(null);
                        setReplyContent('');
                        setReplyImage(null);
                        setReplyImageSource('upload');
                        setReplyImagePrompt('');
                      }}
                      className="bg-gray-700 hover:bg-gray-600 text-white px-3 py-1 text-xs border border-gray-500 transition-colors"
                    >
                      キャンセル
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex gap-3 items-center">
                  <button
                    onClick={() => setReplyTo(postId)}
                    className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    返信する
                  </button>
                  <button
                    onClick={() => triggerAiReply(postId)}
                    disabled={posting}
                    className="text-xs text-yellow-400 hover:text-yellow-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors"
                  >
                    🤖 AI返信
                  </button>
                </div>
              )}

              {/* 返信一覧 */}
              {postReplies.length > 0 && (
                <div className="mt-3 pt-3 border-t border-gray-700 space-y-2">
                  {postReplies.map((reply, replyIndex) => {
                    const replyId = reply?.id || `${postId}-reply-${replyIndex}`;
                    const replyName = reply?.name || '名無し';
                    const replyContent = reply?.content || '';

                    return (
                    <div key={replyId} className="pl-4 border-l-2 border-gray-600">
                      <div className="flex justify-between items-start mb-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs">
                            <span className={`font-bold ${reply.isAi ? 'text-yellow-400' : 'text-blue-300'}`}>
                              {replyName}
                            </span>
                            {reply.isAi && (
                              <span className="text-[10px] bg-yellow-600 text-white px-1 rounded ml-1">
                                {reply.aiCharacter === 'sega_staff' ? 'SEGA' : 'FAN'}
                              </span>
                            )}
                          </span>
                          <span className="text-[10px] text-gray-500 font-mono">[{replyId.slice(-6)}]</span>
                        </div>
                        <span className="text-[10px] text-gray-500 font-mono">{formatDate(reply.timestamp)}</span>
                      </div>
                      <div className="text-gray-300 text-xs whitespace-pre-wrap break-words">
                        {replyContent}
                      </div>
                      {reply.image?.dataUrl && (
                        <div className="mt-2">
                          <img
                            src={reply.image.dataUrl}
                            alt="reply image"
                            className="w-32 h-24 object-cover border border-gray-600 cursor-pointer hover:border-blue-500 transition-colors"
                            onClick={() => setViewerImage(reply.image?.dataUrl || null)}
                          />
                          <div className="text-[10px] text-gray-500 mt-1">
                            {reply.image.source === 'ai' ? 'AI生成画像' : 'アップロード画像'}
                          </div>
                        </div>
                      )}
                    </div>
                  )})}
                </div>
              )}
            </div>
          )})
        )}
      </div>
      {viewerImage && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setViewerImage(null)}
        >
          <img
            src={viewerImage}
            alt="viewer"
            className="max-w-[92vw] max-h-[88vh] object-contain border-2 border-gray-500 shadow-2xl"
          />
        </div>
      )}
    </div>
  );
};
