'use client';

import { useEffect, useState } from 'react';
import { BaseLayout } from '@kampus-gratis/apps/kg/components';
// import DetailPustakaLibraryModule from '@kampus-gratis/apps/kg/modules/pustaka-library/detail';
import FooterCredit from '@kampus-gratis/apps/kg/components/footer/footer-credit/footer-credit';
import FavoritePustakaLibraryModule from '@kampus-gratis/apps/kg/modules/pustaka-library/favorite/module';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import {
  dummyContent,
  pustakaLibraryBreadCumbs,
} from '@kampus-gratis/apps/kg/modules/pustaka-library/constant';

const FavoritePustakaLibraryPage = () => {
  const [bookmarkedItems, setBookmarkedItems] = useState<string[]>([]);
  const [filteredContent, setFilteredContent] = useState<typeof dummyContent>(
    []
  );

  useEffect(() => {
    const storedBookmarks = localStorage.getItem('bookmarks');
    if (storedBookmarks) {
      const parsedBookmarks: string[] = JSON.parse(storedBookmarks);
      setBookmarkedItems(parsedBookmarks);

      // Filter buku favorit dari dummyContent
      const favoriteBooks = dummyContent.filter((item) =>
        parsedBookmarks.includes(String(item.id))
      );
      setFilteredContent(favoriteBooks);
    }
  }, []);

  return (
    <BaseLayout>
      <div className="w-full bg-neutral-50">
        <BreadCrumb items={pustakaLibraryBreadCumbs} bgColor="bg-gray-50" />
        <div className="max-w-[1440px] mx-auto mb-10 mt-10 sm:mt-0">
          {filteredContent.length > 0 ? (
            <FavoritePustakaLibraryModule />
          ) : (
            <p className="text-center text-gray-600 mt-6">
              Tidak ada koleksi tersimpan.
            </p>
          )}
        </div>
      </div>
      <FooterCredit />
    </BaseLayout>
  );
};

export default FavoritePustakaLibraryPage;
