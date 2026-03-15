import { FC } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const BenefitSection: FC = () => {
  return (
    <div className="px-6 md:px-14 lg:px-16 mx-auto">
      <section className="flex flex-col w-full max-w-[1440px]">
        <main className="flex flex-col md:flex-row mx-auto items-center gap-6 lg:gap-10 py-8">
          <div className="w-full md:w-1/2 flex justify-center">
            <Image
              src="/images/kerjadiluar/landingPage/benefit/benefit-poster.png"
              width={400}
              height={400}
              alt="Poster Benefit"
              quality={100}
              priority
              className="w-3/4 md:w-full h-auto rounded-xl"
            />
          </div>
          <div className="w-full mx-auto md:w-4/4 py-6 lg:py-10">
            <h1 className="font-bold text-2xl lg:text-2xl text-red-base text-center md:text-start mb-2">
              Kerja Legal & Resmi di Jepang & Korea?
              <br />
              Bisa Banget!
            </h1>
            <p className="mb-3 leading-relaxed mt-1 text-gray-600 font-semibold text-center md:text-start">
              Daftar Sekarang, Kami Bantu Prosesnya dari Awal Sampai Berangkat!
            </p>
            <h2 className="font-bold text-2xl text-red-base text-center md:text-start mb-3">
              Benefit
            </h2>
            <ul className="list-none mb-6 space-y-2 text-gray-600 font-semibold text-center md:text-start">
              <li>✔ Proses 100% Legal - Semua sesuai hukum di dua negara.</li>
              <li>✔ Tanpa Biaya Tersembunyi - Transparan dari awal.</li>
              <li>
                ✔ Dukungan Lengkap - Bantuan dokumen, pelatihan, keberangkatan.
              </li>
              <li>
                ✔ Jaminan Keberangkatan - Garansi uang kembali jika gagal.
              </li>
            </ul>
            <Link href="/solusi-lengkap" className="block w-full md:w-fit">
              <button className="rounded-lg font-semibold px-6 py-2 border border-red-base text-red-base hover:bg-crimson-base hover:text-white transition-all w-full md:w-fit uppercase">
                Gratis Konsultasi Sekarang
              </button>
            </Link>
            <h1 className="font-bold text-lg text-center text-red-base mt-5">
              &quot;Kami Bantu Sampai Anda Berhasil Kerja di Jepang & Korea
              !!&quot;
            </h1>
          </div>
        </main>
      </section>
    </div>
  );
};

export default BenefitSection;
