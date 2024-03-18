import { Metadata } from 'next';
import { Inter_Tight } from 'next/font/google';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Provider from '../context/provider';
import './global.css';
import { openGraphImage } from './image-metadata';

const font = Inter_Tight({
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://kampusgratis.id/'),
  title: {
    default: 'Kampus Gratis',
    template: '%s | Kampus Gratis',
  },
  description:
    'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    ...openGraphImage,
    title: 'Kampus Gratis',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={font.className}>
        <Provider>
          {children}
          <ToastContainer />
        </Provider>
      </body>
    </html>
  );
}
