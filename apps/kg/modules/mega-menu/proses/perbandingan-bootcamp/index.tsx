import { BaseLayout } from 'apps/kg/components';
import Image from 'next/image';
import Link from 'next/link';

export default function PerbandinganBootcampModules() {
  return (
    <section>
      <div className="container mx-auto flex items-center justify-center min-h-[calc(100vh-10rem)]">
        <div className="max-w-5xl mx-auto bg-white p-8 rounded">
          <h1 className="text-5xl text-center font-bold mb-1 text-blue-base">
            Perbandingan dengan
            <span className="text-orange-base"> Bootcamp lain</span>
          </h1>
          <div className="w-full flex flex-col md:flex-row gap-8 mt-8 items-center">
            <div className="rounded-2xl shadow-lg p-8 w-full space-y-4 font-[500] text-base">
              <p className="text-blue-base font-bold text-lg">
                Apa yang Anda dapatkan dari
                <span className="text-orange-base"> Kampus Gratis?</span> ?
              </p>
              <p className="font-semibold">
                Selamat Datang di Kampus Gratis! Kita akan membandingkan dua
                jenis bootcamp yang berbeda
              </p>
              <p>
                Bootcamp gratis yang diselenggarakan oleh Kampus Gratis dan
                bootcamp berbayar yang dikelola secara independen.Mari kita
                lihat perbedaan dan keunggulan masing-masing!
              </p>
            </div>
            <div className="w-full space-y-2">
              <Image
                src={'/images/mega-menu/part-time.svg'}
                width={350}
                height={350}
                alt="Part Time"
                className="mx-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
