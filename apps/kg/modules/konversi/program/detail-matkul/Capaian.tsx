import React from 'react';
import { tableKriteriaPembelajaran, tablePembelajaranHeader } from './constant';

const Capaian = () => {
  return (
    <div className="flex flex-col gap-2 bg-white p-9">
      <h2 className="font-semibold text-[24px] text-neutral-900">
        Capaian Pembelajaran Lulusan
      </h2>
      <p className="text-[14px] text-neutral-500">
        Detail Pencapaian Pembelajaran Pada Mata Kuliah UI/UX
      </p>
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              {tablePembelajaranHeader.map((item, index) => (
                <th scope="col" className="px-6 py-3" key={index}>
                  {item}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tableKriteriaPembelajaran.map((item, index) => (
              <tr
                key={index}
                className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600"
              >
                <td className="px-6 py-4">{index + 1}</td>
                <th
                  scope="row"
                  className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                >
                  {item}
                </th>
                <td className="px-6 py-4">90</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Capaian;
