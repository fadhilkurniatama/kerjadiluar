'use client';

import { useState } from 'react';
import {
  Heart,
  MessageCircle,
  Eye,
  EyeOff,
  Flag,
  Trash2,
  RotateCcw,
} from 'lucide-react';
import { TPost } from '../../../../../hooks/admin/komunitas';

interface Props {
  posts: TPost[];
  onHidePost: (postId: string) => void;
  onFlagPost: (postId: string) => void;
  onDeletePost: (postId: string) => void;
  onPublishPost: (postId: string) => void;
}

function getStatusBadge(status: string) {
  const styles = {
    published: 'bg-green-100 text-green-800',
    flagged: 'bg-yellow-100 text-yellow-800',
    hidden: 'bg-gray-100 text-gray-800',
  };

  const labels = {
    published: 'Published',
    flagged: 'Flagged',
    hidden: 'Hidden',
  };

  return (
    <span
      className={`px-2 py-1 rounded-full text-xs font-medium ${
        styles[status as keyof typeof styles]
      }`}
    >
      {labels[status as keyof typeof labels]}
    </span>
  );
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function PostFeed({
  posts,
  onHidePost,
  onFlagPost,
  onDeletePost,
  onPublishPost,
}: Props) {
  const [filter, setFilter] = useState<
    'all' | 'published' | 'flagged' | 'hidden'
  >('all');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const filteredPosts = posts.filter((post) => {
    if (filter === 'all') return true;
    return post.status === filter;
  });

  const handleDelete = (postId: string) => {
    onDeletePost(postId);
    setDeleteConfirm(null);
  };

  return (
    <div className="bg-white rounded-lg border">
      <div className="p-4 border-b">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium text-gray-900">Feed Posts</h2>

          {/* Filter */}
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as any)}
            className="px-3 py-1 border border-gray-300 rounded text-sm"
          >
            <option value="all">Semua Status ({posts.length})</option>
            <option value="published">
              Published ({posts.filter((p) => p.status === 'published').length})
            </option>
            <option value="flagged">
              Flagged ({posts.filter((p) => p.status === 'flagged').length})
            </option>
            <option value="hidden">
              Hidden ({posts.filter((p) => p.status === 'hidden').length})
            </option>
          </select>
        </div>
      </div>

      <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <div key={post.id} className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                    {post.authorAvatar ? (
                      <img
                        src={post.authorAvatar}
                        alt={post.authorName}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                    ) : (
                      <span className="text-xs font-medium text-gray-600">
                        {post.authorName.charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">
                      {post.authorName}
                    </div>
                    <div className="text-xs text-gray-500">
                      {formatDate(post.createdAt)}
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  {getStatusBadge(post.status)}

                  {/* Action Buttons */}
                  <div className="flex items-center space-x-1">
                    {post.status === 'published' && (
                      <>
                        <button
                          onClick={() => onHidePost(post.id)}
                          className="p-1 text-gray-600 hover:text-gray-800"
                          title="Hide Post"
                        >
                          <EyeOff className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onFlagPost(post.id)}
                          className="p-1 text-yellow-600 hover:text-yellow-800"
                          title="Flag Post"
                        >
                          <Flag className="w-4 h-4" />
                        </button>
                      </>
                    )}

                    {(post.status === 'hidden' ||
                      post.status === 'flagged') && (
                      <button
                        onClick={() => onPublishPost(post.id)}
                        className="p-1 text-green-600 hover:text-green-800"
                        title="Publish Post"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    )}

                    <button
                      onClick={() => setDeleteConfirm(post.id)}
                      className="p-1 text-red-600 hover:text-red-800"
                      title="Delete Post"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="mb-3">
                <p className="text-gray-900 whitespace-pre-wrap">
                  {post.content}
                </p>
              </div>

              <div className="flex items-center space-x-4 text-sm text-gray-500">
                <div className="flex items-center space-x-1">
                  <Heart className="w-4 h-4" />
                  <span>{post.likesCount}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MessageCircle className="w-4 h-4" />
                  <span>{post.commentsCount}</span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="p-8 text-center text-gray-500">
            {filter === 'all'
              ? 'Belum ada post di komunitas ini'
              : `Tidak ada post dengan status ${filter}`}
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-medium mb-4">Konfirmasi Hapus Post</h3>
            <p className="text-gray-600 mb-6">
              Apakah Anda yakin ingin menghapus post ini? Tindakan ini tidak
              dapat dibatalkan.
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
              >
                Batal
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
              >
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
