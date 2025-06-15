import { CheckCircle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { FC } from 'react';
import HeroSection from '../hero/section';
import { HomeIcon } from '../../../components/layouts/base/assets/icons/ic-home';

const InvitationSection: FC = () => {
  return (
    <div className="px-6 md:px-14 lg:px-16 py-10 mx-auto">
      {/* Atas */}
      <section className="flex flex-col w-full max-w-[1440px]">
        <main className="flex flex-col md:flex-row mx-auto items-center gap-6 lg:gap-10 py-8">
          {/* Gambar kiri */}
          <div className="w-full md:w-1/2 flex justify-center">
            <Image
              src="/images/kerjadiluar/landingPage/invitation/poster-1.png"
              width={400}
              height={400}
              alt="Poster Benefit"
              quality={100}
              priority
              className="w-full max-w-[320px] md:max-w-[380px] h-auto rounded-xl"
            />
          </div>

          {/* Teks kanan */}
          <div className="w-full mx-auto md:w-1/2 py-6 lg:py-10">
            <h1 className="font-bold text-2xl lg:text-2xl text-red-base mb-2">
              Kerja Legal di Jepang? Bisa Banget!
            </h1>

            <p className="mb-3 leading-relaxed mt-1">
              Daftar Sekarang, Kami Bantu Prosesnya dari Awal Sampai Berangkat!
            </p>

            <h2 className="font-bold text-2xl text-red-base mb-3">Benefit</h2>

            <ul className="list-disc list-outside pl-5 mb-6 space-y-2">
              <li>Proses 100% Legal - sesuai hukum di dua negara.</li>
              <li>Tanpa Biaya Tersembunyi - transparan dari awal.</li>
              <li>Dukungan Lengkap - dokumen, pelatihan, keberangkatan.</li>
              <li>Jaminan Keberangkatan - uang kembali jika gagal.</li>
            </ul>

            <Link href="" className="block w-full md:w-fit">
              <button className="rounded-lg font-semibold px-6 py-2 border border-red-base text-red-base hover:bg-crimson-base hover:text-white transition-all w-full md:w-fit">
                Gratis Konsultasi Sekarang
              </button>
            </Link>
          </div>
        </main>
      </section>

      {/* Bawah */}
      <section className="flex flex-col h-full w-full max-w-[1440px] justify-center">
        <main className="md:flex max-w-6xl mx-auto w-full justify-between items-center rounded-md md:rounded-lg h-auto relative overflow-visible p-4">
          {/* Teks kiri */}
          <div className="pt-2 pb-2 md:w-1/2 w-full mx-auto justify-center">
            <h1 className="font-bold lg:font-bold text-2xl lg:text-3xl text-red-base md:py-10 pb-4 text-center">
              Kuota Terbatas! Daftar Sebelum 30 September 2025!
            </h1>
            <div className="flex gap-2 text-center font-semibold w-full flex-col lg:flex-row">
              <Link href="" className="w-full">
                <button className="rounded-lg px-6 py-2 text-white border-2 bg-red-base hover:bg-crimson-base hover:border-[#f4899b] transition-all">
                  Daftar Sekarang Gratis!
                </button>
              </Link>
            </div>
          </div>
          {/* Gambar kanan */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-end mt-6 md:mt-0">
            <Image
              src="/images/kerjadiluar/landingPage/invitation/poster-2.png" // sesuaikan path gambar
              width={400}
              height={400}
              alt="Poster JLPT"
              quality={100}
              priority
              className="w-full max-w-[380px] h-auto object-contain"
            />
          </div>
        </main>
      </section>

      <section className="w-full max-w-[1440px] py-10">
        <div className="max-w-6xl mx-auto flex flex-col gap-8">
          {/* Teks */}

          <div className="text-center">
            <h2 className="text-red-base text-2xl font-bold">
              Keterampilan kerja sesuai permintaan pasar kerja luar negeri
            </h2>
            <p className="font-semibold mb-4 leading-relaxed text-gray-600 mt-1">
              Contoh: Perawatan lansia, teknik dasar manufaktur, hospitality
            </p>
            <hr className="border-gray-400 w-full mx-auto my-4" />
            <p className="text-gray-700 font-semibold mx-auto w-full">
              Pelatihan keterampilan langsung dari industri — bantu kamu siap
              kerja & bersaing secara global!
            </p>
          </div>
          {/* Bawah: Konten Dua Kolom */}
          <div className="flex flex-col lg:flex-row items-center gap-8">
            {/* Kiri - List */}
            <div className="w-full lg:w-[60%]">
              <ul className="space-y-4 text-sm md:text-lg">
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-red-base w-8 h-8 mt-1" />
                  <span className="font-bold text-gray-600">
                    Bidang unggulan: Caregiver Lansia, Manufaktur Dasar,
                    Hospitality
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-red-base w-6 h-6 mt-1" />
                  <span className="font-bold text-gray-600">
                    Kurikulum sesuai permintaan pasar luar negeri{' '}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="text-red-base w-6 h-6 mt-1" />
                  <span className="font-bold text-gray-600">
                    Sertifikat resmi dari mitra universitas & BNSP
                  </span>
                </li>
                <li className="flex items-start gap-2 ">
                  <CheckCircle className="text-red-base w-6 h-6 mt-1" />
                  <span className="font-bold text-gray-600">
                    Sesi praktik langsung & pembekalan kerja
                  </span>
                </li>
              </ul>
            </div>

            {/* Gambar kanan */}
            <div className="flex flex-row flex-wrap gap-4 justify-center w-full">
              {/* Gambar besar */}
              <div className="flex-shrink-0 w-[60%] max-w-[300px] aspect-square relative rounded-xl overflow-hidden shadow-md">
                <Image
                  src="/images/kerjadiluar/landingPage/invitation/keterampilan-1.png"
                  alt="Gambar Besar"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Dua gambar kecil ditumpuk */}
              <div className="flex flex-col gap-4 w-[35%] max-w-[160px] flex-shrink-0">
                <div className="w-full aspect-square relative rounded-xl overflow-hidden shadow-md">
                  <Image
                    src="/images/kerjadiluar/landingPage/invitation/keterampilan-2.png"
                    alt="Gambar Kecil 1"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="w-full aspect-square relative rounded-xl overflow-hidden shadow-md">
                  <Image
                    src="/images/kerjadiluar/landingPage/invitation/keterampilan-3.png"
                    alt="Gambar Kecil 2"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>

    // asli KG
    // <section className="flex flex-col h-full w-full px-2 md:px-8 justify-center mb-16">
    //   <main className="md:flex max-w-6xl mx-auto w-full justify-between items-center rounded-md md:rounded-lg mt-10 h-auto relative overflow-visible p-4">
    //     {/* Kiri - Teks & Button */}
    //     <div className="px-4 pt-2 pb-2 lg:px-8 md:w-1/2 w-full">
    //       <h1 className="font-bold lg:font-bold text-2xl lg:text-3xl text-red-basemd:py-10 pb-4 text-center">
    //         Kuota Terbatas! Daftar Sebelum 30 Sept 2024!
    //       </h1>
    //       <div className="flex gap-2 text-center font-semibold w-full flex-col lg:flex-row">
    //         <Link href="/auth/register" className="w-full">
    //           <button className="rounded-md px-6 py-2 text-white border-2 bg-red-base hover:bg-crimson-base hover:border-[#f4899b] transition-all">
    //             Daftar Sekarang Gratis!
    //           </button>
    //         </Link>
    //       </div>
    //     </div>

    //     {/* Kanan - Gambar */}
    //     <div className="w-full md:w-1/2 flex justify-center md:justify-end mt-6 md:mt-0">
    //       <Image
    //         src="/images/kerjadiluar/landingPage/invitation/poster-2.png"
    //         width={400}
    //         height={400}
    //         alt="Poster JLPT"
    //         quality={100}
    //         priority
    //         className="w-full max-w-[380px] h-auto object-contain"
    //       />
    //     </div>
    //   </main>
    // </section>
  );
};

export default InvitationSection;
