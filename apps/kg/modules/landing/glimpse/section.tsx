import Image from 'next/image';

const GlimpseSection = () => {
  return (
    <section className="bg-[#43a7ff] w-full mt-5 text-white px-8 md:px-16 2xl:px-8 py-5 lg:py-10">
      <div className="lg:flex mx-auto max-w-[1440px]">
        <div className="w-full lg:w-1/2 py-5 lg:py-20">
          <h1 className="text-4xl font-bold">
            Tentang <span className="text-orange-base ">Kampus Gratis</span>
          </h1>
          <p className="pt-6 text-justify">
            Paket C adalah program pendidikan yang setara dengan jenjang Sekolah
            Menengah Atas (SMA) bagi Anda yang tidak sempat menyelesaikan
            pendidikan tingkat SMA melalui jalur formal. Paket C diselenggarakan
            oleh Pusat Kegiatan Belajar Masyarakat (PKBM) atau lembaga
            pendidikan nonformal lainnya dan diakui oleh pemerintah.
          </p>
          <p className="pt-6 text-justify">
            Kampus Gratis bekerjasama dengan mitra perguruan tinggi, dimana
            seluruh pembelajaran di KG, baik berupa : (1) Perkuliahan, (2)
            Pelatihan, (3) Magang, dan (4) Kerja Part-time dapat dikonversi
            menjadi SKS, sebagai tabungan dan akselerasi untuk memperoleh Ijazah
            Pendidikan Tinggi setara S1 dan S2.
          </p>
          {/* <p className="pt-6">
            Team KG didukung sepenuhnya oleh M-Knows Consulting, konsultan
            manajemen nasional yang berpngalaman lebih dari 20 tahun dibidang
            solusi manajemen dan edukasi bisnis. M-Knows konsisten dalam bidang
            Pelatihan, LMS & LXP, Solusi Artificial Intelligence, Pengembangan
            Game dan Virtual Reality.
          </p>

          <p className="pt-6">
            Program MSIB telah diikuti oleh team KG sejak awal peluncurannya
            hingga sekarang. KG telah mengelola pembelajaran mahasiswa dari
            lebih 250 program studi, dari ratusan universitas di Indonesia.
          </p> */}
        </div>
        <div className="w-full lg:w-1/2 flex justify-center items-center ">
          <Image
            width={0}
            height={0}
            src="/images/landingPage/heroCowo.png"
            alt=""
            sizes="100vw"
            style={{ width: '500px', height: 'auto' }}
          />
        </div>
      </div>
    </section>
  );
};

export default GlimpseSection;
