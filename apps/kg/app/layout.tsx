// import { getServerSession } from 'next-auth';
import { Metadata } from 'next';
import Provider from '../context/provider';
import './global.css';
// import { authOptions } from './api/auth/[...nextauth]/route';

export const metadata: Metadata = {
  title: 'Kampus Gratis',
  description:
    'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
  icons: {
    icon: '/favicon.ico',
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
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
