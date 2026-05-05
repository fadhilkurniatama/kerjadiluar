'use client';

import { usePathname, useRouter } from 'next/navigation';
import { FC, ReactElement } from 'react';
import { LaporanDanBantuanSection } from './section/bantuan-dan-laporan';
import { ChangePasswordSection } from './section/change-password';
import { DeleteAccountSection } from './section/delete-account';
import { EditProfileSection } from './section/edit-profile';
import { ViewProfileModule } from './section/view-profile';
import { ProfileSidebar } from './sidebar';
import { User } from 'lucide-react';

export const ProfileModule: FC = (): ReactElement => {
  const router = useRouter();
  const pathname = usePathname();

  const eventPath = [
    '/profile',
    '/profile/edit-profile',
    '/profile/ubah-password',
    '/profile/bantuan-dan-laporan',
    '/profile/delete-account',
  ];

  if (!eventPath.includes(pathname)) {
    router.push('/profile');
  }

  return (
    <div className="min-h-screen" style={{ background: '#f5f3ee' }}>
      {/* Header */}
      <div
        className="relative overflow-hidden"
        style={{
          background:
            'linear-gradient(135deg, #7f0000 0%, #b91c1c 30%, #c0392b 60%, #9b1c1c 100%)',
        }}
      >
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              'radial-gradient(circle, #fff 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <div className="relative container mx-auto px-4 max-w-7xl py-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-4 rounded-full text-xs font-bold border border-white/30 bg-white/10 text-white uppercase tracking-widest">
            <User className="w-3.5 h-3.5" /> Profil
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-white mb-2 drop-shadow-md">
            Profil Kamu
          </h1>
          <p className="text-red-100 text-base max-w-xl">
            Kelola informasi akun, ubah password, dan pengaturan lainnya.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 max-w-7xl py-8">
        <section className="min-h-[66vh]">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <ProfileSidebar />
            <div className="col-span-2">
              {pathname === '/profile' && <ViewProfileModule />}
              {pathname === '/profile/edit-profile' && <EditProfileSection />}
              {pathname === '/profile/ubah-password' && (
                <ChangePasswordSection />
              )}
              {pathname === '/profile/bantuan-dan-laporan' && (
                <LaporanDanBantuanSection />
              )}
              {pathname === '/profile/delete-account' && (
                <DeleteAccountSection />
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
