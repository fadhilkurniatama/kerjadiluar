import Image from 'next/image';
import Link from 'next/link';
import { FC } from 'react';

const AboutSection: FC = () => {
  return (
    <section className="relative px-6 md:px-14 lg:px-16 py-10">
      {/* <Image
        width={400}
        height={400}
        src="/images/kerjadiluar/landingPage/aboutUs/Wave1.svg"
        alt="about-background"
        className="absolute z-5 left-0 -bottom-24 md:-bottom-5 w-full h-full object-fit"
        priority={true}
      /> */}
      <div className="relative mb-10">
        <h1 className="text-4xl font-bold leading-none text-center uppercase">
          Visi, Misi & Tujuan
        </h1>
        <Image
          width={100}
          height={100}
          src="/images/kerjadiluar/landingPage/aboutUs/profile-title-wave.svg"
          alt="profile-title-wave"
          className="absolute z-5 w-full h-full object-fit"
          priority={true}
        />
      </div>
      <div className="w-full max-w-[1440px] mx-auto flex flex-col relative justify-center lg:mt-6 bg-cover bg-center container pt-5 space-y-24 z-10">
        <div className="flex flex-col lg:flex-row items-center lg:items-start lg:gap-x-12 gap-y-10">
          <div className="w-full lg:w-1/2 py-5">
            <h1 className="text-3xl font-bold text-center lg:text-left">
              Tentang Kami <span className="text-red-base">Kerjadiluar.id</span>
            </h1>
            <p className="pt-6 text-justify font-medium">
              Di dukung oleh KampusGratis.id, M-Knows.id & Nivandria.id,
              kerjadiluar.id mencoba merubah landscape penyaluran tenaga kerja
              terdidik (skilled workers) Indonesia ke luar negeri, khususnya
              Jepang, Korea, Asean, Eropa & Arab. Grup perusahaan kami telah
              berdiri dari 20 tahun, karena nya telah teruji.
            </p>
          </div>
          <div className="w-full lg:w-1/2 flex justify-center items-center">
            <Image
              src="/images/kerjadiluar/landingPage/aboutUs/aboutUs.png"
              alt="Tentang Kami"
              width={400}
              height={300}
              className="max-w-full h-auto"
            />
          </div>
        </div>
      </div>
      <div className="w-full max-w-[1440px] mx-auto flex flex-col relative justify-center lg:mt-6 bg-cover bg-center container pt-5 space-y-24 z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center lg:items-start lg:gap-x-12 gap-y-10">
          <div className="w-full lg:w-1/2 flex justify-center items-center">
            <Image
              width={400}
              height={300}
              src="/images/kerjadiluar/landingPage/aboutUs/misi.png"
              alt="Misi"
            />
          </div>
          <div className="w-full lg:w-1/2 py-5 lg:py-0 ">
            <h1 className="text-3xl font-bold text-center lg:text-left">
              Visi{' '}
              <span className="text-red-base transition-all">
                Kerjadiluar.id
              </span>
            </h1>
            <p className="pt-6 text-justify font-medium">
              Menjadi platform terpercaya pilihan masyarakat, dalam penyaluran
              dan pelatihan tenaga kerja ke luar negeri, dengan layanan yang
              profesional, amanah, dan berkualitas.
            </p>
          </div>
        </div>
      </div>
      <div className="w-full max-w-[1440px] mx-auto flex flex-col relative justify-center lg:mt-6 bg-cover bg-center container pt-5 space-y-24 z-10">
        <div className="flex flex-col lg:flex-row items-center lg:items-start lg:gap-x-12 gap-y-10">
          <div className="w-full lg:w-1/2 py-5">
            <h1 className="text-3xl font-bold text-center lg:text-left">
              Misi <span className="text-red-base">Kerjadiluar.id</span>
            </h1>
            <ol className="list-decimal pt-6 pl-4 text-justify font-medium space-y-3">
              <li>
                Memberikan layanan penyaluran kerja yang aman, dengan informasi
                dan fasilitas fitur yang lengkap, mudah diakses, dan nyaman.
              </li>
              <li>
                Meningkatkan pengetahuan, keterampilan, dan kesiapan kerja calon
                tenaga kerja melalui program pelatihan yang tepat guna dan
                berbasis kebutuhan pasar global.
              </li>
              <li>
                Menyediakan sarana pelatihan dan sertifikasi yang sesuai dengan
                standar ketenagakerjaan internasional dan regulasi pemerintah.
              </li>
            </ol>
          </div>
          <div className="w-full lg:w-1/2 flex justify-center items-center">
            <Image
              src="/images/kerjadiluar/landingPage/aboutUs/aboutUs.png"
              alt="Tentang Kami"
              width={400}
              height={300}
              className="max-w-full h-auto"
            />
          </div>
        </div>
      </div>
      <div className="w-full max-w-[1440px] mx-auto flex flex-col relative justify-center lg:mt-6 bg-cover bg-center container pt-5 space-y-24 z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center lg:items-start lg:gap-x-12 gap-y-10">
          <div className="w-full lg:w-1/2 flex justify-center items-center">
            <Image
              width={400}
              height={300}
              src="/images/kerjadiluar/landingPage/aboutUs/misi.png"
              alt="Misi"
            />
          </div>
          <div className="w-full lg:w-1/2 py-5 lg:py-0 ">
            <h1 className="text-3xl font-bold text-center lg:text-left">
              Tujuan{' '}
              <span className="text-red-base transition-all">
                Kerjadiluar.id
              </span>
            </h1>
            <ol className="list-decimal pt-6 pl-4 text-justify font-medium space-y-3">
              <li>
                Menyediakan layanan penyaluran dan pelatihan kerja berkualitas
                dengan mengedepankan prinsip kehati-hatian dan perlindungan bagi
                pekerja.
              </li>
              <li>
                Melayani calon tenaga kerja dengan menjunjung tinggi nilai-nilai
                etika dan profesionalisme kerja.
              </li>
              <li>
                Meningkatkan kapasitas dan keterampilan karyawan internal agar
                mampu memberikan layanan dan kinerja yang unggul dan relevan.
              </li>
              <li>
                Menjadi mitra kerja yang amanah bagi kampus, lembaga pendidikan,
                lembaga pelatihan, dan perusahaan di luar negeri dalam melatih
                dan menyalurkan tenaga kerja yang unggul dan berdaya saing.
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
