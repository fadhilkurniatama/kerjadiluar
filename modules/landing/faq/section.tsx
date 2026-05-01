import { Disclosure } from '@headlessui/react';
import { RiArrowDownSLine } from 'react-icons/ri';
import { useQuery } from '@tanstack/react-query';
import { api } from '../../../config/api/apiConfig';
import { faqData as staticFaqData } from './constant';

export const FaqSection = () => {
  const { data: response } = useQuery({
    queryKey: ['faq-landing'],
    queryFn: async () => {
      const res = await api.get('/konten/faq');
      return res.data;
    },
  });

  const items: Array<{ question: string; answer: string }> =
    response?.data?.length > 0
      ? response.data.map((item: any) => ({ question: item.title, answer: item.description ?? '' }))
      : staticFaqData;

  return (
    <section className="flex flex-col items-center w-full pb-8" id="faq">
      <div className="py-8 flex flex-col items-center">
        <h1 className="font-bold text-3xl text-center text-slate-800 dark:text-white">
          Paling Sering Ditanyakan
        </h1>
      </div>

      <div className="lg:px-16 px-8 md:px-8 md:w-3/4">
        {items.length > 0 ? (
          items.map((item, index) => (
            <div key={index} className="my-2">
              <Disclosure>
                {({ open }) => (
                  <>
                    <Disclosure.Button className="flex w-full justify-between bg-transparent p-4 text-sm md:text-base text-black border-b-2 border-black/20 font-bold">
                      <span className="text-left">{item.question}</span>
                      <RiArrowDownSLine
                        className={`${open ? 'rotate-180 transform' : ''} h-5 w-8 text-black`}
                      />
                    </Disclosure.Button>
                    <Disclosure.Panel className="px-4 pb-2 pt-4 text-sm md:text-base text-black">
                      {/* Content is admin-controlled, not user-generated */}
                      <p dangerouslySetInnerHTML={{ __html: item.answer }} />
                    </Disclosure.Panel>
                  </>
                )}
              </Disclosure>
            </div>
          ))
        ) : (
          <p>Tidak Ada Data</p>
        )}
      </div>
    </section>
  );
};
