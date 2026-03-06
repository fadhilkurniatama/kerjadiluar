'use client';

import { FC, ReactElement } from 'react';

export const KebijakanPrivasiContent: FC = (): ReactElement => {
  return (
    <section>
      <div className="w-full px-8 min-h-[140vh] md:px-14 lg:px-16 2xl:px-0 max-w-[1440px] mx-auto">
        <div className="w-full flex flex-col gap-y-4 text-justify my-6">
          <h1 className="text-center text-2xl font-bold">
            KEBIJAKAN DAN PRIVASI
          </h1>
          <p>
            Kampusgratis.id berkomitmen untuk melindungi privasi pengguna dan
            menjaga kerahasiaan informasi pribadi. Kebijakan Privasi ini
            menjelaskan bagaimana Kampusgratis.id mengumpulkan, menggunakan, dan
            melindungi informasi pribadi pengguna yang diakses melalui platform
            Learning Management System (LMS). Dengan menggunakan platform ini,
            pengguna dianggap telah membaca, memahami, dan menyetujui kebijakan
            privasi ini.
          </p>
          <div className="w-full flex flex-col gap-y-4 text-justify">
            <h6 className="font-bold">Jenis Informasi yang Dikumpulkan</h6>
            <ul
              style={{ listStyleType: 'disc' }}
              className="pl-8 flex flex-col gap-3"
            >
              <li>Informasi Pribadi</li>
              <p>
                Kampusgratis.id dapat mengumpulkan informasi pribadi seperti
                nama, alamat email, dan informasi identifikasi pribadi lainnya
                yang diperlukan untuk keperluan registrasi dan manajemen akun.
              </p>
              <li>Informasi Akademis</li>
              <p>
                Kampusgratis.id dapat mengumpulkan informasi terkait prestasi
                akademis, kemajuan pembelajaran, dan partisipasi dalam kursus
                atau pelatihan.
              </p>
              <li>Informasi Log</li>
              <p>
                Informasi log, termasuk alamat IP, jenis perangkat, browser yang
                digunakan, dan aktivitas pengguna lainnya, dapat diakses untuk
                analisis dan perbaikan layanan.
              </p>
            </ul>
          </div>
          <div className="w-full flex flex-col gap-y-4 text-justify">
            <h6 className="font-bold">Penggunaan Informasi</h6>
            <ul
              style={{ listStyleType: 'disc' }}
              className="pl-8 flex flex-col gap-3"
            >
              <li>Pengelolaan Akun Pengguna.</li>
              <p>
                Informasi pribadi digunakan untuk mengelola akun pengguna,
                menyediakan akses ke kursus atau pelatihan, dan memberikan
                informasi terkait pembelajaran.
              </p>
              <li>Analisis dan Peningkatan Layanan.</li>
              <p>
                Informasi log dan data penggunaan digunakan untuk menganalisis
                kinerja platform, memahami kebutuhan pengguna, dan meningkatkan
                pengalaman pembelajaran.
              </p>
            </ul>
          </div>
          <div className="w-full flex flex-col gap-y-4 text-justify">
            <h6 className="font-bold">Penggunaan Informasi</h6>
            <ul
              style={{ listStyleType: 'disc' }}
              className="pl-8 flex flex-col gap-3"
            >
              <li>Keamanan Informasi.</li>
              <p>
                Kampusgratis.id menggunakan langkah-langkah keamanan fisik,
                teknis, dan administratif untuk melindungi informasi pribadi
                pengguna. Namun, tidak ada metode penyimpanan atau transmisi
                data yang bersifat 100% aman.
              </p>
              <li>Penyimpanan Informasi.</li>
              <p>
                Informasi log dan data penggunaan digunakan untuk menganalisis
                kinerja platform, memahami kebutuhan pengguna, dan meningkatkan
                pengalaman pembelajaran.
              </p>
            </ul>
          </div>
          <div className="w-full flex flex-col gap-y-4 text-justify">
            <h6 className="font-bold">Berbagi Informasi</h6>
            <ul
              style={{ listStyleType: 'disc' }}
              className="pl-8 flex flex-col gap-3"
            >
              <li>Pihak Ketiga.</li>
              <p>
                Kampusgratis.id tidak akan mengungkapkan informasi pribadi
                kepada pihak ketiga tanpa persetujuan pengguna, kecuali jika
                diwajibkan oleh hukum atau dalam situasi yang diperlukan untuk
                melindungi keamanan dan integritas platform.
              </p>
            </ul>
          </div>
          <div className="w-full flex flex-col gap-y-4 text-justify">
            <h6 className="font-bold">Hak Pengguna</h6>
            <ul
              style={{ listStyleType: 'disc' }}
              className="pl-8 flex flex-col gap-3"
            >
              <li>Akses dan Koreksi.</li>
              <p>
                Pengguna memiliki hak untuk mengakses dan mengoreksi informasi
                pribadi mereka. Permintaan akses atau perubahan dapat diajukan
                melalui [kontak yang disediakan].
              </p>
              <li>Pilihan dan Penghapusan.</li>
              <p>
                Pengguna memiliki opsi untuk menolak menerima komunikasi
                pemasaran dan dapat meminta penghapusan akun mereka. Permintaan
                ini dapat diajukan melalui [kontak yang disediakan].
              </p>
            </ul>
          </div>
          <div className="w-full flex flex-col gap-y-4 text-justify">
            <h6 className="font-bold">Perubahan pada Kebijakan Privasi</h6>
            <ul
              style={{ listStyleType: 'disc' }}
              className="pl-8 flex flex-col gap-3"
            >
              <li>Pembaruan Kebijakan</li>
              <p>
                Kampusgratis.id dapat memperbarui Kebijakan Privasi ini sesuai
                dengan perubahan layanan atau peraturan yang berlaku. Pengguna
                akan diberitahu tentang perubahan melalui pemberitahuan di situs
                web.
              </p>
              <li>Kontak.</li>
            </ul>
          </div>
          <div className="w-full flex flex-col gap-y-4 text-justify my-6">
            <h6 className="font-bold">Hubungi Kami</h6>
            <p>
              Kampusgratis.id dapat memperbarui Kebijakan Privasi ini sesuai
              dengan perubahan layanan atau peraturan yang berlaku. Pengguna
              akan diberitahu tentang perubahan melalui pemberitahuan di situs
              web.
            </p>
          </div>

          <p>
            Dengan menggunakan platform LMS Kampusgratis.id, Anda menyatakan
            bahwa Anda telah membaca, memahami, dan menyetujui semua syarat dan
            ketentuan yang tercantum di sini. Terima kasih atas kerjasama Anda!
          </p>
        </div>
      </div>
    </section>
  );
};
