import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getGrup, joinGrup, getPosts, likePost, createPost } from './request';

export function useGrup() {
  return useQuery({ queryKey: ['komunitas', 'grup'], queryFn: getGrup });
}

export function useJoinGrup() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => joinGrup(id),
    onSuccess: () => qc.invalidateQueries(['komunitas', 'grup']),
  });
}

export function usePosts(grupId: string) {
  return useQuery({ queryKey: ['komunitas', 'posts', grupId], queryFn: () => getPosts(grupId), enabled: !!grupId });
}

export function useLikePost(grupId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => likePost(id),
    onSuccess: () => qc.invalidateQueries(['komunitas', 'posts', grupId]),
  });
}

export function useCreatePost(grupId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (content: string) => createPost(grupId, content),
    onSuccess: () => qc.invalidateQueries(['komunitas', 'posts', grupId]),
  });
}
