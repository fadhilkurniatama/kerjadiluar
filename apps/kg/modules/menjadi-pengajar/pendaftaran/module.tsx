import FooterCredit from '@kampus-gratis/apps/kg/components/footer/footer-credit/footer-credit';
import Image from 'next/image';

export default function PendaftaranPengajarModule() {
  const card_data = [
    {
      title: 'Menjangkau Banyak Pelajar',
      description:
        'Dapat menjangkau pelajar dari seluruh indonesia sehingga dapat berbagi ilmu dan pengalaman dan membantu lebih banyak orang untuk belajar dan berkembang.',
    },
    {
      title: 'Fleksibel',
      description:
        'Benih ilmu di mana saja dan kapan saja. Kampus gratis mudah digunakan untuk membuat materi pembelajaran yang menarik dan interaktif.',
    },
    {
      title: 'Dukungan dan Pelatihan yang Berkelanjutan',
      description:
        'Kamu akan mendapatkan akses ke berbagai sumber daya seperti pelatihan dan webinar untuk membantu mengembangkan keterampilan mengajar dan mengikuti tren terbaru dalam pendidikan.',
    },
    {
      title: 'Buat Dampak Positif',
      description:
        'Kamu dapat membantu banyak orang dari berbagai latar belakang dan dapat berkembang tanpa batasan biaya.',
    },
  ];

  return (
    <div className="space-y-12">
      <div className="relative w-full h-[700px] md:h-[400px] bg-[url('/images/banner-pattern.png')] bg-cover bg-center bg-no-repeat">
        <div className="absolute top-0 left-0 w-full h-full flex justify-center items-center gap-8 flex-col md:flex-row px-8">
          <Image
            src="/images/mega-menu/hero-pendaftaran.png"
            alt="Kampus-Gratis"
            width={250}
            height={250}
          />
          <div className="lg:max-w-xl space-y-2">
            <h1 className="text-3xl font-bold text-yellow-base">
              Pendaftaran Pengajar
            </h1>
            <div className="space-y-2">
              <div className="">
                <p className=" text-white font-semibold">
                  Benih Ilmu dan Jadilah Inspirasi!
                </p>
                <p className="text-white font-semibold">
                  Menjadi Pengajar di Kampus Gratis
                </p>
              </div>
              <p className="text-yellow-base font-semibold">
                Apakah anda memiliki passion dalam mengajar dan ingin berbagi
                ilmu dengan orang lain?
              </p>
              <p className="text-white">
                Jika ya, maka bergabunglah dengan komunitas pengajar kami di
                Kampus Gratis!
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="space-y-12 max-w-[1440px] mx-auto p-8 pt-0">
        <div className="space-y-8">
          <h2 className="text-2xl font-bold text-center text-blue-base">
            Mengapa Menjadi Pengajar di Kampus Gratis?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {card_data.map((item, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-md space-y-2 border"
              >
                <Image
                  src="/images/mega-menu/hero-pendaftaran.png"
                  alt="Kampus-Gratis"
                  width={80}
                  height={80}
                />
                <h3 className="text-lg font-bold text-blue-base">
                  {item.title}
                </h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-blue-base w-full rounded-2xl px-8 py-12 text-white flex gap-8 justify-center  flex-col md:flex-row ">
          <Image
            src="/images/mega-menu/banner-pendaftaran.png"
            alt="Kampus-Gratis"
            width={200}
            height={200}
          />
          <div className="max-w-lg">
            <h2 className="text-2xl font-bold">Bergabunglah Bersama Kami!</h2>
            <div className="space-y-4">
              <p className="">
                Menjadi pengajar di Kampus Gratis merupakan kesempatan luar
                biasa untuk membuat dampak positif pada kehidupan orang lain.
                Jika kamu ingin mengajar dan membagi ilmu pengetahuan dengan
                orang lain, daftar sekarang disini!
              </p>
              <button className="bg-orange-base w-max px-6 py-2 rounded-lg font-semibold hover:bg-orange-base/90 transition-all duration-300 ease-in-out">
                Daftar Sekarang
              </button>
            </div>
          </div>
        </div>
      </div>
      <FooterCredit />
    </div>
  );
}
