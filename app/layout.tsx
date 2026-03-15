import { GoogleAnalytics, GoogleTagManager } from '@next/third-parties/google';
import { Metadata } from 'next';
import { Raleway } from 'next/font/google';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AdsScript from '../components/ads-script';
import Provider from '../context/provider';
import './global.css';
import { openGraphImage } from './image-metadata';

const font = Raleway({
  weight: ['400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://kerjadiluar.id/'),
  title: {
    default: 'Kerjadiluar',
    template: '%s | Kerjadiluar',
  },
  description:
    'Platform persiapan kerja luar negeri! Bantu kamu kerja ke lauar negeri lebih mudah, cepat, dan terjangkau! Terbuka untuk semua, terutama untuk generasi muda dari kalangan marginal yang ingin mengubah hidup dalam 1-2 tahun.',
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    ...openGraphImage,
    title: 'Kerjadiluar',
  },
  other: {
    'google-adsense-account': 'ca-pub-3520797496480015',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <GoogleAnalytics gaId="G-YWYY60L1FX" />
      <GoogleTagManager gtmId="AW-16665747725" />
      <body className={font.className}>
        <Provider>
          {children}
          <ToastContainer />
        </Provider>
        <AdsScript />
      </body>
    </html>
  );
}
