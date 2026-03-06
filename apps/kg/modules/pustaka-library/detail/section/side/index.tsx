'use client';

import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { FaArrowRightLong } from 'react-icons/fa6';
import { Bookmark } from 'lucide-react';
import { LoadingSpinner } from '@kampus-gratis/components/atoms';
import { dummyContent } from '../../../constant';

const SideSectionDetail = ({ currentSlug }: { currentSlug: string }) => {
  const [filteredPustaka, setFilteredPustaka] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);

    // Cari pustaka yang berbeda dari pustaka yang sedang dibuka
    const currentItem = dummyContent.find((item) => item.slug === currentSlug);
    if (!currentItem) return;

    const filteredItems = dummyContent
      .filter(
        (item) =>
          item.slug !== currentSlug && item.category === currentItem.category
      )
      .sort(() => 0.5 - Math.random()) // Acak urutan pustaka lain
      .slice(0, 4); // Ambil maksimal 5 pustaka

    setFilteredPustaka(filteredItems);
    setIsLoading(false);
  }, [currentSlug]);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center gap-2">
        <h2 className="text-xs lg:text-lg max-md:text-md font-medium">
          Perpustakaan Lainnya
        </h2>
        <Link
          href={'/pustaka-library'}
          className="flex gap-1 max-md:gap-2 lg:gap-3 text-xs lg:text-lg max-md:text-md items-center text-primary-500"
          target="_blank"
        >
          <p className="leading-none">Lihat Semua</p>
          <FaArrowRightLong />
        </Link>
      </div>
      <div className="my-3 flex flex-col gap-4">
        {filteredPustaka.length > 0 ? (
          filteredPustaka.map((item, i) => (
            <div key={i}>
              <Link
                href={`/pustaka-library/detail-pustaka-library/${item.slug}`}
                target="_blank"
              >
                <div className="flex flex-col lg:flex-row w-full bg-white rounded-lg shadow-md">
                  <div className="lg:w-1/3 w-full">
                    <Image
                      src={item.thumbnail}
                      alt={item.title}
                      width={1000}
                      height={1000}
                      className="object-cover lg:h-full max-h-48 w-full rounded-t-lg lg:rounded-l-lg lg:rounded-r-none"
                    />
                  </div>
                  <div className="lg:w-2/3 w-full flex items-center">
                    <div className="w-full lg:p-5 max-md:p-5 p-3">
                      <div className="flex flex-col lg:gap-2 max-md:gap-2 gap-1 items-start">
                        <h3 className="text-xs lg:text-sm font-semibold">
                          {item.title}
                        </h3>
                        <p className="text-xs lg:text-sm text-gray-500">
                          {item.author}
                        </p>
                        <div className="flex gap-3 items-center mt-2">
                          <p className="text-sm bg-blue-100 text-blue-600 px-2 py-1 rounded">
                            {item.category}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-600">
            Tidak ada pustaka lain dalam kategori ini.
          </p>
        )}
      </div>
    </div>
  );
};

export default SideSectionDetail;
