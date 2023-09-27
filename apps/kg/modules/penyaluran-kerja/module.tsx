import { FC, Fragment, ReactElement, useState } from 'react';
import Image from 'next/image';
import search from './assets/search.svg';
import { MitraPenyaluranKerja } from './mitra';
import { HamburderIcon } from '../../modules/penyaluran-kerja/assets/icon/hamburger';

export const DistributionOfWorkModule: FC = (): ReactElement => {
  const [isOpen, setIsOpen] = useState(false);
  const handleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <Fragment>
      <main className="bg-neutral-50 h-full px-[20px] lg:px-[66px] py-[30px]">
        <section>
          <h1 className="text-[24px] font-bold">Penyaluran Kerja</h1>
          <div className="seacrh w-full h-[56px]  bg-neutral-200 dark:bg-[#232529] rounded-[8px] mt-[28px] flex items-center">
            <Image src={search} alt={'search'} className={'ml-[24px]'} />
            <input
              type="text"
              name=""
              id=""
              placeholder="Cari Lowongan"
              className=" bg-neutral-200 w-full focus:outline-none"
            />
            <div className="md:hidden">
              <button
                onClick={handleMenu}
                className="flex flex-col bg-blue-600  h-9 w-9  p-2 rounded-md justify-center items-center group md:hidden"
              >
                <HamburderIcon />
              </button>
            </div>
          </div>
        </section>
        <section className="flex gap-[60px]">
          <div
            className={`bg-white w-[378px] h-[800px] overflow-y-scroll rounded-md my-6 p-12 gap-3 hidden md:block ${
              isOpen ? 'md:block' : 'md:hidden'
            }`}
          >
            <h1 className="text-[18px] font-bold">Daftar Lowongan</h1>
            <p className="text-neutral-500 py-3">
              Temukan beragam informasi karir yang menarik, hanya di halaman
              ini.
            </p>
            <h1 className="text-[18px] font-bold py-4">Urut Berdasarkan</h1>
            <div className="flex gap-2">
              <button
                type="button"
                className="flex justify-center items-center w-[140px] h-[36px] bg-blue-300 border border-blue-700 text-blue-700 rounded-md"
              >
                Paling Sering
              </button>
              <button
                type="button"
                className="flex justify-center hover: items-center w-[120px] h-[36px] bg-neutral-100 border border-neutral-600 text-neutral-600 rounded-md "
              >
                Paling Baru
              </button>
            </div>
            <h1 className="text-[18px] font-bold py-6">Tipe Pekerjaan</h1>
            <div className="flex flex-col gap-3">
              <div className="flex gap-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    value=""
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 "
                  />
                </div>
                <p>Magang</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    value=""
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 "
                  />
                </div>
                <p>Full Time</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    value=""
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 "
                  />
                </div>
                <p>Part Time</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    value=""
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 "
                  />
                </div>
                <p>Freelance</p>
              </div>
            </div>
            <h1 className="text-[18px] font-bold py-6">Kota</h1>
            <div className="flex flex-col gap-3">
              <div className="flex gap-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    value=""
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 "
                  />
                </div>
                <p>Jakarta, Indonesia</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    value=""
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 "
                  />
                </div>
                <p>Tangerang, indonesia</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    value=""
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 "
                  />
                </div>
                <p>Yogyakarta, Indonesia</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    value=""
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 "
                  />
                </div>
                <p>Bandung, Idonesia</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    value=""
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 "
                  />
                </div>
                <p>Surabaya, Idonesia</p>
              </div>
            </div>
            <h1 className="text-[18px] font-bold py-6">Pengalaman</h1>
            <div className="flex flex-col gap-3">
              <div className="flex gap-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    value=""
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 "
                  />
                </div>
                <p>Kurang Dari Setahun</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    value=""
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 "
                  />
                </div>
                <p>1 - 3 Tahun</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    value=""
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 "
                  />
                </div>
                <p>3 - 5 Tahun</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    value=""
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 "
                  />
                </div>
                <p>5 - 10 Tahun</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    value=""
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 "
                  />
                </div>
                <p>Lebih dari 10 Tahun</p>
              </div>
            </div>
            <h1 className="text-[18px] font-bold py-6">Kategori Pekerjaan</h1>
            <div className="flex flex-col gap-3">
              <div className="flex gap-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    value=""
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 "
                  />
                </div>
                <p>Business Development / Sales</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    value=""
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 "
                  />
                </div>
                <p>Marketing</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    value=""
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 "
                  />
                </div>
                <p>Software Engineer</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    value=""
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 "
                  />
                </div>
                <p>Designer</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    value=""
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 "
                  />
                </div>
                <p>Lainnya</p>
              </div>
            </div>
          </div>
          <div className="w-full gap-[28px]">
            <MitraPenyaluranKerja />
          </div>
        </section>
      </main>
    </Fragment>
  );
};
