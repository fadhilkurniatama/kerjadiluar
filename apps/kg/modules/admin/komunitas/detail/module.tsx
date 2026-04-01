'use client';

import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import {
  useKomunitasDetail,
  useHidePost,
  useFlagPost,
  useDeletePost,
  usePublishPost,
} from '../../../../hooks/admin/komunitas';
import { KomunitasInfo } from './components/komunitas-info';
import { PostFeed } from './components/post-feed';

function DetailSkeleton() {
  return (
    <div className="space-y-6">
      <div className="animate-pulse bg-gray-200 h-48 rounded-lg" />
      <div className="animate-pulse bg-gray-200 h-96 rounded-lg" />
    </div>
  );
}

interface Props {
  id: string;
}

export default function KomunitasDetailModule({ id }: Props) {
  const router = useRouter();

  // Queries
  const { data: komunitas, isLoading, error } = useKomunitasDetail(id);

  // Mutations
  const hidePost = useHidePost();
  const flagPost = useFlagPost();
  const deletePost = useDeletePost();
  const publishPost = usePublishPost();

  const handleBack = () => {
    router.push('/admin/komunitas');
  };

  const handleHidePost = (postId: string) => {
    hidePost.mutate(postId);
  };

  const handleFlagPost = (postId: string) => {
    flagPost.mutate(postId);
  };

  const handleDeletePost = (postId: string) => {
    deletePost.mutate(postId);
  };

  const handlePublishPost = (postId: string) => {
    publishPost.mutate(postId);
  };

  if (error) {
    return (
      <div className="space-y-6">
        <button
          onClick={handleBack}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-800"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Daftar Komunitas</span>
        </button>

        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="text-red-800">
            Komunitas tidak ditemukan atau terjadi kesalahan saat memuat data.
          </div>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <button
          onClick={handleBack}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-800"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Daftar Komunitas</span>
        </button>

        <DetailSkeleton />
      </div>
    );
  }

  if (!komunitas) {
    return null;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <button
        onClick={handleBack}
        className="flex items-center space-x-2 text-gray-600 hover:text-gray-800"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Kembali ke Daftar Komunitas</span>
      </button>

      {/* Komunitas Info */}
      <KomunitasInfo komunitas={komunitas} />

      {/* Post Feed */}
      <PostFeed
        posts={komunitas.posts}
        onHidePost={handleHidePost}
        onFlagPost={handleFlagPost}
        onDeletePost={handleDeletePost}
        onPublishPost={handlePublishPost}
      />
    </div>
  );
}
