import dynamic from 'next/dynamic';

const SwiperPartner = dynamic(() => import('./swiper-partner'), {
  ssr: false,
});

const PartnerSection = () => {
  return (
    <section className="lg:flex flex-col px-8 d:px-16 text-center max-w-[1440px] mx-auto w-full my-12">
      <h1 className="font-bold text-[36px] leading-none mb-8">
        Mitra <span className="text-red-base">Kampus Kami</span>
      </h1>

      <div className="flex justify-center items-center lg:w-full relative w-full lg:px-32">
        <SwiperPartner />
      </div>
    </section>
  );
};

export default PartnerSection;
