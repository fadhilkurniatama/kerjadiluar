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
import { Navbar } from '@kampus-gratis/components/molecules';
import Link from 'next/link';
import { BiXCircle } from 'react-icons/bi';
import { BsArrowRight } from 'react-icons/bs';
import { useProfile } from '../../../hooks/profile/hook';
import BootcampIcon from './assets/icons/program/ic-bootcamp';
import KuliahIcon from './assets/icons/program/ic-kuliah';
import MagangIcon from './assets/icons/program/ic-magang';
import PartTimeIcon from './assets/icons/program/ic-partTime';
import KomunitasIcon from './assets/icons/proses/ic-komunitas';
import KonversiIcon from './assets/icons/proses/ic-konversi';
import KurikulumIcon from './assets/icons/proses/ic-kurikulum';
import MetodeBelajarIcon from './assets/icons/proses/ic-metode';
import PendaftaranIcon from './assets/icons/proses/ic-pendaftaran';
import PenyaluranKerjaIcon from './assets/icons/proses/ic-penyaluran';
import PerbandinganIcon from './assets/icons/proses/ic-perbandingan';
import PopupAdministration from './popup-administration';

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
        // return setAdministrasiKonversiModal(true);
        return router.push('/administrasi');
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
    // {
    //   name: 'Rencana Studi',
    //   link: '/rencana-studi',
    // },
    {
      name: 'Nilai & Sertifikat',
      link: '/nilai-dan-sertifikat',
    },
    {
      name: 'Bootcamp',
      link: '/bootcamp',
    },
  ];

  const _features = [
    {
      name: 'Beranda',
      link: '/beranda',
      icon: <CareerPlanIcon />,
    },
    {
      name: 'Bootcamp',
      link: '/bootcamp',
      icon: <ConsultationIcon />,
    },
    {
      name: 'Studi Ku',
      link: '/studi-ku',
      icon: <WorkOpportunityIcon />,
    },
    {
      name: 'Nilai & Sertifikat',
      link: '/nilai-dan-sertifikat',
      icon: <DiscussionRoomIcon />,
    },
  ];

  const _megaMenuItems = [
    {
      name: 'Program',
      submenus: [
        {
          name: 'Kuliah',
          link: '/rencana-studi',
          icon: <KuliahIcon />,
        },
        {
          name: 'Bootcamp',
          link: '/bootcamp',
          icon: <BootcampIcon />,
        },
        {
          name: 'Magang',
          link: '',
          icon: <MagangIcon />,
        },
        {
          name: 'Part-Time',
          link: '',
          icon: <PartTimeIcon />,
        },
      ],
    },
    {
      name: 'Proses',
      submenus: [
        {
          name: 'Pendaftaran',
          link: '/auth/register',
          icon: <FcDocument size={35} className="text-success-base" />,
        },
        {
          name: 'Konversi SKS',
          link: '/konversi',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Kurikulum dan Silabus',
          link: '/rencana-studi',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Metode Belajar',
          link: '/studi-ku',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Magang',
          link: '',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Penyaluran Kerja dan Magang',
          link: '',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Komunitas alumni',
          link: '',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Perbandingan Bootcamp Lain',
          link: '',
          icon: <DiscussionRoomIcon />,
        },
      ],
    },
    {
      name: 'Mitra',
      submenus: [
        {
          name: 'CSR (Corporate Social Responsibility)',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Donor dan Hibah',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Iklan dan Sponsorship',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Kerjasama Antar Lembaga',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Penyaluran Kerja',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
      ],
    },
    {
      name: 'Menjadi Pengajar',
      submenus: [
        {
          name: 'Pendaftaran',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Seleksi dan Verifikasi',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Penentuan Topik Ajar',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Standarisasi Materi Ajar',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Pembuatan Materi Ajar',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Orientasi dan Persiapan',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Penjadwalan dan Penugasan',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Evaluasi dan Umpan Balik',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
      ],
    },
    {
      name: 'Kepustakaan',
      submenus: [
        {
          name: 'Blog',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Youtube',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Podcast',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'KG-Pedia',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
      ],
    },
    {
      name: 'Lainnya',
      submenus: [
        {
          name: 'Sejarah KG',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Berkarir di KG',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Magang di KG',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'FaQ',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Menjadi Kontributor dan Relawan',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
      ],
    },
  ];

  const _nav_rules = [
    '/beranda',
    '/studi-ku',
    '/penugasan',
    '/nilai-dan-sertifikat',
    '/bootcamp',
  ];

  const { data: profileData } = useProfile();
  const _profile_user = {
    email: profileData?.data?.user?.email as string,
    full_name: profileData?.data?.user?.full_name as string,
    avatar: profileData?.data.user.avatar as string,
  };

  const _mobile_menu_item = [
    {
      name: 'Program',
      submenus: [
        {
          name: 'Kuliah',
          link: '/rencana-studi',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Bootcamp',
          link: '/bootcamp',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Magang',
          link: '',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Part-Time',
          link: '',
          icon: <DiscussionRoomIcon />,
        },
      ],
    },
    {
      name: 'Proses',
      submenus: [
        {
          name: 'Pendaftaran',
          link: '/auth/register',
          icon: <PendaftaranIcon />,
        },
        {
          name: 'Konversi SKS',
          link: '/konversi',
          icon: <KonversiIcon />,
        },
        {
          name: 'Kurikulum dan Silabus',
          link: '/rencana-studi',
          icon: <KurikulumIcon />,
        },
        {
          name: 'Metode Belajar',
          link: '/studi-ku',
          icon: <MetodeBelajarIcon />,
        },
        {
          name: 'Magang',
          link: '',
          icon: <MagangIcon />,
        },
        {
          name: 'Penyaluran Kerja dan Magang',
          link: '',
          icon: <PenyaluranKerjaIcon />,
        },
        {
          name: 'Komunitas alumni',
          link: '',
          icon: <KomunitasIcon />,
        },
        {
          name: 'Perbandingan Bootcamp Lain',
          link: '',
          icon: <PerbandinganIcon />,
        },
      ],
    },
    {
      name: 'Mitra',
      submenus: [
        {
          name: 'CSR (Corporate Social Responsibility)',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Donor dan Hibah',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Iklan dan Sponsorship',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Kerjasama Antar Lembaga',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Penyaluran Kerja',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
      ],
    },
    {
      name: 'Menjadi Pengajar',
      submenus: [
        {
          name: 'Pendaftaran',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Seleksi dan Verifikasi',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Penentuan Topik Ajar',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Standarisasi Materi Ajar',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Pembuatan Materi Ajar',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Orientasi dan Persiapan',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Penjadwalan dan Penugasan',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Evaluasi dan Umpan Balik',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
      ],
    },
    {
      name: 'Kepustakaan',
      submenus: [
        {
          name: 'Blog',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Youtube',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Podcast',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'KG-Pedia',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
      ],
    },
    {
      name: 'Lainnya',
      submenus: [
        {
          name: 'Sejarah KG',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Berkarir di KG',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Magang di KG',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'FaQ',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
        {
          name: 'Menjadi Kontributor dan Relawan',
          link: '/nilai-dan-sertifikat',
          icon: <DiscussionRoomIcon />,
        },
      ],
    },
  ];

  const [alertShow, setAlertShow] = useState(true);

  return (
    <Fragment>
      {alertShow && (
        <div className="py-4 px-5 flex gap-5 bg-primary-500 z-10">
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
        megaMenuItems={_megaMenuItems}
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
      <PopupAdministration />
      <section className="flex flex-col h-full">{children}</section>
    </Fragment>
  );
};
