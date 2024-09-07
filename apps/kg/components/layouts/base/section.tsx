'use client';

import { useSession } from 'next-auth/react';
import { usePathname, useRouter } from 'next/navigation';
import {
  FC,
  Fragment,
  ReactElement,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { FaClipboardList, FaRegUserCircle } from 'react-icons/fa';
import { FcDocument } from 'react-icons/fc';
import {
  MdDashboard,
  MdLogout,
  MdOutlineDashboardCustomize,
  MdSchool
} from 'react-icons/md';
import { logoutRequest } from '../../../hooks/authentications/request';

import { socketService } from '@kampus-gratis/apps/kg/config/socket.service';
import { TBaseLayoutProps } from './types';

import { Button, LoadingSpinner } from '@kampus-gratis/components/atoms';
import { Navbar } from '@kampus-gratis/components/molecules';
import { MobileNavbarState } from 'libs/components/molecules/src/navbar/section/top-nav/dropdown-menu/store';
import {
  IoDocumentTextOutline,
  IoHomeOutline,
  IoLogInOutline
} from 'react-icons/io5';
import { useRecoilState } from 'recoil';
import { useProfile } from '../../../hooks/profile/hook';
import { BootcampIcon } from './assets/icons/ic-bootcamp';
import { ConvertionIcon } from './assets/icons/ic-convertion';
import { GradingIcon } from './assets/icons/ic-grading';
import { HomeIcon } from './assets/icons/ic-home';
import { MystudyIcon } from './assets/icons/ic-mystudy';
import { StudyplanIcon } from './assets/icons/ic-studyplan';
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

// Define a type for navigation items
type ExtendedNavItem = {
  name: string;
  link: string;
  icon: ReactElement;
  onClick?: () => void;
};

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
  const pathname = usePathname();

  const { data: session, status } = useSession();
  const { data: profileData } = useProfile();

  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isSocketConnected, setIsSocketConnected] = useState<boolean>(false);
  const [retryCount, setRetryCount] = useState<number>(0);
  const [getMobileNavbar, setMobileNavbar] = useRecoilState(MobileNavbarState);
  const lastPathRef = useRef<string | null>(null);
  const isConnectingRef = useRef<boolean>(false);

  useEffect(() => {
    if (status === 'authenticated' && session?.user?.token?.access_token) {
      setAccessToken(session.user.token.access_token as string);
    }
  }, [status, session]);

  const connectSocket = useCallback(() => {
    if (accessToken && !isSocketConnected && !isConnectingRef.current) {
      isConnectingRef.current = true;
      console.log('Connecting to socket server...');
      socketService.connect(accessToken, 'inbox');
      setTimeout(() => {
        const isConnected = socketService.isConnected('inbox');
        setIsSocketConnected(isConnected);
        isConnectingRef.current = false;
        if (!isConnected) {
          console.log('Connection failed. Retrying in 3 seconds...');
          setRetryCount((prevCount) => prevCount + 1);
        } else {
          setRetryCount(0);
          console.log('Socket connected!');
        }
      }, 1000);
    }
  }, [accessToken, isSocketConnected]);

  const retryConnection = useCallback(() => {
    if (retryCount < 5) {
      setTimeout(() => {
        connectSocket();
      }, 3000);
    } else {
      console.log('Max retry attempts reached. Please try again later.');
    }
  }, [retryCount, connectSocket]);

  useEffect(() => {
    if (accessToken && !isSocketConnected) connectSocket();
  }, [accessToken, isSocketConnected, connectSocket]);

  useEffect(() => {
    if (!isSocketConnected && !isConnectingRef.current) {
      retryConnection();
    }
  }, [isSocketConnected, retryConnection]);

  // Reconnect socket when location changes
  useEffect(() => {
    console.log('Path change effect running');
    console.log('Current pathname:', pathname);
    console.log('Last path ref:', lastPathRef.current);
    console.log('Access token available:', !!accessToken);
    console.log('Is socket connected:', isSocketConnected);
    
    if (pathname !== lastPathRef.current) {
      console.log('Path changed from', lastPathRef.current || '(initial load)', 'to', pathname);
      
      if (accessToken && isSocketConnected) {
        console.log('Reconnecting socket due to path change');
        socketService.reconnect(accessToken, 'inbox');
        setIsSocketConnected(false); // This will trigger the connection process
      }
      
      lastPathRef.current = pathname;
    }
  }, [pathname, accessToken, isSocketConnected]);

  // on disconnect
  useEffect(() => {
    const handleDisconnect = () => {
      console.log('Socket disconnected');
      setIsSocketConnected(false);
    };

    socketService.onDisconnect(handleDisconnect, 'inbox');

    return () => {
      socketService.off('disconnect', handleDisconnect, 'inbox');
    };
  }, []);

  const _pop_up_menu = useMemo(
    () => [
      {
        name: 'Beranda',
        onClick: () => router.push('/beranda'),
        icon: <MdDashboard size={20} className="text-primary-base" />,
      },
      {
        name: 'Profil',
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
            refresh_token: session?.user?.token?.refresh_token as string,
          });
        },
      },
    ],
    [router, session]
  );

  const _bottom_nav_items = useMemo(
    () => [
      {
        name: 'Beranda',
        link: '/beranda',
      },
      {
        name: 'Studi-Ku',
        link: '/studi-ku',
      },
      {
        name: 'Penugasan',
        link: '/penugasan',
      },
      {
        name: 'Rencana Studi (KRS)',
        link: '/rencana-studi',
      },
      {
        name: 'Nilai & Sertifikat',
        link: '/nilai-dan-sertifikat',
      },
      {
        name: 'Bootcamp',
        link: '/bootcamp',
      },
    ],
    []
  );

  const _features = useMemo(
    () => [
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
        name: 'Studi-Ku',
        link: '/studi-ku',
        icon: <MystudyIcon />,
      },
      {
        name: 'Nilai & Sertifikat',
        link: '/nilai-dan-sertifikat',
        icon: <GradingIcon />,
      },
    ],
    []
  );

  const _megaMenuItems = useMemo(
    () => [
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
            name: 'Komunitas Alumni',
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
    ],
    []
  );

  const _nav_rules = useMemo(
    () => [
      '/beranda',
      '/studi-ku',
      '/penugasan',
      '/rencana-studi',
      '/nilai-dan-sertifikat',
      '/bootcamp',
    ],
    []
  );

  const _bottom_nav_items_logged_in = useMemo<ExtendedNavItem[]>(
    () => [
      {
        name: 'Beranda',
        link: '/beranda',
        icon: <IoHomeOutline size={20} />,
      },
      {
        name: 'Administrasi',
        link: '/administrasi',
        icon: <IoDocumentTextOutline size={20} />,
      },
      {
        name: 'Rencana Studi',
        link: '/rencana-studi',
        icon: <FaClipboardList size={20} />,
      },
      {
        name: 'Studi-Ku',
        link: '/studi-ku',
        icon: <MdSchool size={20} />,
      },
      {
        name: 'Profil',
        link: '/profile',
        icon: <FaRegUserCircle size={20} />,
      },
    ],
    []
  );

  const _bottom_nav_items_not_logged_in = useMemo<ExtendedNavItem[]>(
    () => [
      {
        name: 'Beranda',
        link: '/',
        icon: <IoHomeOutline size={20} />,
      },
      {
        name: 'Daftar',
        link: '/auth/register',
        icon: <FaRegUserCircle size={20} />,
      },
      {
        name: 'Masuk',
        link: '/auth/login',
        icon: <IoLogInOutline size={20} />,
      },
      {
        name: 'Menu',
        link: '#',
        icon: <MdOutlineDashboardCustomize size={20} />,
        onClick: () => {
          setMobileNavbar(!getMobileNavbar);
        },
      },
    ],
    []
  );

  const handleNavigation = useCallback(
    (item: ExtendedNavItem) => {
      if (item.onClick) {
        item.onClick();
      } else {
        router.push(item.link);
      }
    },
    [router]
  );

  if (
    status === 'loading' ||
    (isSocketConnected === false && status === 'authenticated')
  ) {
    return <LoadingSpinner />;
  }

  const _profile_user = {
    email: profileData?.data?.user?.email ?? '',
    full_name: profileData?.data?.user?.full_name ?? '',
    avatar: profileData?.data?.user?.avatar ?? '',
  };

  return (
    <Fragment>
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
        bottomNavItemStyle={`w-auto h-auto p-3 text-[14px] rounded-lg bg-primary-500 text-white font-regular`}
        button={status === 'authenticated' ? null : <AuthButton />}
        withSearch={addSearch}
      />
      <section className="flex flex-col h-full pb-16 sm:pb-0">
        {children}
      </section>

      {/* Custom bottom navigation for small screens */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 sm:hidden z-40">
        <div className="flex justify-around">
          {(status === 'authenticated'
            ? _bottom_nav_items_logged_in
            : _bottom_nav_items_not_logged_in
          ).map((item, index) => (
            <button
              key={index}
              onClick={() => handleNavigation(item)}
              className={`flex flex-col items-center justify-center p-2 w-full ${
                pathname === item.link
                  ? 'text-primary-500 font-semibold'
                  : 'text-gray-500'
              }`}
            >
              {item.icon}
              <span className="text-xs mt-1 truncate w-full text-center">
                {item.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </Fragment>
  );
};
