'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { BerandaModule } from '@/modules/beranda/module';

export default function BerandaPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'loading') return;
    const role = (session?.user as any)?.role;
    if (role === 'admin' || role === 'superadmin') {
      router.replace('/admin/dashboard');
    }
  }, [session, status, router]);

  const role = (session?.user as any)?.role;
  if (status === 'loading' || role === 'admin' || role === 'superadmin') return null;

  return <BerandaModule />;
}
