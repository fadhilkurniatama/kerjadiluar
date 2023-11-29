'use client';
import React, {
  DependencyList,
  use,
  useCallback,
  useEffect,
  useState,
} from 'react';
// import DiscussionHero from './hero';
// import { DiscussionContent } from './content';
import FooterCredit from '../../components/footer/footer-credit/footer-credit';
import Filter from './filter';
import { AiOutlineSearch } from 'react-icons/ai';
import { Button, LoadingSpinner } from '@kampus-gratis/components/atoms';
import { StudiCard } from './StudiCard';
import { useGetAllSubject } from '../../hooks/rencana-studi/hooks';
import { TSubject } from '../../types/rencana-studi';
import Pagination from '../../components/general/pagination';
import { useRouter, useSearchParams } from 'next/navigation';

export function useDebounce(
  effect: VoidFunction,
  dependencies: DependencyList,
  delay: number
): void {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const callback = useCallback(effect, dependencies);

  useEffect(() => {
    const timeout = setTimeout(callback, delay);
    return () => clearTimeout(timeout);
  }, [callback, delay]);
}

export const RencanaStudiModule = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const page = searchParams.get('page') || '1';
  const majorIdFilter = searchParams.get('filter') || '';
  console.log('majorIdFilter', majorIdFilter);
  const [option, setOption] = useState({
    major_id: majorIdFilter,
    semester: '',
    credit: '',
    level: '',
    search: '',
  });

  const { data, isLoading } = useGetAllSubject(
    option.major_id,
    option.semester,
    option.credit,
    option.level,
    option.search
  );

  const [deb, setDeb] = useState('');

  useDebounce(
    () => {
      setOption((prev) => ({ ...prev, search: deb, page: '1' }));
      router.replace(`/rencana-studi?page=1&search=${deb}`);
    },
    [deb],
    1000
  );

  useEffect(() => {
    if (majorIdFilter) {
      setOption((prev) => ({ ...prev, major_id: majorIdFilter, page: '1' }));
    } else if (majorIdFilter === '') {
      setOption((prev) => ({ ...prev, major_id: '', page: '1' }));
    }
  }, [majorIdFilter]);

  const itemsPerPage = 9;
  const totalPages = Math.ceil((data?.data?.length || 0) / itemsPerPage);
  const [currentPage, setCurrentPage] = React.useState(parseInt(page));

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  const currentPageData = data?.data?.slice(startIndex, endIndex);

  const handlePageChange = async (page: number) => {
    router.push(`/rencana-studi?page=${page}`);
    setCurrentPage(page);
  };

  return (
    <div className="py-2 px-6 md:px-14 lg:px-16 bg-neutral-50 min-h-[calc(100vh-193px)] w-full overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex w-full min-h-screen gap-5">
          <div className="basis-1/3">
            <Filter />
          </div>
          <div className="w-full flex flex-col gap-5">
            <section className="bg-white h-max rounded-lg  flex flex-col gap-1 p-8">
              <h1 className="text-[30px] font-semibold">Pilih Studimu</h1>
              <p className="text-lg text-gray-500 font-normal">
                Pilihlah Rencana Studimu
              </p>
            </section>
            <section className="bg-white h-max p-8 rounded-lg">
              <div className="w-full flex gap-4 items-center">
                <section className="w-full">
                  <div className="relative text-gray-500">
                    <input
                      type="text"
                      placeholder="Search"
                      className="pl-10 border border-gray-300 bg-gray-50 text-black w-full outline-none py-2 px-4 rounded-md"
                      value={deb}
                      onChange={(e) => setDeb(e.target.value)}
                    />
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                      <AiOutlineSearch size={20} />
                    </div>
                  </div>
                </section>
                {/* <Button
                  className="p-3 bg-primary-500 text-white rounded-md"
                  type="button"
                >
                  <AiOutlineSearch size={20} />
                </Button> */}
              </div>
              {isLoading && <LoadingSpinner />}

              <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mt-8">
                {data?.data && !isLoading ? (
                  currentPageData?.map((item: TSubject) => (
                    <StudiCard key={item.id} subject={item} />
                  ))
                ) : (
                  <p className="text-center text-gray-500">
                    Tidak ada Mata Kuliah
                  </p>
                )}
              </div>
            </section>
            <section>
              <Pagination
                onPageChange={handlePageChange}
                totalPages={totalPages}
                currentPage={currentPage}
              />
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
