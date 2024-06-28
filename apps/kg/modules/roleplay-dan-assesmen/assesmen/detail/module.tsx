'use client';

import { BaseLayout } from '@kampus-gratis/apps/kg/components';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import Avatar from 'react-avatar';
import { MdTimer } from 'react-icons/md';
import { AssesmenListBreadcrumb } from '../../constant';

export default function AssesmenDetailModules() {
  const pathname = usePathname();

  const [score, setScore] = useState(0);

  const breadcrumbData = {
    name: 'Detail Roleplay',
    link: pathname,
  };

  const [file, setFile] = useState(null);
  const [link, setLink] = useState('');

  const handleFileChange = (e: any) => {
    setFile(e.target.files[0]);
  };

  const handleLinkChange = (e: any) => {
    setLink(e.target.value);
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    // Add your form submission logic here
    console.log('File:', file);
    console.log('Link:', link);
  };

  return (
    <BaseLayout>
      <BreadCrumb
        items={[...AssesmenListBreadcrumb, breadcrumbData]}
        bgColor="bg-grey-100"
      />
      <div className="bg-grey-100">
        <div className="w-full max-w-[1440px] mt-4 mb-12 mx-auto min-h-[80vh] space-y-6 px-8 md:px-14 lg:px-16 2xl:px-0 ">
          <div className="bg-white rounded-md p-8 w-full shadow-sm">
            <h2 className="text-2xl font-medium">Assesmen Matkul</h2>
          </div>
          <div className="px-8 py-4 bg-white rounded-lg shadow-lg space-y-6">
            <div className="py-4 flex items-center gap-2 rounded-xl border px-4 bg-gray-100/50">
              <Avatar name="Aryo Bimo" size="50" round={true} />
              <div className="">
                <h1 className="text-xl font-semibold">Aryo Bimo</h1>
                <p className="text-gray-500">Asesor Asesmen Asadesa desi</p>
              </div>
            </div>
            <div className="flex justify-between">
              <div className="flex gap-2 items-center">
                <MdTimer className="text-warning-base" />
                <p className="text-warning-base">12 Juli 2024</p>
              </div>
              <div className="bg-warning-base text-white px-6 py-1 rounded-xl text-sm">
                Belum Mengumpulkan
              </div>
            </div>
            <div className="rounded-xl py-4 px-8 border space-y-6">
              <div className="space-y-1">
                <h1 className="text-xl font-medium">Deskripsi</h1>
                <p className="text-gray-600">
                  Resolusi Konflik di Tempat Kerja Dalam tim kerja Anda, terjadi
                  konflik antara dua anggota tim, yaitu Alex dan Dana. Alex
                  merasa bahwa Dana tidak memberikan kontribusi yang cukup dan
                  merasa frustasi.
                </p>
              </div>
              <div className="">
                <p className="text-gray-600">
                  Berikut merupakan link pertemuan Asesmen via zoom:
                </p>
                <Link href="#" className="text-blue-500 hover:underline">
                  https://zoom.com/aiuodw3g3t2
                </Link>
              </div>
            </div>
            <div className="rounded-xl py-4 px-8 border space-y-2">
              <h2 className="text-xl font-medium">
                Aturan pengumpulan tugas Asesmen
              </h2>
              <ol className="list-decimal list-inside text-gray-600">
                <li>
                  Tugas Asesmen diunggah dalam bentuk link rekaman di YouTube.
                </li>
                <li>Perhatikan Deadline pengumpulan tugas.</li>
                <li>Cek kembali penamaan file dan link dengan benar.</li>
                <li>
                  Link Video yang dikumpulkan adalah video pada saat anda
                  menjadi main role.
                </li>
              </ol>
            </div>

            <h2 className="text-xl font-medium">Form Pengumpulan Asesmen</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4 space-y-2">
                <label className="block text-gray-700">
                  Nama yang mengumpulkan:
                </label>
                <input
                  type="text"
                  value="John Doe"
                  disabled
                  className="w-full px-4 py-2 border rounded-md"
                />
              </div>

              <div className="mb-4 space-y-2">
                <label className="block text-gray-700">
                  Upload File Penugasan Asesmen (Optional)
                </label>
                <label htmlFor="file-input" className="sr-only">
                  Choose file
                </label>
                <input
                  type="file"
                  name="file-input"
                  id="file-input"
                  className="block w-full border border-gray-200 shadow-sm rounded-lg text-sm  disabled:opacity-50 disabled:pointer-events-none
    file:bg-gray-50 file:border-0
    file:me-4
    file:py-3 file:px-4
    dark:file:bg-neutral-700 dark:file:text-neutral-400"
                />
              </div>

              <div className="mb-4 space-y-2">
                <label className="block text-gray-700">
                  Link Video Asesmen
                </label>
                <input
                  type="text"
                  value={link}
                  onChange={handleLinkChange}
                  className="w-full px-4 py-2 border rounded-md"
                />
              </div>
            </form>

            <div className="mb-4">
              <h2 className="text-xl font-medium">Penilaian diri sendiri</h2>
              <div className="flex flex-col">
                <div className="overflow-x-auto">
                  <div className="inline-block w-[1440px] py-2">
                    <div className="overflow-hidden rounded-xl border border-neutral-400/70">
                      <table className="min-w-full  text-center text-sm font-light table-auto">
                        <thead className="border-b border-neutral-400/70 font-medium">
                          <tr className="bg-primary-100">
                            <th
                              scope="col"
                              rowSpan={2}
                              className="border-e border-neutral-400/70 px-6 py-4"
                            >
                              Kompetensi
                            </th>
                            <th
                              rowSpan={2}
                              scope="col"
                              className="border-e border-neutral-400/70 px-6 py-4"
                            >
                              Bobot
                            </th>
                            <th
                              scope="col"
                              colSpan={4}
                              className="border-e border-b border-neutral-400/70 px-6 py-4"
                            >
                              Kurang (1 - 4)
                            </th>
                            <th
                              scope="col"
                              colSpan={2}
                              className="border-e border-b border-neutral-400/70 px-6 py-4"
                            >
                              Cukup (5 - 6)
                            </th>
                            <th
                              scope="col"
                              colSpan={2}
                              className="border-e border-b border-neutral-400/70 px-6 py-4"
                            >
                              Baik (7 - 8)
                            </th>
                            <th
                              scope="col"
                              colSpan={2}
                              className="border-e border-b border-neutral-400/70 px-6 py-4"
                            >
                              Sangat Baik (9 - 10)
                            </th>
                            <th
                              rowSpan={2}
                              scope="col"
                              className="border-e border-neutral-400/70 px-6 py-4"
                            >
                              Bobot x Nilai
                            </th>
                            <th
                              rowSpan={2}
                              scope="col"
                              className="border-e border-neutral-400/70 px-6 py-4"
                            >
                              Kelemahan Ybs, Rekomendasi Perbaikan
                            </th>
                          </tr>
                          <tr>
                            <th
                              scope="col"
                              className={`border-e border-neutral-400/70 px-6 py-4 cursor-pointer transition ${
                                score === 1
                                  ? 'bg-primary-300'
                                  : ' hover:bg-gray-100 '
                              }`}
                              onClick={() => setScore(1)}
                            >
                              1
                            </th>
                            <th
                              scope="col"
                              className={`border-e border-neutral-400/70 px-6 py-4 cursor-pointer transition ${
                                score === 2
                                  ? 'bg-primary-300'
                                  : ' hover:bg-gray-100 '
                              }`}
                              onClick={() => setScore(2)}
                            >
                              2
                            </th>
                            <th
                              scope="col"
                              className={`border-e border-neutral-400/70 px-6 py-4 cursor-pointer transition ${
                                score === 3
                                  ? 'bg-primary-300'
                                  : ' hover:bg-gray-100 '
                              }`}
                              onClick={() => setScore(3)}
                            >
                              3
                            </th>
                            <th
                              scope="col"
                              className={`border-e border-neutral-400/70 px-6 py-4 cursor-pointer transition ${
                                score === 4
                                  ? 'bg-primary-300'
                                  : ' hover:bg-gray-100 '
                              }`}
                              onClick={() => setScore(4)}
                            >
                              4
                            </th>
                            <th
                              scope="col"
                              className={`border-e border-neutral-400/70 px-6 py-4 cursor-pointer transition ${
                                score === 5
                                  ? 'bg-primary-300'
                                  : ' hover:bg-gray-100 '
                              }`}
                              onClick={() => setScore(5)}
                            >
                              5
                            </th>
                            <th
                              scope="col"
                              className={`border-e border-neutral-400/70 px-6 py-4 cursor-pointer transition ${
                                score === 6
                                  ? 'bg-primary-300'
                                  : ' hover:bg-gray-100 '
                              }`}
                              onClick={() => setScore(6)}
                            >
                              6
                            </th>
                            <th
                              scope="col"
                              className={`border-e border-neutral-400/70 px-6 py-4 cursor-pointer transition ${
                                score === 7
                                  ? 'bg-primary-300'
                                  : ' hover:bg-gray-100 '
                              }`}
                              onClick={() => setScore(7)}
                            >
                              7
                            </th>
                            <th
                              scope="col"
                              className={`border-e border-neutral-400/70 px-6 py-4 cursor-pointer transition ${
                                score === 8
                                  ? 'bg-primary-300'
                                  : ' hover:bg-gray-100 '
                              }`}
                              onClick={() => setScore(8)}
                            >
                              8
                            </th>
                            <th
                              scope="col"
                              className={`border-e border-neutral-400/70 px-6 py-4 cursor-pointer transition ${
                                score === 9
                                  ? 'bg-primary-300'
                                  : ' hover:bg-gray-100 '
                              }`}
                              onClick={() => setScore(9)}
                            >
                              9
                            </th>
                            <th
                              scope="col"
                              className={`border-e border-neutral-400/70 px-6 py-4 cursor-pointer transition ${
                                score === 10
                                  ? 'bg-primary-300'
                                  : ' hover:bg-gray-100 '
                              }`}
                              onClick={() => setScore(10)}
                            >
                              10
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-neutral-400/70">
                            <td className="border-e border-neutral-400/70 px-6 py-4 w-[30%]">
                              Kemampuan untuk mendengarkan dengan cermat dan
                              menunjukkan pemahaman melalui umpan balik
                              non-verbal dan verbal.
                            </td>
                            <td className="border-e border-neutral-400/70 px-6 py-4 w-[2%]">
                              30%
                            </td>
                            <td
                              colSpan={2}
                              className="border-e border-neutral-400/70 px-6 py-4 w-[15%]"
                            >
                              Tidak mendengarkan
                            </td>
                            <td
                              colSpan={2}
                              className="border-e border-neutral-400/70 px-6 py-4 w-[15%]"
                            >
                              Mendengarkan sebagian kecil waktu
                            </td>
                            <td
                              colSpan={2}
                              className="border-e border-neutral-400/70 px-6 py-4 w-[15%]"
                            >
                              Mendengarkan sebagian besar waktu
                            </td>
                            <td
                              colSpan={2}
                              className="border-e border-neutral-400/70 px-6 py-4 w-[15%]"
                            >
                              Mendengarkan hampir semua waktu
                            </td>
                            <td
                              colSpan={2}
                              className="border-e border-neutral-400/70 px-6 py-4 w-[15%]"
                            >
                              Mendengarkan secara penuh dan aktif
                            </td>
                            <td className="border-e border-neutral-400/70 px-6 py-4 w-[2%]">
                              5
                            </td>
                            <td className="w-[15%]">
                              {/* make text area */}
                              <textarea
                                className="w-full p-2 border rounded-md"
                                rows={5}
                                placeholder="Kelemahan Ybs, Rekomendasi Perbaikan"
                              ></textarea>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="px-4 py-2 font-medium text-white bg-blue-500 rounded-md hover:bg-blue-700"
            >
              Kumpulkan
            </button>
          </div>
        </div>
      </div>
    </BaseLayout>
  );
}
