'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { FC, Fragment, ReactElement, useState } from 'react';
import { FaRegUserCircle } from 'react-icons/fa';
import { FcDocument } from 'react-icons/fc';
import { MdDashboard, MdLogout } from 'react-icons/md';
import { logoutRequest } from '../../../hooks/authentications/request';

import { CareerPlanIcon } from './assets/icons/ic-career-plan';
import { ConsultationIcon } from './assets/icons/ic-consultation';
import { DiscussionRoomIcon } from './assets/icons/ic-disccussion-room';
import { WorkOpportunityIcon } from './assets/icons/ic-work';
import { TBaseLayoutProps } from './types';

import { Button } from '@kampus-gratis/components/atoms';
import { Navbar, PopupModal } from '@kampus-gratis/components/molecules';
import {
  useAdministrasiKonversiModal,
  useAdministrationKonversi,
} from 'apps/kg/hooks/administration/hook';
import Image from 'next/image';
import Link from 'next/link';
import { BiXCircle } from 'react-icons/bi';
import { BsArrowRight } from 'react-icons/bs';
import { TbCategory2 } from 'react-icons/tb';
import { useProfile } from '../../../hooks/profile/hook';

const AuthButton: FC = (): ReactElement => (
  <div className="flex gap-4">
    <Button
      href="/auth/login"
      type="button"
      className="border-2 border-primary-base text-primary-500 px-4 py-1.5 rounded-lg w-auto h-auto"
    >
      Masuk
    </Button>
    <Button
      href="/auth/register"
      type="button"
      className="text-white px-4 py-1.5 border-2 border-primary-500 rounded-lg w-auto h-auto bg-primary-500"
    >
      Daftar
    </Button>
  </div>
);

export const BaseLayout: FC<TBaseLayoutProps> = ({
  children,
  title,
  addSearch,
}): ReactElement => {
  const router = useRouter();
  const { data } = useSession();

  const { getAdministrasiKonversiModal, setAdministrasiKonversiModal } =
    useAdministrasiKonversiModal();

  const { getAdministratsiKonversi, setAdministratsiKonversi } =
    useAdministrationKonversi();

  console.log(getAdministratsiKonversi);

  const _pop_up_menu = [
    {
      name: 'Beranda',
      onClick: () => router.push('/beranda'),
      icon: <MdDashboard size={20} className="text-primary-base" />,
    },
    {
      name: 'Profile',
      onClick: () => {
        return router.push('/profile');
      },
      icon: <FaRegUserCircle size={20} className="text-warning-base" />,
    },
    {
      name: 'Administrasi',
      icon: <FcDocument size={20} className="text-success-base" />,
      onClick: () => {
        return setAdministrasiKonversiModal(true);
      },
    },
    {
      name: 'Logout',
      icon: <MdLogout size={20} className="text-error-base" />,
      onClick: async () => {
        await logoutRequest({
          refresh_token: data?.user?.token?.refresh_token as string,
        });
      },
    },
  ];

  const _bottom_nav_items = [
    {
      name: 'Beranda',
      link: '/beranda',
    },
    {
      name: 'Studi Ku',
      link: '/studi-ku',
    },
    {
      name: 'Penugasan',
      link: '/penugasan',
    },
    {
      name: 'Rencana Studi',
      link: '/rencana-studi',
    },
    {
      name: 'Nilai & Sertifikat',
      link: '/nilai-dan-sertifikat',
    },
  ];

  const _features = [
    {
      name: 'Panduan',
      link: '/panduan',
      icon: <CareerPlanIcon />,
    },
    {
      name: 'Konsultasi Layanan',
      link: '/konsultasi-dan-layanan',
      icon: <ConsultationIcon />,
    },
    {
      name: 'Penyaluran Kerja',
      link: '/penyaluran-kerja',
      icon: <WorkOpportunityIcon />,
    },
    {
      name: 'Ruang Diskusi',
      link: '/ruang-diskusi',
      icon: <DiscussionRoomIcon />,
    },
  ];

  const _nav_rules = [
    '/beranda',
    '/studi-ku',
    '/penugasan',
    '/rencana-studi',
    '/nilai-dan-sertifikat',
  ];

  const { data: profileData } = useProfile();
  const _profile_user = {
    email: profileData?.data?.user?.email as string,
    full_name: profileData?.data?.user?.full_name as string,
    avatar: profileData?.data.user.avatar as string,
  };

  const _mobile_menu_item = [
    {
      name: 'Semua Fitur',
      icon: <TbCategory2 className="text-neutral-500 p-1 text-3xl" />,
      href: '/semua-fitur',
    },
  ];

  const [alertShow, setAlertShow] = useState(true);

  return (
    <Fragment>
      {alertShow && (
        <div className="py-4 px-5 flex gap-5 bg-primary-500">
          <div className="w-full mx-auto max-w-[1080px] flex gap-1 sm:gap-5">
            <div className="w-full text-white flex items-center justify-center">
              <div className="w-fit flex gap-2 sm:gap-5 justify-center text-sm items-center">
                <p className="w-fit">
                  M-Knows & Kampus Gratis HIRING,{' '}
                  <strong>Daftarkan dirimu sekarang!</strong>
                </p>
                <Link
                  href={'/internship-program'}
                  className="text-white flex sm:gap-2 items-center underline"
                >
                  Lihat Disini
                  <BsArrowRight className="text-white" />
                </Link>
              </div>
            </div>
            <div
              onClick={() => setAlertShow(false)}
              className="cursor-pointer flex items-center"
            >
              <BiXCircle className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      )}
      <Navbar
        mobileMenuItems={_mobile_menu_item}
        items={_pop_up_menu}
        features={_features}
        logo={'/images/logo-kg-new.svg'}
        logoStyle="w-auto h-auto"
        userData={_profile_user}
        bottomNavItems={_bottom_nav_items}
        bottomNavRules={_nav_rules}
        bottomNavItemStyle={`w-auto h-auto p-3 text-[14px] rounded-lg bg-primary-500 text-white font-reguler`}
        button={<AuthButton />}
        withSearch={addSearch}
      />
      <PopupModal lookup={getAdministrasiKonversiModal}>
        <div className="flex flex-col gap-4 items-center justify-center w-[50vw]">
          <Image
            src={'/images/administration.png'}
            width={200}
            height={200}
            alt={'administration'}
          />
          <h2 className="text-center text-2xl font-semibold mt-4">
            Administrasi
          </h2>
          <p className="text-center text-base">
            Kamu bisa memilih administrasi untuk Konversi dan tidak Konversi
          </p>
          <div className="flex flex-col gap-2 w-full mt-4">
            <Button
              type="button"
              className="bg-primary-500 py-4 w-1/2 mx-auto rounded-lg text-white font-medium"
              onClick={() => {
                setAdministratsiKonversi(false);
                setAdministrasiKonversiModal(false);
                router.push('/administrasi');
              }}
            >
              Tidak Konversi
            </Button>
            <Button
              type="button"
              className="border-2 border-primary-500 py-4 w-1/2 mx-auto rounded-lg text-primary-500 font-medium"
              onClick={() => {
                setAdministratsiKonversi(true);
                setAdministrasiKonversiModal(false);
                router.push('/administrasi');
              }}
            >
              Ajukan Konversi
            </Button>
          </div>
        </div>
      </PopupModal>
      <section className="flex flex-col h-full">{children}</section>
    </Fragment>
  );
};
