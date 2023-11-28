import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { FaArrowRightLong, FaUsers } from 'react-icons/fa6';

import ImageDetail from '../../img/detail-pelatihan.png';
import { FaBookReader } from 'react-icons/fa';

const SideSectionDetail = () => {
    const HASTAG = [
        '#Terbaru',
        '#TingkatLanjut',
        '#UI/UXDesigner',
        '#GraphicDesigner',
        '#Dasar',
        '#Menengah',
        '#Terpopuler',
      ];
  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center gap-2">
        <h2 className="text-xl font-medium">Pelatihan Lainnya</h2>
        <Link
          href={'/rencana-studi'}
          className="flex gap-3 items-center text-primary-500"
        >
          {' '}
          <p className="leading-none">Selengkapnya</p>
          <FaArrowRightLong />
        </Link>
      </div>
      <div className="my-3">
        <div className="flex w-full bg-white rounded-lg shadow-md">
          <div className="w-1/3">
            <Image
              src={ImageDetail}
              alt="matakuliah"
              width={50}
              height={50}
              className="object-cover h-full w-full rounded-tl-lg rounded-bl-lg"
            />
          </div>
          <div className="w-2/3">
            <div className="w-full p-3">
              <div className="flex flex-col gap-2">
                <h3 className="text-lg font-semibold">
                  Graphic Designer Untuk Kita
                </h3>
                <div className='flex flex-col gap-1'>
                  <p className="text-sm text-gray-500">091284012</p>
                  <p className="text-sm text-gray-500">Bisnis Keberlanjutan</p>
                </div>
                <div className="flex gap-5">
                  <span className="flex items-center gap-2">
                    <FaUsers className="text-primary-600" />
                    <p>2</p>
                  </span>
                  <span className="flex items-center gap-2">
                    <FaBookReader className="text-green-600" />
                    <p>Sem 2</p>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SideSectionDetail;
