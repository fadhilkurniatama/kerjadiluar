'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { FC, Fragment, ReactElement, useState } from 'react';
import { FaRegUserCircle, FaTelegram, FaWhatsapp } from 'react-icons/fa';
import { FcDocument } from 'react-icons/fc';
import { MdDashboard, MdLogout } from 'react-icons/md';
import { logoutRequest } from '../../../hooks/authentications/request';

import {
  FaBook,
  FaCertificate,
  FaComments,
  FaExchangeAlt,
  FaHome,
  FaListAlt,
  FaTasks,
} from 'react-icons/fa';
import { TBaseLayoutProps } from './types';

import { Button } from '@kampus-gratis/components/atoms';
import { Navbar } from '@kampus-gratis/components/molecules';
import { FaAward, FaClipboardList, FaLightbulb } from 'react-icons/fa6';
import { RiComputerLine } from 'react-icons/ri';
import { useProfile } from '../../../hooks/profile/hook';
import BlogIcon from './assets/icons/kepustakaan/ic-blog';
import KGpediaIcon from './assets/icons/kepustakaan/ic-kgpedia';
import PodcastIcon from './assets/icons/kepustakaan/ic-podcast';
import YoutubeIcon from './assets/icons/kepustakaan/ic-youtube';
import EvaluasiIcon from './assets/icons/menjadi-pengajar/ic-evaluasi';
import MateriIcon from './assets/icons/menjadi-pengajar/ic-materi';
import OrientasiIcon from './assets/icons/menjadi-pengajar/ic-orientasi';
import PenugasanIcon from './assets/icons/menjadi-pengajar/ic-penugasan';
import SeleksiIcon from './assets/icons/menjadi-pengajar/ic-seleksi';
import StandarisasiIcon from './assets/icons/menjadi-pengajar/ic-standarisasi';
import TopikIcon from './assets/icons/menjadi-pengajar/ic-topik';
import CSRIcon from './assets/icons/mitra/ic-csr';
import DonorIcon from './assets/icons/mitra/ic-donor';
import IklanIcon from './assets/icons/mitra/ic-iklan';
import KerjasamaIcon from './assets/icons/mitra/ic-kerjasama';
import BootcampProgramIcon from './assets/icons/program/ic-bootcamp';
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
import { HomeIcon } from './assets/icons/ic-home';
import { StudyplanIcon } from './assets/icons/ic-studyplan';
import { ConvertionIcon } from './assets/icons/ic-convertion';
import { MystudyIcon } from './assets/icons/ic-mystudy';
import { GradingIcon } from './assets/icons/ic-grading';
import { BootcampIcon } from './assets/icons/ic-bootcamp';
import Link from 'next/link';
import { BsArrowRight } from 'react-icons/bs';
import { BiXCircle } from 'react-icons/bi';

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
      icon: <HomeIcon />,
    },
    {
      name: 'Bootcamp',
      link: '/bootcamp',
      icon: <BootcampIcon />,
    },
    {
      name: 'Rencana Studi',
      link: '/rencana-studi',
      icon: <StudyplanIcon />,
    },
    {
      name: 'Konversi SKS',
      link: '/konversi',
      icon: <ConvertionIcon />,
    },
    {
      name: 'Studi Ku',
      link: '/studi-ku',
      icon: <MystudyIcon />,
    },
    {
      name: 'Nilai & Sertifikat',
      link: '/nilai-dan-sertifikat',
      icon: <GradingIcon />,
    },
  ];

  const _megaMenuItems = [
    {
      name: 'Program',
      submenus: [
        {
          name: 'Kuliah',
          link: '/program/kuliah',
          icon: <KuliahIcon />,
        },
        {
          name: 'Magang',
          link: '/program/magang',
          icon: <MagangIcon />,
        },
        {
          name: 'Bootcamp',
          link: '/bootcamp',
          icon: <BootcampProgramIcon />,
        },
        {
          name: 'Part-Time',
          link: '/program/part-time',
          icon: <PartTimeIcon />,
        },
        {
          name: 'CHEDLI',
          link: '/program/chedli',
          icon: <KerjasamaIcon />,
        },
      ],
    },
    {
      name: 'Proses',
      submenus: [
        {
          name: 'Proses Pendaftaran',
          link: '/proses/proses-pendaftaran',
          icon: <PendaftaranIcon />,
        },
        {
          name: 'Konversi SKS',
          link: '/konversi',
          icon: <KonversiIcon />,
        },
        {
          name: 'Kurikulum dan Silabus',
          link: '/proses/kurikulum-dan-silabus',
          icon: <KurikulumIcon />,
        },
        {
          name: 'Metode Belajar',
          link: '/studi-ku',
          icon: <MetodeBelajarIcon />,
        },
        {
          name: 'Magang',
          link: '/proses/magang',
          icon: <KuliahIcon />,
        },
        {
          name: 'Penyaluran Kerja dan Magang',
          link: '/proses/penyaluran-kerja-dan-magang',
          icon: <PenyaluranKerjaIcon />,
        },
        {
          name: 'Komunitas alumni',
          link: '/proses/komunitas',
          icon: <KomunitasIcon />,
        },
        {
          name: 'Perbandingan Bootcamp',
          link: '/proses/perbandingan-bootcamp',
          icon: <PerbandinganIcon />,
        },
      ],
    },
    {
      name: 'Mitra',
      submenus: [
        {
          name: 'CSR (Corporate Social Responsibility)',
          link: '/mitra/csr',
          icon: <CSRIcon />,
        },
        {
          name: 'Donor dan Hibah',
          link: '/mitra/donor-dan-hibah',
          icon: <DonorIcon />,
        },
        {
          name: 'Iklan dan Sponsorship',
          link: '/mitra/iklan-dan-sponsorship',
          icon: <IklanIcon />,
        },
        {
          name: 'Kerjasama Antar Lembaga',
          link: '/mitra/kerjasama-antar-lembaga',
          icon: <KerjasamaIcon />,
        },
        {
          name: 'Penyaluran Kerja',
          link: '/proses/penyaluran-kerja-dan-magang',
          icon: <PenyaluranKerjaIcon />,
        },
      ],
    },
    {
      name: 'Menjadi Pengajar',
      submenus: [
        {
          name: 'Pendaftaran',
          link: '/menjadi-pengajar/pendaftaran',
          icon: <PendaftaranIcon />,
        },
        {
          name: 'Seleksi dan Verifikasi',
          link: '/menjadi-pengajar/seleksi-dan-verifikasi',
          icon: <SeleksiIcon />,
        },
        {
          name: 'Penentuan Topik Ajar',
          link: '/menjadi-pengajar/penentuan-topik-ajar',
          icon: <TopikIcon />,
        },
        {
          name: 'Standarisasi Materi Ajar',
          link: '/menjadi-pengajar/standarisasi-materi',
          icon: <StandarisasiIcon />,
        },
        {
          name: 'Pembuatan Materi Ajar',
          link: '/menjadi-pengajar/pembuatan-materi-ajar',
          icon: <MateriIcon />,
        },
        {
          name: 'Orientasi dan Persiapan',
          link: '/menjadi-pengajar/orientasi-dan-persiapan',
          icon: <OrientasiIcon />,
        },
        {
          name: 'Penjadwalan dan Penugasan',
          link: '/menjadi-pengajar/penjadwalan-dan-penugasan',
          icon: <PenugasanIcon />,
        },
        {
          name: 'Evaluasi dan Umpan Balik',
          link: '/menjadi-pengajar/evaluasi-dan-umpan-balik',
          icon: <EvaluasiIcon />,
        },
      ],
    },
    {
      name: 'Kepustakaan',
      submenus: [
        {
          name: 'Blog',
          link: '/sekilas-ilmu',
          icon: <BlogIcon />,
        },
        {
          name: 'Youtube',
          link: 'https://www.youtube.com/@KampusGratis1',
          icon: <YoutubeIcon />,
        },
        {
          name: 'Podcast',
          link: '/kepustakaan/podcast',
          icon: <PodcastIcon />,
        },
        {
          name: 'KG-Pedia',
          link: '/kepustakaan/kg-pedia',
          icon: <KGpediaIcon />,
        },
      ],
    },
    // {
    //   name: 'Lainnya',
    //   submenus: [
    //     {
    //       name: 'Sejarah KG',
    //       link: '',
    //       icon: <SejarahIcon />,
    //     },
    //     {
    //       name: 'Berkarir di KG',
    //       link: '',
    //       icon: <KarirIcon />,
    //     },
    //     {
    //       name: 'Magang di KG',
    //       link: '',
    //       icon: <MagangIcon />,
    //     },
    //     {
    //       name: 'FaQ',
    //       link: '',
    //       icon: <FAQIcon />,
    //     },
    //     {
    //       name: 'Menjadi Kontributor dan Relawan',
    //       link: '',
    //       icon: <KontributorIcon />,
    //     },
    //   ],
    // },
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

  const [alertShow, setAlertShow] = useState(true);

  return (
    <Fragment>
      {alertShow && (
        <div className="py-4 px-5 flex gap-5 bg-[#d4a373] text-black ">
          <div className="w-full mx-auto max-w-[1080px] flex gap-1 sm:gap-5">
            <div className="w-full text-white flex items-center justify-center">
              <div className="w-fit flex flex-col sm:flex-row gap-2 sm:gap-5 justify-center text-sm items-start sm:items-center">
                <p className="w-fit">
                  Kuliah di kampusgratis.id 2024 ,{' '}
                  <strong>Gabung Group mahasiswa baru sekarang!</strong>
                </p>
                <Link
                  href={'https://t.me/+GY8KkO-tDyo3OWI1'}
                  target="_blank"
                  className="text-white flex gap-2 items-center hover:underline transition"
                >
                  Telegram
                  <FaTelegram size={20} className="text-white" />
                </Link>
                <Link
                  href={'https://chat.whatsapp.com/Lj6HdtudxXQA73Y68Mcfrs'}
                  target="_blank"
                  className="text-white flex gap-2 items-center hover:underline transition"
                >
                  Whatsapp
                  <FaWhatsapp size={20} className="text-white" />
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
        mobileMenuItems={_megaMenuItems}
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
      <section className="flex flex-col h-full">{children}</section>
    </Fragment>
  );
};
