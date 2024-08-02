'use client';

import { FC, ReactElement } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { ProfileSidebar } from './sidebar';
import { ViewProfileBreadCumbs } from '../../utils/constantProfile';
import { ViewProfileModule } from './section/view-profile';
import { EditProfileSection } from './section/edit-profile';
import { ChangePasswordSection } from './section/change-password';

export const ProfileModule: FC = (): ReactElement => {
  const router = useRouter();
  const pathname = usePathname();
  // const pathname = router.asPat?h;

  const eventPath = [
    '/profile',
    '/profile/edit-profile',
    '/profile/ubah-password',
    // '/profile/cv-portofolio',
  ];

  if (!eventPath.includes(pathname)) {
    router.push('/profile');
  }

  return (
    <div className="w-full bg-neutral-100 pb-20">
      <BreadCrumb items={ViewProfileBreadCumbs} />
      <div className="px-8 md:px-14 lg:px-16 w-full mb-4 md:mb-6 lg:mb-8">
        <header className="max-w-[1440px] mx-auto">
          <h1 className="text-xl font-bold text-neutral-800">Profil Kamu</h1>
        </header>
      </div>
      <section className="px-6 md:px-14 lg:px-16 min-h-[120vh] w-full mx-auto max-w-[1440px]">
        <section className="grid grid-cols-1 gap-10 lg:gap-20 lg:grid-cols-3">
          <ProfileSidebar />
          <section className="col-span-2">
            {pathname === '/profile' && <ViewProfileModule />}
            {pathname === '/profile/edit-profile' && <EditProfileSection />}
            {/* {pathname === '/profile/cv-portofolio' && <CVPortofolioModule />} */}
            {pathname === '/profile/ubah-password' && <ChangePasswordSection />}
          </section>
        </section>
      </section>
    </div>
  );
};
