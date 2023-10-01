import { AnotherJobCard } from '../../../../components/penyalurankerja/anotherjobcard';
import { FC, ReactElement } from 'react';
import Gojek from '../../assets/gojek.jpg';
export const AnotherJob: FC = (): ReactElement => {
  return (
    <>
      <div className="flex flex-col place-items-start w-full">
        <h1 className="text-lg font-bold">Lowongan Lain Untukmu</h1>
        <AnotherJobCard
          className="shadow-sm rounded"
          company="Apa aja"
          company_logo={Gojek}
          imgStyle=""
          imgheight={200}
          imgwidth={200}
          jobtype="Intern"
          location="Jaksel"
          max_salary={120000}
          min_salary={300000}
          position="Devops"
          key={1}
        />
      </div>
    </>
  );
};
