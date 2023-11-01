import React from 'react';
import { dataDetailKonversi, tableHeader } from './constant';

const DetailPertemuan = () => {
  const { data } = dataDetailKonversi;

  return (
    <div className="flex flex-col gap-2 bg-white p-9">
      <h2 className="font-semibold text-[24px] text-neutral-900">
        {data.major}
      </h2>
      <p className="text-[14px] text-neutral-500">
        Detail Pertemuan pada Mata Kuliah {data.major}
      </p>
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              {tableHeader.map((item, index) => (
                <th scope="col" className="px-6 py-3" key={index}>
                  {item}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.meetLists.map((item, index) => (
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
                <td className="px-6 py-4">{item.modulAmount}</td>
                <td className="px-6 py-4">{item.modulDuration}</td>
                <td className="px-6 py-4">{item.jurnalAmount}</td>
                <td className="px-6 py-4">
                  {item.totalReadJurnalTime / 60} Menit
                </td>
                <td className="px-6 py-4">{item.totalTask}</td>
                <td className="px-6 py-4">
                  {item.timeTaskDuration / 60} Menit
                </td>
                <td className="px-6 py-4">{item.totalGroupTask}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DetailPertemuan;
