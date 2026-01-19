import type { Blog } from './types';

const API_BASE = (import.meta.env.VITE_API_URL as string) || 'http://localhost:3001';

function normalize(raw: any): Blog {
  return {
    id: raw.id != null ? String(raw.id) : String(Math.floor(Math.random() * 1000000)),
    title: raw.title ?? '',
    category: Array.isArray(raw.category) ? raw.category : (raw.category ? [String(raw.category)] : []),
    description: raw.description ?? '',
    content: raw.content ?? '',
    coverImage: raw.coverImage ?? raw.imageUrl ?? '',
    createdAt: raw.createdAt ?? raw.date ?? new Date().toISOString(),
    featured: raw.featured ?? false,
    readTime: typeof raw.readTime === 'number' ? raw.readTime : Number(raw.read_time) || 0,
    author: raw.author ?? { name: 'Unknown', title: '', avatar: '' },
    icon: raw.icon ?? undefined,
  } as Blog;
}

export async function fetchBlogs(): Promise<Blog[]> {
  const res = await fetch(`${API_BASE}/blogs`);
  if (!res.ok) throw new Error('Failed to fetch blogs');
  const data = await res.json();
  if (!Array.isArray(data)) return [];
  return data.map(normalize);
}

export async function fetchBlog(id: string): Promise<Blog | undefined> {
  const res = await fetch(`${API_BASE}/blogs/${id}`);
  if (res.status === 404) return undefined;
  if (!res.ok) throw new Error('Failed to fetch blog');
  const data = await res.json();
  if (!data) return undefined;
  return normalize(data);
}

export async function createBlog(data: Omit<Blog, 'id' | 'createdAt' | 'author'>): Promise<Blog> {
  const res = await fetch(`${API_BASE}/blogs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create blog');
  const created = await res.json();
  return normalize(created);
}
