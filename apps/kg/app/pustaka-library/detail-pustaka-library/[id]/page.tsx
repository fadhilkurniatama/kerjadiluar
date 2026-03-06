'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { BaseLayout } from '@kampus-gratis/apps/kg/components';
import DetailPustakaLibraryModule from '@kampus-gratis/apps/kg/modules/pustaka-library/detail';
import FooterCredit from '@kampus-gratis/apps/kg/components/footer/footer-credit/footer-credit';
import { dummyContent } from '@kampus-gratis/apps/kg/modules/pustaka-library/constant';

const DetailPustakaLibraryPage = () => {
  const { id } = useParams(); // Ambil ID dari URL
  const bookId = Array.isArray(id) ? id[0] : id;

  // State untuk menyimpan judul buku
  const [pageTitle, setPageTitle] = useState('Pustaka Library');

  useEffect(() => {
    if (bookId) {
      // Cari buku berdasarkan slug
      const book = dummyContent.find((item) => item.slug === bookId);

      if (book) {
        setPageTitle(book.title);
        document.title = `${book.title} | PKBM`;
      } else {
        setPageTitle('Buku Tidak Ditemukan');
        document.title = 'Buku Tidak Ditemukan - Pustaka Library';
      }
    }
  }, [bookId]);

  if (!id) {
    return <p>Loading...</p>; // Bisa juga redirect ke 404 jika perlu
  }

  return (
    <BaseLayout>
      <div className="w-full bg-neutral-50">
        <div className="max-w-[1440px] mx-auto mb-10 mt-10 sm:mt-0">
          <DetailPustakaLibraryModule id={bookId} />
          {/* Kirim ID ke komponen */}
        </div>
      </div>
      <FooterCredit />
    </BaseLayout>
  );
};

export default DetailPustakaLibraryPage;
