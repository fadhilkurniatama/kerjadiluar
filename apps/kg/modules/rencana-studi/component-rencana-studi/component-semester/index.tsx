'use client';
import { FC } from 'react';
import { useGetAllSubject } from '../../../../hooks/rencana-studi/hooks';
import { CardStudi } from '../component-card/index'; // Assuming CardStudi is the correct component name (capitalized)

export interface SemesterComponent {
  faculty_id?: string;
  semester: number | string;
  major_id?: string;
  id?: string;
  credit?: string;
  level?: string;
  search?: string;
}

export const SemesterPerComponent: FC<SemesterComponent> = ({
  faculty_id,
  semester,
  major_id,
  credit,
  level,
  search,
}) => {
  const option = {
    faculty_id: faculty_id,
    major_id: major_id,
    semester: semester,
    credit: credit,
    level: level,
    search: search,
  };

  const { data, isLoading } = useGetAllSubject(
    option.faculty_id,
    option.major_id,
    option.semester,
    option.credit,
    option.level,
    option.search
  );

  return (
    <>
      {data?.data && data.data.length > 0 && <h2>Semester {semester}</h2>}
      <div className="flex flex-col ">
        <div className="grid grid-cols-3 mt-5 gap-5">
          {data &&
            data?.data
              ?.slice(0, 3)
              .map((subject: any, index: number) => (
                <CardStudi
                  id={subject.id}
                  key={index}
                  semester={subject.semester}
                  code={subject.code}
                  credit={subject.credit}
                  level={subject.level}
                  name={subject.name}
                />
              ))}
        </div>
      </div>
    </>
  );
};
