'use client';

import { FC, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Tab } from '@headlessui/react';
import { BreadCrumb, LoadingSpinner } from '@kampus-gratis/components/atoms';
import { dummyContent } from '../constant';
import Link from 'next/link';
import { Bookmark, File } from 'lucide-react';
import SideSectionDetail from './section/side';

interface DetailProps {
  id: string; // ID dari URL akan berupa string
}

const DetailPustakaLibraryModule: FC<DetailProps> = ({ id }) => {
  const router = useRouter();
  const [detailLibrary, setDetailLibrary] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [active, setActive] = useState('deskripsi');

  useEffect(() => {
    if (!dummyContent.length) return;

    // Cari data berdasarkan slug, bukan ID
    const foundItem = dummyContent.find((item) => item.slug === id);

    if (foundItem) {
      setDetailLibrary(foundItem);
    } else {
      router.replace('/pustaka-library'); // Redirect jika tidak ditemukan
    }

    setIsLoading(false);
  }, [id, router]);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!detailLibrary) {
    return <p className="text-center text-gray-600">Data tidak ditemukan.</p>;
  }

  const detailPustakaLibraryBreadcrumb = [
    { name: 'Beranda', link: '/' },
    { name: 'Perpustakaan', link: '/pustaka-library' },
    {
      name: `${detailLibrary.title}`,
      link: `/pustaka-library/detail/${detailLibrary.id}`,
    },
  ];

  return (
    <>
      <BreadCrumb
        bgColor="bg-neutral-50"
        items={detailPustakaLibraryBreadcrumb}
      />
      <main className="py-2 px-1 md:px-7 lg:px-16 bg-neutral-50 min-h-[calc(100vh-193px)] w-full overflow-hidden">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row gap-5 max-h-max">
            <section className="w-full h-max bg-white rounded-lg p-6">
              <Image
                src={
                  detailLibrary.thumbnail ||
                  '/images/pustaka-library/orang-bingung.svg'
                }
                alt={detailLibrary.title}
                width={1000}
                height={500}
                className="object-cover rounded-lg shadow-md max-h-[500px] w-full mx-auto"
                priority
                quality={100}
              />
              <div className="flex flex-col lg:flex-row mt-10">
                <section className="w-full flex flex-col gap-1">
                  <h1 className="text-xl md:text-2xl font-semibold">
                    {detailLibrary.title}
                  </h1>
                  <p>{detailLibrary.author}</p>
                  <p>
                    {detailLibrary.publicationDate} | {detailLibrary.publisher}
                  </p>
                  <div className="flex items-center mt-2 space-x-2">
                    <Link
                      href={detailLibrary.pdfLink}
                      className="flex items-center justify-center text-blue-600 text-sm font-semibold bg-blue-100 px-2 py-1 rounded hover:opacity-80 transition-opacity md:px-3 md:py-2"
                      target="_blank"
                    >
                      <File className="mr-1" /> PDF
                    </Link>
                    {/* <Link
                      href={'/'}
                      className="flex items-center justify-center text-blue-600 text-sm font-semibold bg-blue-100 px-2 py-1 rounded hover:opacity-80 transition-opacity md:px-3 md:py-2"
                      // target="_blank"
                    >
                      <Bookmark className="mr-1" /> Tambahkan ke koleksi
                    </Link> */}
                  </div>
                </section>
              </div>

              <div className="my-3">
                <Tab.Group>
                  <Tab.List
                    as="div"
                    className="flex gap-6 px-2 mb-10 text-lg font-medium border-b-2 text-neutral-400"
                  >
                    <Tab
                      className={`${
                        active === 'deskripsi'
                          ? 'border-b-2 outline-none  border-primary-500 text-primary-500'
                          : ''
                      } py-2 px-4 cursor-pointer`}
                      onClick={() => setActive('deskripsi')}
                    >
                      Deskripsi
                    </Tab>
                    <Tab
                      className={`${
                        active === 'rincian'
                          ? 'border-b-2 outline-none  border-primary-500 text-primary-500'
                          : ''
                      } py-2 px-4 cursor-pointer`}
                      onClick={() => setActive('rincian')}
                    >
                      Rincian
                    </Tab>
                  </Tab.List>
                  <Tab.Panels>
                    <Tab.Panel>
                      <h2 className="text-2xl font-bold mb-5">Abstrak</h2>
                      <p className="text-justify text-sm md:text-base text-gray-700">
                        {detailLibrary.abstract}
                      </p>
                    </Tab.Panel>
                    <Tab.Panel>
                      <h2 className="text-2xl font-bold mb-5">
                        Rincian Jurnal
                      </h2>
                      <div className="flex gap-3 md:gap-10 pt-1">
                        <span>
                          <p className="font-medium md:font-normal text-sm md:text-base mb-1">
                            Penulis
                          </p>
                          <p className="font-medium md:font-normal text-sm md:text-base mb-1">
                            Penerbit
                          </p>
                          <p className="font-medium md:font-normal text-sm md:text-base mb-1">
                            Tahun Terbit
                          </p>
                          <p className="font-medium md:font-normal text-sm md:text-base mb-1">
                            Jumlah Halaman
                          </p>
                          <p className="font-medium md:font-normal text-sm md:text-base mb-1">
                            Format
                          </p>
                          <p className="font-medium md:font-normal text-sm md:text-base mb-1">
                            Kategori
                          </p>
                          <p className="font-medium md:font-normal text-sm md:text-base mb-1">
                            DOI
                          </p>
                        </span>
                        <span>
                          <p className="text-sm md:text-base mb-1">
                            : {detailLibrary.author}
                          </p>
                          <p className="text-sm md:text-base mb-1">
                            : {detailLibrary.publisher}
                          </p>
                          <p className="text-sm md:text-base mb-1">
                            : {detailLibrary.yearPublished}
                          </p>
                          <p className="text-sm md:text-base mb-1">
                            : {detailLibrary.totalPages}
                          </p>
                          <p className="text-sm md:text-base mb-1">: PDF</p>
                          <p className="text-sm md:text-base mb-1">: Book</p>
                          <p className="text-sm md:text-base mb-1">
                            : {detailLibrary.doi}
                          </p>
                        </span>
                      </div>
                    </Tab.Panel>
                  </Tab.Panels>
                </Tab.Group>
              </div>
            </section>
            <section className="basis-1/3 py-2 px-4">
              <SideSectionDetail currentSlug={id} />
            </section>
          </div>
        </div>
      </main>
    </>
  );
};

export default DetailPustakaLibraryModule;
