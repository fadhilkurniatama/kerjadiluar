import { Metadata } from 'next';
import Provider from '../context/provider';
import './global.css';
// import { authOptions } from './api/auth/[...nextauth]/route';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { openGraphImage } from './image-metadata';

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
      <body>
        <Provider>
          {children}
          <ToastContainer />
        </Provider>
      </body>
    </html>
  );
}
