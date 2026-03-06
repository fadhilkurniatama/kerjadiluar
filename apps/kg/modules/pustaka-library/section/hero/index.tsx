'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import SearchIcon from '../../../../public/icons/pustaka-library/search.png';

const RencanaStudiModule: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const query = useSearchParams();

  // State untuk search input
  const searchQuery = query.get('search') || '';
  const [searchTitle, setSearchTitle] = useState<string>(searchQuery);

  // Mengupdate URL ketika user mengetik pencarian (debounce 500ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchTitle) {
        router.replace(`${pathname}?search=${searchTitle}`);
      } else {
        router.replace(pathname);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTitle, pathname, router]);

  return (
    <div className="py-2 px-4 md:px-14 lg:px-16 bg-white min-h-[calc(100vh-193px)] w-full overflow-hidden">
      <div className="!max-w-[1440px] mx-auto">
        <div className="flex flex-col gap-5 w-full overflow-scroll scrollbar-hide">
          {/* 🏛️ Hero Section */}
          <section className="bg-white h-full p-8 rounded-lg mt-8">
            <div className="flex flex-col gap-2 items-center">
              <h1 className="text-5xl text-center font-bold text-blue-base">
                Selamat Datang di
                <span className="text-orange-base"> Perpustakaan</span>
              </h1>
            </div>
            <p className="text-md font-semibold mt-6 text-center mb-10 text-blue-base">
              Jelajahi koleksi jurnal dan artikel untuk menambah
              <span className="text-orange-base">
                {' '}
                wawasan Anda, kapan saja, di mana saja!
              </span>
            </p>
            <Image
              src="/images/pustaka-library/pustaka-library-hero.svg"
              width={1001}
              height={482}
              alt="pustaka-library-hero"
              className="max-w-[50%] md:max-w-[70%] h-auto mx-auto"
            />
          </section>

          {/* 🔎 Search Bar dengan UI dari Searchbar 2 */}
          <section className="bg-[#F5F5F5] dark:bg-[#222529] h-[56px] my-5 rounded-[8px] text-black">
            <div className="flex gap-3 py-3 items-center">
              <Image
                src={SearchIcon}
                alt="Search"
                width={28}
                height={28}
                className="ml-3"
                style={{ width: 'auto', height: 'auto' }}
              />
              <input
                type="text"
                className="bg-transparent w-full focus:outline-none text-black dark:text-white"
                placeholder="Cari Judul"
                value={searchTitle}
                onChange={(e) => setSearchTitle(e.target.value)}
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default RencanaStudiModule;
