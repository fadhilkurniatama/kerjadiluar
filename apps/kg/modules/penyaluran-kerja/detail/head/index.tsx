import { FC, Fragment, ReactElement } from 'react';
import { useGetJobById } from '../../../../hooks/penyalurankerja/detail/hooks';
import { useParams } from 'next/navigation';
import Image from 'next/image';

export const JobDetailModule: FC = (): ReactElement => {
  const params = useParams();
  console.log(params);
  const { id } = params;
  const { data } = useGetJobById(id);
  const jobData = data?.data;
  console.log(jobData);
  return (
    <Fragment>
      <div className="px-10 py-10 lg:px-20">
        {/* card */}
        <section className="block mb-10 lg:flex gap-36">
          {/* <Image
            src={''}
            alt="job-card"
            width={100}
            height={100}
            className="w-full lg:w-[720px]"
          /> */}
          <div className="py-4">
            <h1 className="text-lg font-bold mb-7 text-neutral-900">
              Nama Company : {''}
            </h1>
            <div className="mb-7">
              <h1 className="mb-2 text-lg text-neutral-600"></h1>
              {/* {dummyBenefits.map((item, index) => {
                return (
                  <div
                    key={index}
                    className="flex gap-x-1.5 items-center mb-1 text-sm text-neutral-800"
                  >
                    <BsCheckCircleFill className="text-green-500" />
                    <p>{item}</p>
                  </div>
                );
              })} */}
            </div>
            <h1 className="text-lg font-bold text-red-500 mb-7"></h1>
            <p className="text-sm text-neutral-600 mb-7"></p>
          </div>
        </section>

        {/* tab */}
        <main className=" min-h-[80vh] py-4 "></main>
      </div>
    </Fragment>
  );
};
