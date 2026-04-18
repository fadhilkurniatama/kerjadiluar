'use client';

import { useState } from 'react';
import { Users, PenSquare } from 'lucide-react';
import { useGrup, usePosts } from '@/hooks/komunitas-user/hook';
import GrupCard from './components/grup-card';
import PostFeed from './components/post-feed';
import CreatePostModal from './components/create-post-modal';

export default function KomunitasUserModule() {
  const [activeGrupId, setActiveGrupId] = useState('g-1');
  const [showCreatePost, setShowCreatePost] = useState(false);
  const { data: grup, isLoading: loadingGrup } = useGrup();
  const { data: posts, isLoading: loadingPosts } = usePosts(activeGrupId);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50">
          <Users className="h-5 w-5 text-green-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Komunitas</h1>
          <p className="text-sm text-gray-500">Bergabung dan berdiskusi bersama sesama peserta</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {loadingGrup ? [1,2,3].map((i) => <div key={i} className="h-28 animate-pulse rounded-xl bg-gray-200" />) :
          grup?.map((g) => <GrupCard key={g.id} grup={g} onSelect={setActiveGrupId} active={activeGrupId === g.id} />)}
      </div>

      <div className="flex items-center justify-between">
        <p className="text-base font-semibold text-gray-900">
          {grup?.find((g) => g.id === activeGrupId)?.nama ?? 'Feed'}
        </p>
        <button onClick={() => setShowCreatePost(true)}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
          <PenSquare className="h-4 w-4" /> Buat Post
        </button>
      </div>

      {loadingPosts ? (
        <div className="space-y-3 animate-pulse">{[1,2,3].map((i) => <div key={i} className="h-24 rounded-xl bg-gray-200" />)}</div>
      ) : (
        <PostFeed posts={posts ?? []} grupId={activeGrupId} />
      )}

      {showCreatePost && <CreatePostModal grupId={activeGrupId} onClose={() => setShowCreatePost(false)} />}
    </div>
  );
}
