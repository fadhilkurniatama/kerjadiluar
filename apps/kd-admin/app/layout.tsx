import './global.css';
import { Montserrat } from 'next/font/google';
import { Provider } from './utils/Provider';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export const metadata = {
  title: 'Kerjadiluar Admin',
  description: 'Panel Admin Kerjadiluar - Platform Penempatan Tenaga Kerja ke Jepang & Korea Selatan',
};
const Monst = Montserrat({
  subsets: ['latin'],
  display: 'swap',
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Provider>
      <html lang="en" className={Monst.className}>
        <body>
          {children} <ToastContainer />
        </body>
      </html>
    </Provider>
  );
}
