'use client';

import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { useState } from 'react';
import { FaCircleInfo } from 'react-icons/fa6';
import { BaseLayout } from '../../components';
import { TesKepemimpinanBreadcrumb } from './constant';
import FeatureCard from './common/feature-card';
// import Image from 'next/image';
// import HeroBg2 from './image/hero2.png';

export default function TesKepemimpinanModule() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <BaseLayout>
      <BreadCrumb items={TesKepemimpinanBreadcrumb} bgColor="bg-grey-100" />
      <div className="bg-grey-100">
        <div className="w-full max-w-[1440px] mt-4 mb-12 mx-auto min-h-[80vh] space-y-4 px-8 md:px-14 lg:px-16 2xl:px-0 ">
          <div className="bg-[#106FA4] text-white rounded-md p-8 w-full shadow-sm flex flex-col lg:flex-row items-center lg:items-start justify-between">
            {/* Teks di kiri */}
            <div className="lg:w-2/3">
              <h2 className="text-2xl font-bold">Tes Kepemimpinan</h2>
              <p className="text-md font-semibold mt-6">
                Pilih program yang ingin Anda lakukan!
              </p>
            </div>

            {/* Gambar di kanan */}
            {/* <div className="lg:w-1/3 flex justify-end">
              <Image
                src={HeroBg2}
                alt="hero-background"
                priority
                quality={100}
                className="max-w-full h-auto object-contain"
              />
            </div> */}
          </div>
          <div className="bg-white rounded-md p-8 w-full shadow-sm space-y-4">
            <div className="bg-blue-50 rounded-md p-4 w-full text-primary-500 relative">
              <h3 className="text-lg font-bold flex items-center gap-2">
                Tes Kepemimpinan
                <span>
                  <FaCircleInfo
                    className="inline-block text-primary-500 cursor-pointer hover:text-blue-base/80"
                    onClick={() => setIsOpen(!isOpen)}
                  />
                </span>
              </h3>
              <p className="mt-1">Lihat detail tentang Tes Kepemimpinan</p>
            </div>
            <div className="flex gap-4 flex-col md:flex-row">
              <FeatureCard
                src={'/images/tes-kepemimpinan/osis.png'}
                alt="OSIS"
                title="OSIS"
                text="Tes Kepemimpinan OSIS yang dirancang untuk menggali karakter, visi, dan kemampuan Anda dalam memimpin."
                buttonText="Mulai Tes"
                // href="/roleplay-dan-assesmen/roleplay"
                href="/tes-kepemimpinan/osis"
              />
              <FeatureCard
                src={'/images/tes-kepemimpinan/pramuka.png'}
                alt="Pramuka"
                title="Pramuka"
                text="Tes Kepemimpinan Pramuka akan membantu Anda memahami bagaimana cara memimpin, bekerja sama, dan mengambil keputusan dalam kegiatan Pramuka."
                buttonText="Mulai Tes"
                href="/roleplay-dan-assesmen/assesmen"
              />
            </div>
          </div>
        </div>
      </div>
    </BaseLayout>
  );
}
