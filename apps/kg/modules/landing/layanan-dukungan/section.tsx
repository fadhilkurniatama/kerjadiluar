import dynamic from 'next/dynamic';

const SwiperDukungan = dynamic(() => import('./swiper-dukungan'), {
  ssr: false,
});

const LayananDukunganSection = () => {
  return (
    // Asli
    // <section className="bg-[#f1999f] lg:flex flex-col pt-10 px-8 md:px-16 2xl:px-0 w-full max-w-[1440px] mx-auto pb-8 relative">
    //   <h1 className="text-red-base font-bold text-[36px] leading-none text-center">
    //     Layanan Dukungan
    //   </h1>
    //   <SwiperDukungan />
    // </section>

    <section className="relative px-6 md:px-14 lg:px-16">
      <div className="w-full max-w-[1440px] mx-auto pb-12 overflow-hidden">
        {/* Background atas merah muda */}
        <div className="absolute top-0 left-0 w-full h-[320px] bg-red-base z-0" />

        {/* Background bawah biru */}
        <div className="absolute top-[250px] left-0 w-full h-[330px] bg-[#ffe4e8] z-0" />

        {/* Konten */}
        <div className="relative z-10 pt-10 px-8 md:px-16 2xl:px-0">
          <h1 className="text-white text-2xl font-bold leading-none text-center mb-5">
            Layanan Dukungan Lengkap Kerjadiluar.id
          </h1>
          <p className="text-center leading-relaxed mt-1 text-[20px] font-seminold text-[#ffe4e8]">
            Kami Bantu Sampai Anda Berhasil!
          </p>
          <SwiperDukungan />
        </div>
      </div>
    </section>
  );
};

export default LayananDukunganSection;
