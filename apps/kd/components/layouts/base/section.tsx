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
  MdSchool,
} from 'react-icons/md';
import { logoutRequest } from '../../../hooks/authentications/request';

import { socketService } from '@kampus-gratis/apps/kd/config/socket.service';
import { TBaseLayoutProps } from './types';

import useScreenTimeTracker from '@kampus-gratis/apps/kd/config/screen-time.hook';
import { Button, LoadingSpinner } from '@kampus-gratis/components/atoms';
import { Navbar } from '@kampus-gratis/components/molecules';
import { MobileNavbarState } from 'libs/components/molecules/src/navbar/section/top-nav/dropdown-menu/store';
import {
  IoDocumentTextOutline,
  IoHomeOutline,
  IoLogInOutline,
} from 'react-icons/io5';
import { useRecoilState } from 'recoil';
import { useProfile } from '../../../hooks/profile/hook';
import { FloatingCSButton } from '../../floating-cs-button';
import { ConsultationIcon } from './assets/icons/ic-consultation';
import { ConvertionIcon } from './assets/icons/ic-convertion';
import { GradingIcon } from './assets/icons/ic-grading';
import { WorkOpportunityIcon } from './assets/icons/ic-work';
import SeleksiIcon from './assets/icons/menjadi-pengajar/ic-seleksi';
import { HomeIcon } from './assets/icons/ic-home';
import { MystudyIcon } from './assets/icons/ic-mystudy';
import { StudyplanIcon } from './assets/icons/ic-studyplan';
import KuliahIcon from './assets/icons/program/ic-kuliah';
import KomunitasIcon from './assets/icons/proses/ic-komunitas';
import { CareerPlanIcon } from './assets/icons/ic-career-plan';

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
      className="border-2 border-white text-white px-4 py-1.5 rounded-lg w-auto h-auto  bg-red-base hover:bg-crimson-base hover:border-crimson-base transition-all"
    >
      Masuk
    </Button>
    <Button
      href="/auth/register"
      type="button"
      className="text-black px-4 py-1.5 border-2 border-gold-base bg-gold-base rounded-lg w-auto h-auto hover:opacity-80 transition-all"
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
  const [isLoading, setIsLoading] = useState(true);

  const { activeTime, totalTime } = useScreenTimeTracker(
    session?.user?.id as string,
    accessToken
  );

  const connectSocket = useCallback(() => {
    if (accessToken && !isSocketConnected && !isConnectingRef.current) {
      isConnectingRef.current = true;
      socketService.connect(accessToken, 'inbox');
      setTimeout(() => {
        const isConnected = socketService.isConnected('inbox');
        setIsSocketConnected(isConnected);
        isConnectingRef.current = false;
        if (!isConnected) {
          setRetryCount((prevCount) => prevCount + 1);
        } else {
          setRetryCount(0);
        }
      }, 1000);
    }
  }, [accessToken, isSocketConnected]);

  const retryConnection = useCallback(() => {
    if (retryCount < 5) {
      setTimeout(() => {
        connectSocket();
      }, 3000);
    }
  }, [retryCount, connectSocket]);

  useEffect(() => {
    if (status !== 'loading') {
      setIsLoading(false);
    }

    if (status === 'authenticated' && session?.user?.token?.access_token) {
      setAccessToken(session.user.token.access_token as string);
    }
  }, [status, session]);

  useEffect(() => {
    if (accessToken && !isSocketConnected) {
      connectSocket();
    } else if (!isSocketConnected && !isConnectingRef.current) {
      retryConnection();
    }
  }, [accessToken, isSocketConnected, connectSocket, retryConnection]);

  useEffect(() => {
    if (pathname !== lastPathRef.current) {
      if (accessToken && isSocketConnected) {
        socketService.reconnect(accessToken, 'inbox');
        setIsSocketConnected(false);
      }

      lastPathRef.current = pathname;
    }
  }, [pathname, accessToken, isSocketConnected]);

  useEffect(() => {
    const handleDisconnect = () => {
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
        icon: <MdDashboard size={20} className="text-[#43a7ff]" />,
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
        name: 'PR & Tugas',
        link: '/penugasan',
      },
      {
        name: 'Rencana Studi (KRS)',
        link: '/rencana-studi',
      },
      {
        name: 'Nilai & Rapot',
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
        name: 'Rekrutmen Mitra',
        link: '/rekrutmen-kerjasama',
        icon: <CareerPlanIcon />,
      },
      {
        name: 'Visa & Izin Tinggal',
        link: '/visa-izin-tinggal',
        icon: <GradingIcon />,
      },
      {
        name: 'Pelatihan',
        link: '/pelatihan',
        icon: <StudyplanIcon />,
      },
      {
        name: 'Tes & Sertifikasi',
        link: '/tes-sertifikasi',
        icon: <MystudyIcon />,
      },
      {
        name: 'Akomodasi',
        link: '/pendampingan-tempat-tinggal',
        icon: <HomeIcon />,
      },
      {
        name: 'Pembiayaan',
        link: '/pembiayaan',
        icon: <ConvertionIcon />,
      },
      {
        name: 'Wawancara',
        link: '/wawancara-persetujuan',
        icon: <SeleksiIcon />,
      },
      {
        name: 'Perjalanan & Asuransi',
        link: '/perjalanan-asuransi',
        icon: <WorkOpportunityIcon />,
      },
      {
        name: 'Bantuan Darurat',
        link: '/bantuan-darurat',
        icon: <ConsultationIcon />,
      },
    ],
    []
  );

  const _megaMenuItems = useMemo(
    () => [
      {
        name: 'Lowongan',
        link: '/lowongan-diluar',
      },
      {
        name: 'Pelatihan',
        link: '/pelatihan',
      },
      {
        name: 'Layanan',
        submenus: [
          {
            name: 'Rekrutmen Mitra',
            link: '/rekrutmen-kerjasama',
            icon: <CareerPlanIcon />,
          },
          {
            name: 'Program Persiapan',
            link: '/program-persiapan',
            icon: <KuliahIcon />,
          },
          {
            name: 'Visa & Izin Tinggal',
            link: '/visa-izin-tinggal',
            icon: <GradingIcon />,
          },
          {
            name: 'Akomodasi',
            link: '/pendampingan-tempat-tinggal',
            icon: <HomeIcon />,
          },
          {
            name: 'Pembiayaan',
            link: '/pembiayaan',
            icon: <ConvertionIcon />,
          },
          {
            name: 'Solusi Lengkap',
            link: '/solusi-lengkap',
            icon: <KomunitasIcon />,
          },
        ],
      },
      {
        name: 'Paket',
        link: '/pilihan-paket',
      },
      {
        name: 'Cara Kerja',
        link: '/cara-daftar',
      },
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
    [getMobileNavbar, setMobileNavbar]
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

  if (isLoading) {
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
        logo={'/images/logo-kerjadiluar-nav.png'}
        logoStyle="w-auto h-auto"
        userData={_profile_user}
        bottomNavItems={_bottom_nav_items}
        bottomNavRules={_nav_rules}
        bottomNavItemStyle={`w-auto h-auto p-3 text-[14px] rounded-lg bg-[#43a7ff] text-white font-regular`}
        button={status === 'authenticated' ? null : <AuthButton />}
        withSearch={addSearch}
      />

      <section className="flex flex-col h-full pb-16 sm:pb-0">
        {children}
      </section>

      {/* Floating CS Button - Global */}
      <FloatingCSButton />

      {/* {status === 'authenticated' && (
        <div className="fixed bottom-16 right-4 bg-white p-2 rounded-lg shadow-md">
          <p>User ID: {session?.user?.id}</p>
          <p>Total Waktu Aktif Layar: {activeTime}</p>
          <p>Total Waktu: {totalTime}</p>
        </div>
      )} */}

      {/* <div className="fixed bottom-0 left-0 right-0 bg-[white] border-t border-gray-200 sm:hidden z-40">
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
                  ? 'text-[#43a7ff] font-semibold'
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
      </div> */}
    </Fragment>
  );
};
