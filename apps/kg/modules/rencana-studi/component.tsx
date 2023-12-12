'use client';
import {
  useGetAllSubject,
  useGetSemester,
} from '../../hooks/rencana-studi/hooks';
import React, { useState, useEffect } from 'react';

export const ComponentSemester = () => {
  const [semesters, setSemesters] = useState([1, 2, 3, 4, 5, 6, 7]);

  return (
    <>
      {semesters.map((semester) => (
        <SemesterComponent key={semester} semester={semester} />
      ))}
    </>
  );
};

const SemesterComponent = ({ semester }: any) => {
  const option = {
    major_id: '',
    semester: semester,
    credit: '',
    level: '',
    search: '',
  };

  const { data, isLoading } = useGetAllSubject(
    option.major_id,
    option.semester,
    option.credit,
    option.level,
    option.search
  );

  console.log(data);

  return (
    <>
      {data &&
        data?.data?.map((subject: any, index: number) => (
          <div key={index}>
            <h2>Semester {subject.semester}</h2>
          </div>
        ))}
      <ul>
        {data &&
          data?.data?.map((subject: any, index: number) => (
            <div key={index}>
              <li>{subject.name}</li>
            </div>
          ))}
      </ul>
    </>
  );
};
