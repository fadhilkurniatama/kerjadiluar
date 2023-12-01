import { Disclosure } from '@headlessui/react';
import React, { FC } from 'react';

import { RiArrowUpSLine } from 'react-icons/ri';

const DeskripsiSection: FC<any> = ({ data }) => {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2 border-b-2 border-gray-200 pb-6">
        <h2 className="text-2xl font-bold">Tentang Mata Kuliah</h2>
        <p className="text-justify text-gray-500">{data?.description}</p>
      </div>
      <div className="flex flex-col gap-3 border-b-2 border-gray-200 pb-6 ">
        <h2 className="text-2xl font-bold">Detail Mata Kuliah</h2>
        <div className="flex gap-3 md:gap-10 pt-1">
          <span>
            <p className="font-medium md:font-normal text-sm md:text-base">
              Prodi
            </p>
            <p className="font-medium md:font-normal text-sm md:text-base">
              Semester
            </p>
            <p className="font-medium md:font-normal text-sm md:text-base">
              Jenis
            </p>
            <p className="font-medium md:font-normal text-sm md:text-base">
              Total SKS
            </p>
            <p className="font-medium md:font-normal text-sm md:text-base">
              Persentase Penilaian
            </p>
          </span>
          <span>
            <p className="text-gray-500 text-sm md:text-base">
              : {data?.detail.major_name}
            </p>
            <p className="text-gray-500 text-sm md:text-base">
              : {data?.detail.semester}
            </p>
            <p className="text-gray-500 text-sm md:text-base">
              : {data?.detail.type}
            </p>
            <p className="text-gray-500 text-sm md:text-base">
              : {data?.detail.credit} SKS
            </p>
            <p className="text-gray-500 text-sm md:text-base">
              : {data?.detail.indicator}
            </p>
          </span>
        </div>
      </div>
      <div className="my-3">
        <Disclosure>
          {({ open }) => (
            <>
              <Disclosure.Button className="flex w-full justify-between rounded-t-lg bg-primary-100 p-4 text-left text-sm font-medium text-primary-900 border border-primary-200">
                <span className="font-semibold">Tujuan</span>
                <RiArrowUpSLine
                  className={`${
                    open ? 'rotate-180 transform' : ''
                  } h-5 w-5 text-primary-800`}
                />
              </Disclosure.Button>
              <Disclosure.Panel className="px-4 pb-2 pt-4 text-sm text-gray-500 border border-primary-200">
                {data?.goals}
              </Disclosure.Panel>
            </>
          )}
        </Disclosure>
        <Disclosure>
          {({ open }) => (
            <>
              <Disclosure.Button className="flex w-full justify-between bg-primary-100 p-4 text-left text-sm font-medium text-primary-900 border border-primary-200">
                <span className="font-semibold">
                  Output (Portofolio Penugasan)
                </span>
                <RiArrowUpSLine
                  className={`${
                    open ? 'rotate-180 transform' : ''
                  } h-5 w-5 text-primary-800`}
                />
              </Disclosure.Button>
              <Disclosure.Panel className="px-4 pb-2 pt-4 text-sm text-gray-500 border border-primary-200">
                {data?.outputs}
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
                <span className="font-semibold">Kriteria Kelulusan</span>
                <RiArrowUpSLine
                  className={`${
                    open ? 'rotate-180 transform' : ''
                  } h-5 w-5 text-primary-800`}
                />
              </Disclosure.Button>
              <Disclosure.Panel className="px-4 pb-2 pt-4 rounded-b-lg text-sm text-gray-500 border border-primary-200">
                {data?.criterias}
              </Disclosure.Panel>
            </>
          )}
        </Disclosure>
      </div>
    </div>
  );
};

export default DeskripsiSection;
