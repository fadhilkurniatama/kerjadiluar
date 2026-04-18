'use client';

import { useState } from 'react';
import { Heart, MessageCircle, ChevronDown } from 'lucide-react';
import { TPost } from '@/hooks/komunitas-user/type.d';
import { useLikePost } from '@/hooks/komunitas-user/hook';

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const d = Math.floor(diff / 86400000);
  return d === 0 ? 'Hari ini' : `${d} hari lalu`;
}

function PostCard({ post, grupId }: { post: TPost; grupId: string }) {
  const [showComments, setShowComments] = useState(false);
  const { mutate: like } = useLikePost(grupId);

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 space-y-3">
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
          {post.authorName[0]}
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-900">{post.authorName}</p>
          <p className="text-xs text-gray-400">{timeAgo(post.createdAt)}</p>
        </div>
      </div>
      <p className="text-sm text-gray-700">{post.content}</p>
      <div className="flex items-center gap-4 text-xs text-gray-500">
        <button onClick={() => like(post.id)} className={`flex items-center gap-1 ${post.liked ? 'text-red-500' : 'hover:text-red-500'}`}>
          <Heart className={`h-4 w-4 ${post.liked ? 'fill-current' : ''}`} /> {post.likes}
        </button>
        <button onClick={() => setShowComments(!showComments)} className="flex items-center gap-1 hover:text-blue-600">
          <MessageCircle className="h-4 w-4" /> {post.comments.length}
          {post.comments.length > 0 && <ChevronDown className={`h-3 w-3 transition-transform ${showComments ? 'rotate-180' : ''}`} />}
        </button>
      </div>
      {showComments && post.comments.length > 0 && (
        <div className="space-y-2 border-t border-gray-100 pt-2">
          {post.comments.map((c) => (
            <div key={c.id} className="flex gap-2 text-xs">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-600 font-bold">{c.authorName[0]}</div>
              <div><span className="font-semibold">{c.authorName}</span> <span className="text-gray-600">{c.content}</span></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function PostFeed({ posts, grupId }: { posts: TPost[]; grupId: string }) {
  if (posts.length === 0) {
    return <p className="py-8 text-center text-sm text-gray-400">Belum ada post di komunitas ini.</p>;
  }
  return (
    <div className="space-y-3">
      {posts.map((p) => <PostCard key={p.id} post={p} grupId={grupId} />)}
    </div>
  );
}
