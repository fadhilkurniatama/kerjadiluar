import Link from 'next/link';
import Avatar from 'react-avatar';
import { MdTimer } from 'react-icons/md';

export default function SectionDetail() {
  return (
    <>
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
            konflik antara dua anggota tim, yaitu Alex dan Dana. Alex merasa
            bahwa Dana tidak memberikan kontribusi yang cukup dan merasa
            frustasi.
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
          <li>Tugas Asesmen diunggah dalam bentuk link rekaman di YouTube.</li>
          <li>Perhatikan Deadline pengumpulan tugas.</li>
          <li>Cek kembali penamaan file dan link dengan benar.</li>
          <li>
            Link Video yang dikumpulkan adalah video pada saat anda menjadi main
            role.
          </li>
        </ol>
      </div>

      <h2 className="text-xl font-medium">Form Pengumpulan Asesmen</h2>
      <form>
        <div className="mb-4 space-y-2">
          <label className="block text-gray-700">Nama yang mengumpulkan:</label>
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
          <label className="block text-gray-700">Link Video Asesmen</label>
          <input type="text" className="w-full px-4 py-2 border rounded-md" />
        </div>
      </form>
    </>
  );
}
