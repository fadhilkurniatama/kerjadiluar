import { CardJobList } from '../../../components/penyalurankerja/cardlist';
import { useGetJob } from '../../../hooks/penyalurankerja/hook';
import { FC, Fragment, ReactElement } from 'react';
// import { CardJob } from '../../../components/penyalurankerja/cardlist';

export const MitraPenyaluranKerja: FC = (): ReactElement => {
  const { data } = useGetJob();
  const jobListData = data?.data;
  console.log(jobListData);

  return (
    <Fragment>
      <div className="flex flex-col gap-4 px-6 md:flex-row lg:gap-0 lg:flex-row">
        <div className="w-full  pt-6">
          <div className="grid w-full grid-flow-row gap-4 lg:gap-16">
            <div className="flex justify-evenly place-items-center">
              {jobListData?.map((item: any, index: number) => (
                <CardJobList
                  key={index}
                  title={item.position}
                  desc={item.company}
                  image={item.company_logo}
                  location={item.location}
                  type={item.type}
                  time={item.closing_date.slice(0, 10)}
                  min_salary={item.min_salary}
                  max_salary={item.max_salary}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  );
};
