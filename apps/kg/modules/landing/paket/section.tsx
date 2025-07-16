import dynamic from 'next/dynamic';
import Image from 'next/image';

const SwiperPaket = dynamic(() => import('./swiper-paket'), {
  ssr: false,
});

const PaketSection = () => {
  return (
    <section className="relative w-full max-w-[1440px] mx-auto pb-8 overflow-hidden">
      <div
        className="absolute top-0 left-0 w-full h-1/2 bg-cover bg-center z-0 rounded-3xl"
        style={{
          backgroundImage:
            "url('/images/kerjadiluar/landingPage/paket/paket-background.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/60 rounded-3xl" />
      </div>
      <div className="relative z-10 pt-10 px-8 md:px-16 2xl:px-0">
        <div className="relative mb-14">
          <h1 className="text-white text-3xl font-bold leading-none text-center mb-5">
            PILIH PAKET ANDA
          </h1>
          <Image
            width={100}
            height={100}
            src="/images/kerjadiluar/landingPage/paket/paket-title-wave.svg"
            alt="paket-title-wave"
            className="absolute z-5 w-full h-full object-fit"
            priority={true}
          />
        </div>
        <p className="max-w-[1200px] mx-auto text-center leading-normal mt-2 text-[20px] font-semibold text-white">
          Pilih paket yang sesuai dengan pengalaman dan kesiapan kamu. Mau mulai
          dari nol atau sudah siap kerja, semua ada jalurnya. Kami bantu sampai
          kamu tembus kerja di Jepang.
        </p>
        <SwiperPaket />
      </div>
    </section>
  );
};

export default PaketSection;
