import { Disclosure } from '@headlessui/react';
import { Accordion } from '@kampus-gratis/components/molecules';
import React from 'react';

import { RiArrowUpSLine } from 'react-icons/ri';

const DeskripsiSection = () => {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2 border-b-2 border-gray-200 pb-6">
        <h2 className="text-2xl font-bold">Tentang Pelatihan</h2>
        <p className="text-justify text-gray-500">
          Pelatihan Keterampilan Komunikasi adalah program pendidikan yang
          dirancang untuk membantu peserta mengembangkan kemampuan komunikasi
          mereka. Program ini bertujuan untuk meningkatkan kemampuan berbicara,
          mendengarkan, dan berinteraksi secara efektif dalam berbagai situasi.
        </p>
      </div>
      <div className="flex flex-col gap-3 border-b-2 border-gray-200 pb-6 ">
        <h2 className="text-2xl font-bold">Detail Mata Kuliah</h2>
        <div className="w-[40%] flex flex-col gap-3 ">
          <span className="flex justify-between">
            <p className="font-semibold">Prodi</p>
            <p className="text-gray-500">: Sistem Informasi</p>
          </span>
          <span className="flex justify-between">
            <p className="font-semibold">Semester</p>
            <p className="text-gray-500">: Sistem Informasi</p>
          </span>
          <span className="flex justify-between">
            <p className="font-semibold">Jenis</p>
            <p className="text-gray-500">: Sistem Informasi</p>
          </span>
          <span className="flex justify-between">
            <p className="font-semibold">Total SKS</p>
            <p className="text-gray-500">: Sistem Informasi</p>
          </span>
          <span className="flex justify-between">
            <p className="font-semibold">Persentase Penilaian</p>
            <p className="text-gray-500">: Sistem Informasi</p>
          </span>
        </div>
      </div>
      <div className="my-3">
        <Disclosure>
          {({ open }) => (
            <>
              <Disclosure.Button className="flex w-full justify-between rounded-t-lg bg-primary-100 p-4 text-left text-sm font-medium text-primary-900 border border-primary-200">
                <span>Tujuan</span>
                <RiArrowUpSLine
                  className={`${
                    open ? 'rotate-180 transform' : ''
                  } h-5 w-5 text-primary-800`}
                />
              </Disclosure.Button>
              <Disclosure.Panel className="px-4 pb-2 pt-4 text-sm text-gray-500 border border-primary-200">
                awdawdawd
              </Disclosure.Panel>
            </>
          )}
        </Disclosure>
        <Disclosure>
          {({ open }) => (
            <>
              <Disclosure.Button className="flex w-full justify-between bg-primary-100 p-4 text-left text-sm font-medium text-primary-900 border border-primary-200">
                <span>Output (Portofolio Penugasan)</span>
                <RiArrowUpSLine
                  className={`${
                    open ? 'rotate-180 transform' : ''
                  } h-5 w-5 text-primary-800`}
                />
              </Disclosure.Button>
              <Disclosure.Panel className="px-4 pb-2 pt-4 text-sm text-gray-500 border border-primary-200">
                No.
              </Disclosure.Panel>
            </>
          )}
        </Disclosure>
        <Disclosure>
          {({ open }) => (
            <>
              <Disclosure.Button
                className={`flex w-full justify-between ${
                  open ? 'rounded-none' : 'rounded-b-lg'
                } bg-primary-100 p-4 text-left text-sm font-medium text-primary-900 border border-primary-200`}
              >
                <span>Kriteria Kelulusan</span>
                <RiArrowUpSLine
                  className={`${
                    open ? 'rotate-180 transform' : ''
                  } h-5 w-5 text-primary-800`}
                />
              </Disclosure.Button>
              <Disclosure.Panel className="px-4 pb-2 pt-4 rounded-b-lg text-sm text-gray-500 border border-primary-200">
                No.
              </Disclosure.Panel>
            </>
          )}
        </Disclosure>
      </div>
    </div>
  );
};

export default DeskripsiSection;
