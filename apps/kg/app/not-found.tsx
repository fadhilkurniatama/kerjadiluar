import Image from 'next/image';
import Link from 'next/link';
import { LayoutFooter } from '../components/footer';
import { BaseLayout } from '../components/layouts/base/section';

export default function NotFound() {
  return (
    <BaseLayout title="Not Found">
      <section className="h-screen flex-col flex bg-white w-full">
        <div className="flex flex-col items-center justify-center h-full">
          <Image
            src="/images/dashboard/emptyMatkul.svg"
            width={280}
            height={280}
            alt="Empty"
          />
          <h1 className="text-5xl font-bold text-gray-800">Oops!</h1>
          {/* <h2 className="text-2xl font-semibold text-gray-600 mb-6">
            Page Not Found
          </h2> */}
          <p className="text-gray-600 mt-4 mb-6">
            Halaman yang Anda cari sedang dalam pengembangan.
          </p>
          <Link
            href="/"
            className="px-4 py-2 text-white bg-primary-600 hover:bg-primary-700 text-primary rounded-md font-semibold"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </section>
      <LayoutFooter />
    </BaseLayout>
  );
}
