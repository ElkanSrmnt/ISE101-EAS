import type { ApiPost } from '../types/apiPost';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

function isApiPost(value: unknown): value is ApiPost {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const post = value as Record<string, unknown>;
  return (
    typeof post.userId === 'number'
    && typeof post.id === 'number'
    && typeof post.title === 'string'
    && typeof post.body === 'string'
  );
}

export async function getAnnouncements(): Promise<ApiPost[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }

  const data: unknown = await response.json();

  if (!Array.isArray(data) || !data.every(isApiPost)) {
    throw new Error('Unexpected API response format.');
  }

  return data;
}
