import React from 'react';
import {
  assignmentTableHeader,
  dataDetailKonversi,
  tableHeader,
} from './constant';

const DetailPenilaian = () => {
  const { data } = dataDetailKonversi;

  return (
    <div className="flex flex-col gap-2 bg-white p-9">
      <h2 className="font-semibold text-[24px] text-neutral-900">Penilaian</h2>
      <p className="text-[14px] text-neutral-500">
        Detail Penilaian Pembelajaran Pada Mata Kuliah {data.major} di setiap
        Pertemuann
      </p>
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              {assignmentTableHeader.map((item, index) => (
                <th scope="col" className="px-6 py-3" key={index}>
                  {item}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.assignmentScores.map((item, index) => (
              <tr
                key={index}
                className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600"
              >
                <td className="px-6 py-4">{index + 1}</td>
                <th
                  scope="row"
                  className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                >
                  {item.name}
                </th>
                <td className="px-6 py-4">{item.tugas}</td>
                <td className="px-6 py-4">{item.quiz}</td>
                <td className="px-6 py-4">{item.discuss}</td>
                <td className="px-6 py-4">{item.active}</td>
                <td className="px-6 py-4">{item.midTask}</td>
                <td className="px-6 py-4">{item.finalTask}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DetailPenilaian;
