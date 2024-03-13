import { useGetAllSubject } from '../../../hooks/rencana-studi/hooks';
import { TSubject } from '../../../types/rencana-studi';

import { Button } from '@kampus-gratis/components/atoms';
import Link from 'next/link';
import CardBootcamp from '../../bootcamp/bootcamp-card';

export default function BootcampSection() {
  const { data, isLoading } = useGetAllSubject(
    '',
    '',
    undefined,
    '',
    '',
    '',
    'GROUP',
    20
  );

  if (isLoading) return;

  return (
    <section className="w-full px-12 2xl:px-0 py-16 max-w-[1440px] mx-auto">
      <div className="" id="bootcamp">
        <div className="mb-8">
          <h2 className="text-4xl font-bold text-blue-base text-center">
            Bootcamp <span className="text-orange-base">Kampus Gratis</span>
          </h2>
          <p className="text-lg text-gray-500 text-center mt-2">
            Temukan bootcamp yang sesuai dengan minat dan kebutuhan Anda.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 relative h-[700px] overflow-hidden">
          {data?.data.map((subject: TSubject, index: number) => (
            <CardBootcamp key={index} {...subject} />
          ))}
          <div className="bg-gradient-to-t absolute w-full h-52 bottom-0 from-white"></div>
        </div>
        <div className="flex justify-center items-center mt-8">
          <Link href="/bootcamp">
            <Button
              type="button"
              className="bg-blue-base text-white font-semibold p-3 rounded-lg px-8 hover:bg-blue-base/90"
            >
              Lihat Bootcamp Lainnya
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
