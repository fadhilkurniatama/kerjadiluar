import dynamic from 'next/dynamic';

const SwiperDukungan = dynamic(() => import('./swiper-dukungan'), {
  ssr: false,
});

const LayananDukunganSection = () => {
  return (
    <section className="relative px-6 md:px-14 lg:px-16">
      <div className="w-full max-w-[1440px] mx-auto pb-12 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1/2 bg-red-base z-0" />
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-[#ffe4e8] z-0" />
        <div className="relative z-10 pt-10 px-8 md:px-16 2xl:px-0">
          <h1 className="text-white text-3xl font-bold leading-none text-center mb-5">
            ✨ Beda Layanan Kami Dengan Yang Lain ✨
          </h1>
          <p className="max-w-[1200px] mx-auto text-center leading-relaxed mt-1 text-[20px] font-semibold text-[#ffe4e8]">
            Biar kamu nggak jalan sendiri, kami siap dampingi setiap langkah
            proses kerja ke luar negeri—dari daftar kerja, ikut pelatihan,
            ngurus visa, sampai kamu aman tiba di negara tujuan.
          </p>
          <SwiperDukungan />
        </div>
      </div>
    </section>
  );
};

export default LayananDukunganSection;
