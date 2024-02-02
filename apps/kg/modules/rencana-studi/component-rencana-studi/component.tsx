'use client';

import React, { useEffect, useState } from 'react';
import { SemesterComponent, SemesterPerComponent } from './component-semester';

export const ComponentSemester: React.FC<SemesterComponent> = ({
  faculty_id,
  semester,
  major_id,
  credit,
  level,
  search,
}) => {
  const [valueSemesters, setValueSemesters] = useState<number[]>([]);

  useEffect(() => {
    const parsedSemester = parseInt(String(semester), 10); // Ensure semester is a number
    if (!isNaN(parsedSemester) && parsedSemester > 0) {
      setValueSemesters([parsedSemester]);
    } else {
      setValueSemesters([1, 2, 3, 4, 5, 6, 7]);
    }
  }, [semester]);

  return (
    <div className="flex flex-col gap-12 mt-8">
      {valueSemesters.map((index) => (
        <SemesterPerComponent
          faculty_id={faculty_id}
          level={level}
          search={search}
          major_id={major_id}
          credit={credit}
          key={index}
          semester={index}
        />
      ))}
    </div>
  );
};
