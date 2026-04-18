import { api } from '@/config/api/apiConfig';
import { TGrupKomunitas, TPost } from './type.d';

export async function getGrup(): Promise<TGrupKomunitas[]> {
  const res = await api.get('/komunitas');
  return res.data.data;
}

export async function joinGrup(id: string): Promise<void> {
  await api.post('/komunitas/bergabung', { komunitasId: id });
}

export async function getPosts(grupId: string): Promise<TPost[]> {
  const res = await api.get('/komunitas', { params: { grupId } });
  return res.data.data?.posts ?? [];
}

export async function likePost(id: string): Promise<void> {
  await api.post(`/komunitas/post/${id}/like`);
}

export async function createPost(grupId: string, content: string): Promise<TPost> {
  const res = await api.post('/komunitas/post', { grupId, content });
  return res.data.data;
}
