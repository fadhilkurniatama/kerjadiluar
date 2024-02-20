import Image from 'next/image';

const GlimpseSection = () => {
  return (
    <section className="bg-blue-base w-full mt-20 text-white px-8 md:px-16 2xl:px-8 py-5 lg:py-10">
      <div className="lg:flex mx-auto max-w-[1440px]">
        <div className="w-full lg:w-1/2 py-5 lg:py-20">
          <h1 className="text-4xl font-bold">
            Tentang <span className="text-orange-base ">Kampus Gratis</span>
          </h1>
          <p className="pt-6">
            Kampus Gratis bekerjasama dengan perguruan tinggi yang berkualitas,
            dimana seluruh pembelajaran di KG, baik berupa : (1) Perkuliahan,
            (2) Pelatihan, (3) Magang maupun (4) Pengalaman kerja dari siswa
            akan dikonversi menjadi SKS untuk memperoleh Ijazah Pendidikan
            tinggi setara S1 dan S2. Team KG didukung sepenuhnya oleh M-Knows
            Consulting, konsultan manajemen nasional yang berumur lebih dari 20
            tahun. Dengan kekuatan dibidang solusi manajemen dan edukasi,
            M-Knows Konsisten dalam bidang Pelatihan, LMS & LXP, Solusi
            Artificial Intelligence bagi bisnis dan pendidikan, pengembangan
            Photorealistic VR.
          </p>
          <p className="pt-6">
            Dari itu Kampus Gratis atau disingkat KG, mengadopsi aturan baru
            dari merdeka belajar depdikbud, seperti Magang, Studi independent
            Bersertifikat (MSIB) dan Rekognisi Pembelajaran Lampau (RPL). Sesuai
            Peraturan Menteri Kementerian Riset, Teknologi, Dan Pendidikan
            Tinggi Republik Indonesia N0. 26 tahun 2016. Program MSIB telah
            diikuti oleh team KG sejak awal peluncurannya hingga sekarang. RPL
            adalah pengakuan atas Capaian Pembelajaran seseorang yang diperoleh
            dari pendidikan formal, nonformal, informal, dan/atau pengalaman
            kerja, sebagai dasar untuk melanjutkan pendidikan formal, dan untuk
            melakukan penyetaraan akademik atas pengalaman kerja atau pelatihan
            bersertifikasi, untuk memperoleh kualifikasi ijazah pendidikan
            tinggi.
          </p>
        </div>
        <div className="w-full lg:w-1/2 flex justify-center items-center ">
          <Image
            width={0}
            height={0}
            src="/images/glimpse-image.png"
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
