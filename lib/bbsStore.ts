import { promises as fs } from 'fs';
import path from 'path';

type UnknownRecord = Record<string, unknown>;

export type StoredReply = {
  id: string;
  name: string;
  content: string;
  timestamp: string;
  isAi?: boolean;
  aiCharacter?: 'sega_staff' | 'game_fan';
  image?: StoredImage;
};

export type StoredPost = {
  id: string;
  name: string;
  content: string;
  timestamp: string;
  isAi?: boolean;
  aiCharacter?: 'sega_staff' | 'game_fan';
  image?: StoredImage;
  replies: StoredReply[];
};

export type StoredImage = {
  dataUrl: string;
  source: 'upload' | 'ai';
  prompt?: string;
};

const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'bbs-posts.json');

const toStringValue = (value: unknown, fallback = ''): string => {
  if (typeof value === 'string') {
    return value;
  }
  if (typeof value === 'number') {
    return String(value);
  }
  return fallback;
};

const toIsoDate = (value: unknown): string => {
  const candidate = toStringValue(value);
  const parsed = candidate ? new Date(candidate) : null;
  if (parsed && !Number.isNaN(parsed.getTime())) {
    return parsed.toISOString();
  }
  return new Date().toISOString();
};

const toAiCharacter = (value: unknown): 'sega_staff' | 'game_fan' | undefined => {
  if (value === 'sega_staff' || value === 'game_fan') {
    return value;
  }
  return undefined;
};

const toImageSource = (value: unknown): 'upload' | 'ai' | undefined => {
  if (value === 'upload' || value === 'ai') {
    return value;
  }
  return undefined;
};

const normalizeImage = (value: unknown): StoredImage | undefined => {
  if (!value || typeof value !== 'object') {
    return undefined;
  }
  const image = value as UnknownRecord;
  const dataUrl = toStringValue(image.dataUrl);
  if (!dataUrl.startsWith('data:image/')) {
    return undefined;
  }

  const source = toImageSource(image.source) || 'upload';
  const prompt = toStringValue(image.prompt).slice(0, 200);

  return {
    dataUrl: dataUrl.slice(0, 2_000_000),
    source,
    prompt: prompt || undefined,
  };
};

const normalizeReply = (reply: unknown): StoredReply | null => {
  if (!reply || typeof reply !== 'object') {
    return null;
  }
  const item = reply as UnknownRecord;
  return {
    id: toStringValue(item.id, `${Date.now()}${Math.random().toString(36).slice(2, 8)}`),
    name: toStringValue(item.name, '名無し').slice(0, 50),
    content: toStringValue(item.content, '').slice(0, 500),
    timestamp: toIsoDate(item.timestamp),
    isAi: Boolean(item.isAi),
    aiCharacter: toAiCharacter(item.aiCharacter),
    image: normalizeImage(item.image),
  };
};

const normalizePost = (post: unknown): StoredPost | null => {
  if (!post || typeof post !== 'object') {
    return null;
  }
  const item = post as UnknownRecord;
  const rawReplies = Array.isArray(item.replies) ? item.replies : [];
  const replies = rawReplies
    .map((reply) => normalizeReply(reply))
    .filter((reply): reply is StoredReply => reply !== null);

  return {
    id: toStringValue(item.id, `${Date.now()}${Math.random().toString(36).slice(2, 8)}`),
    name: toStringValue(item.name, '名無し').slice(0, 50),
    content: toStringValue(item.content, '').slice(0, 1000),
    timestamp: toIsoDate(item.timestamp),
    isAi: Boolean(item.isAi),
    aiCharacter: toAiCharacter(item.aiCharacter),
    image: normalizeImage(item.image),
    replies,
  };
};

const parsePostCollection = (raw: string): StoredPost[] => {
  const parsed = JSON.parse(raw) as unknown;
  const postList = Array.isArray(parsed)
    ? parsed
    : (parsed as UnknownRecord)?.posts;

  if (!Array.isArray(postList)) {
    return [];
  }

  return postList
    .map((post) => normalizePost(post))
    .filter((post): post is StoredPost => post !== null);
};

export async function initDataFile(): Promise<void> {
  try {
    await fs.access(DATA_DIR);
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
  }

  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, JSON.stringify({ posts: [] }, null, 2));
  }
}

export async function readPosts(): Promise<StoredPost[]> {
  await initDataFile();
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf-8');
    return parsePostCollection(raw);
  } catch {
    return [];
  }
}

export async function writePosts(posts: StoredPost[]): Promise<void> {
  await initDataFile();
  await fs.writeFile(DATA_FILE, JSON.stringify({ posts }, null, 2));
}
