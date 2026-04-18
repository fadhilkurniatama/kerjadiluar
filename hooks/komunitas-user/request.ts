import { MOCK_GRUP, MOCK_POSTS } from './constant';
import { TGrupKomunitas, TPost } from './type.d';

let grupData = [...MOCK_GRUP];
let postData = [...MOCK_POSTS];

const delay = () => new Promise((res) => setTimeout(res, 500));

export async function getGrup(): Promise<TGrupKomunitas[]> {
  await delay();
  return [...grupData];
}

export async function joinGrup(id: string): Promise<void> {
  await delay();
  grupData = grupData.map((g) => g.id === id ? { ...g, joined: !g.joined, jumlahAnggota: g.joined ? g.jumlahAnggota - 1 : g.jumlahAnggota + 1 } : g);
}

export async function getPosts(grupId: string): Promise<TPost[]> {
  await delay();
  return postData.filter((p) => p.grupId === grupId);
}

export async function likePost(id: string): Promise<void> {
  await delay();
  postData = postData.map((p) => p.id === id ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p);
}

export async function createPost(grupId: string, content: string): Promise<TPost> {
  await delay();
  const post: TPost = { id: `p-${Date.now()}`, grupId, authorName: 'Saya', content, likes: 0, liked: false, comments: [], createdAt: new Date().toISOString() };
  postData.unshift(post);
  return post;
}
