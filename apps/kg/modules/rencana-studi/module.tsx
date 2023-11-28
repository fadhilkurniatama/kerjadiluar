'use client';
import React from 'react';
// import DiscussionHero from './hero';
// import { DiscussionContent } from './content';
import FooterCredit from '../../components/footer/footer-credit/footer-credit';
import Filter from './filter';
import { AiOutlineSearch } from 'react-icons/ai';
import { Button } from '@kampus-gratis/components/atoms';
import { StudiCard } from './StudiCard';
import { useGetAllSubject } from '../../hooks/rencana-studi/hooks';
import { TSubject } from '../../types/rencana-studi';

export const RencanaStudiModule = () => {
  const { data } = useGetAllSubject();
  console.log(data);
  return (
    <div className="py-2 px-6 md:px-14 lg:px-16 bg-neutral-50 min-h-[calc(100vh-193px)] w-full overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        <main className="flex w-full min-h-screen gap-5">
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
                    />
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                      <AiOutlineSearch size={20} />
                    </div>
                  </div>
                </section>
                <Button
                  className="p-3 bg-primary-500 text-white rounded-md"
                  type="button"
                >
                  <AiOutlineSearch size={20} />
                </Button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mt-8">
                {data?.data?.map((item: TSubject) => (
                  <StudiCard key={item.major_id} subject={item} />
                ))}
              </div>
              {/* <div className='w-full px-1'>
              {filteredData.map((item: TRencanaPelatihan) => (
                <section className='mt-5' key={item.id}>
                  <div className='flex justify-between items-center mb-5'>
                    <Link
                      className='text-2xl flex gap-2 items-center'
                      href='/rencana-pelatihan'
                    >
                      <FaArrowLeftLong size={15} />
                      {item.category}
                    </Link>
                  </div>
                  <div className='grid grid-cols-3 gap-2 mt-4'>
                    <CardPelatihan data={item.data} />
                  </div>
                </section>
              ))}
            </div> */}
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};
