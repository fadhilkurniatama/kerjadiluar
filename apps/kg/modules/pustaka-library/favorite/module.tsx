'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import Image from 'next/image';
import SearchIcon from '../../../public/icons/pustaka-library/search.png';
import { Bookmark, BookmarkCheck } from 'lucide-react';
import { dummyContent, contentCategories, yearsContent } from '../constant';

const FavoritePustakaLibraryModule: React.FC = () => {
  const { status } = useSession();
  const router = useRouter();
  const pathname = usePathname();

  const [searchTitle, setSearchTitle] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedYear, setSelectedYear] = useState('');
  const [filteredContent, setFilteredContent] = useState(dummyContent);
  const [bookmarkedItems, setBookmarkedItems] = useState<string[]>([]);

  useEffect(() => {
    if (status !== 'authenticated') {
      router.push(`/auth/login?callbackUrl=${encodeURIComponent(pathname)}`);
    }
  }, [status, router, pathname]);

  useEffect(() => {
    const storedBookmarks = localStorage.getItem('bookmarks');
    if (storedBookmarks) {
      const parsedBookmarks: string[] = JSON.parse(storedBookmarks);
      setBookmarkedItems(parsedBookmarks);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('bookmarks', JSON.stringify(bookmarkedItems));
  }, [bookmarkedItems]);

  useEffect(() => {
    let newContent = dummyContent.filter((item) =>
      bookmarkedItems.includes(String(item.id))
    );

    if (selectedCategory !== 'Semua') {
      newContent = newContent.filter(
        (item) => item.category === selectedCategory
      );
    }

    if (selectedYear) {
      newContent = newContent.filter(
        (item) => item.yearPublished.toString() === selectedYear
      );
    }

    if (searchTitle.trim() !== '') {
      newContent = newContent.filter((item) =>
        item.title.toLowerCase().includes(searchTitle.toLowerCase())
      );
    }

    setFilteredContent(newContent);
  }, [searchTitle, selectedCategory, selectedYear, bookmarkedItems]);

  const handleBookmarkToggle = (id: string | number) => {
    setBookmarkedItems((prevBookmarks) =>
      prevBookmarks.includes(String(id))
        ? prevBookmarks.filter((item) => item !== String(id))
        : [...prevBookmarks, String(id)]
    );
  };

  return (
    <div className="py-2 px-4 md:px-14 lg:px-16 bg-white min-h-[calc(100vh-193px)] w-full">
      <div className="!max-w-[1440px] mx-auto">
        <div className="flex flex-col gap-5 w-full">
          <section className="bg-white h-full p-8 rounded-lg mt-8">
            <div className="flex flex-col gap-2 items-center">
              <h1 className="text-5xl text-center font-bold text-blue-base">
                Selamat Datang di
                <span className="text-orange-base"> Koleksi-Ku</span>
              </h1>
            </div>
            <p className="text-md font-semibold mt-6 text-center text-blue-base">
              Temukan favorit Anda di sini! Jelajahi kembali jurnal dan e-book
              yang telah Anda tandai untuk
              <span className="text-orange-base">
                {' '}
                inspirasi dan pembelajaran lebih lanjut!
              </span>
            </p>
          </section>

          {/* Search Bar */}
          <section className="bg-[#F5F5F5] dark:bg-[#222529] h-[56px] my-5 rounded-[8px] text-black">
            <div className="flex gap-3 py-3 items-center px-4">
              <Image src={SearchIcon} alt="Search" width={28} height={28} />
              <input
                type="text"
                className="bg-transparent w-full focus:outline-none text-black dark:text-white"
                placeholder="Cari Judul"
                value={searchTitle}
                onChange={(e) => setSearchTitle(e.target.value)}
              />
            </div>
          </section>

          {/* Navigasi antara "Pustaka Library" dan "Koleksi-Ku" */}
          <section className="px-6 md:px-14 2xl:px-0">
            <div className="flex justify-center gap-x-6">
              <div className="text-center">
                <Link
                  href="/pustaka-library"
                  className="text-gray text-[16px] font-semibold"
                >
                  Perpustakan
                </Link>
              </div>
              <div className="text-center">
                <Link
                  href="/pustaka-library/favorite"
                  className="text-[#106FA4] text-[16px] font-semibold"
                >
                  Koleksi-Ku
                </Link>
                <span className="h-[2px] w-full bg-[#106FA4] block rounded-md mt-2 mb-10 mx-auto"></span>
              </div>
            </div>
          </section>

          {/* Filter Section */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <aside className="col-span-1 bg-white p-6 rounded-lg border border-gray-200 shadow-sm top-20 h-fit">
              <h2 className="text-lg font-bold text-gray-700 mb-3">
                Jenis Konten
              </h2>
              <hr className="border-gray-300 mb-4" />
              <div className="flex flex-col gap-2">
                {contentCategories.map((category) => (
                  <button
                    key={category}
                    className={`w-full py-2 px-4 rounded-md font-semibold border transition-all ${
                      selectedCategory === category
                        ? 'bg-blue-100 text-blue-600 border-blue-600'
                        : 'border-gray-300 hover:opacity-75'
                    }`}
                    onClick={() =>
                      setSelectedCategory(
                        category === selectedCategory ? 'Semua' : category
                      )
                    }
                  >
                    {category}
                  </button>
                ))}
              </div>
              <h2 className="text-lg font-bold text-gray-700 mt-6 mb-3">
                Tahun
              </h2>
              <hr className="border-gray-300 mb-4" />
              <div className="flex flex-col gap-2">
                {yearsContent.map((year) => (
                  <button
                    key={year}
                    className={`w-full py-2 px-4 rounded-md font-semibold border transition-all ${
                      selectedYear === year
                        ? 'bg-blue-100 text-blue-600 border-blue-600'
                        : 'border-gray-300 hover:opacity-75'
                    }`}
                    onClick={() =>
                      setSelectedYear(year === selectedYear ? '' : year)
                    }
                  >
                    {year}
                  </button>
                ))}
              </div>
            </aside>

            {/* Main Content */}
            <main className="col-span-1 md:col-span-3 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              {filteredContent.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {filteredContent.map((content) => (
                    <div
                      key={content.id}
                      className="bg-white rounded-lg shadow-md border p-3 flex flex-col"
                    >
                      <Link
                        href={`/pustaka-library/detail-pustaka-library/${content.slug}`}
                        target="_blank"
                      >
                        <Image
                          src={content.thumbnail}
                          width={200}
                          height={250}
                          className="rounded-md cursor-pointer w-full h-auto"
                          alt={content.title}
                        />
                      </Link>
                      <h3 className="font-bold mt-2 truncate">
                        {content.title}
                      </h3>
                      <hr className="border-gray-300 my-3" />
                      <p className="text-sm text-gray-600 truncate">
                        {content.author}
                      </p>
                      <p className="text-sm text-gray-600 truncate">
                        {content.publicationDate}
                      </p>
                      <p className="w-fit inline-block text-xs font-semibold text-blue-600 bg-blue-100 px-2 py-1 mt-1 rounded">
                        {content.category}
                      </p>
                      <hr className="border-gray-300 my-3" />
                      <div className="flex justify-between items-center mt-2">
                        <Link
                          href={content.pdfLink}
                          className="text-blue-600 text-sm font-semibold bg-blue-100 px-2 py-1 rounded"
                          target="_blank"
                        >
                          PDF
                        </Link>
                        <button
                          onClick={() => handleBookmarkToggle(content.id)}
                          className="focus:outline-none"
                        >
                          {bookmarkedItems.includes(String(content.id)) ? (
                            <BookmarkCheck
                              className="text-blue-600"
                              size={20}
                            />
                          ) : (
                            <Bookmark className="text-gray-500" size={20} />
                          )}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-gray-600">
                  Tidak ada koleksi tersimpan.
                </p>
              )}
            </main>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FavoritePustakaLibraryModule;
