'use client';
import Breadcrumb from '../../../components/breadcrumb/Breadcrumb';
import { ReusableTable } from '../../../components/reusable-table/reusable-table';
import Searchbar from '../../../components/searchbar/Searchbar';
import Link from 'next/link';
import React, { useState } from 'react';
import FakeDummyData from './MOCK_DATA.json';

export const PengajuanKRSModule = () => {
  const PengajuanKRSBreadCrumb = [
    {
      name: 'Pengajuan',
      link: '/pengajuan',
    },
    { name: 'Pengajuan KRS', link: '/pengajuan/krs' },
  ];
  const [sortColumn, setSortColumn] = useState<string>('_id');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  //   const [userData, setUserData] = useState<TUserDataItem[]>([]);

  const columns = [
    { header: 'No', className: 'w-[20px] h-10' },
    {
      header: 'Nama Mahasiswa',
      hasSorting: true,
      className: 'text-center',
      sort_by: 'nik',
    },
    { header: 'Tanggal Pengajuan', hasSorting: true, sort_by: 'name' },
    { header: 'Email', hasSorting: true, sort_by: 'created_at' },
    { header: 'Berkas' },
    { header: 'Action' },
  ];

  const handleSort = (header: string) => {
    if (sortColumn === header) {
      // If the same column is clicked, toggle the sorting order
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      // If a different column is clicked, set it as the new sorting column and default to ascending order
      setSortColumn(header);
      setSortOrder('asc');
    }
  };
  const data = FakeDummyData;
  return (
    <div>
      <div className="flex justify-between w-full">
        <Breadcrumb items={PengajuanKRSBreadCrumb} />
        <Searchbar placeholder="search" />
      </div>
      <div className="bg-white p-5 shadow-lg rounded-lg">
        {' '}
        <ReusableTable
          classBody="bg-[#fff]"
          classHead="bg-[#F5F8FF] text-neutral-400 border-b"
          columns={columns}
          MainTableSort={handleSort}
        >
          {data?.map((data, index) => {
            return (
              <tr key={index} className="border-b">
                <td className="text-center">
                  <div className="flex justify-center items-center py-2">
                    {index + 1}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-2">
                    {data.name}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-2">
                    {data.tanggal_pengajuan}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-2">
                    {/* {formatTime(data.created_at).formatedDate} */}
                    {data.email}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-2 text-secondary-600 hover:underline">
                    <Link href={`dashboard/user/detail-user/${index}`}>
                      Lihat Berkas
                    </Link>
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-2 gap-3">
                    <Link href={`dashboard/user/edit-user/${index}`}>
                      <div className="rounded-full bg-neutral-200 p-1 cursor-pointer hover:bg-neutral-300">
                        Edit
                        {/* <IconEdit size={18} color="#897CC0" /> */}
                      </div>
                    </Link>
                    <div className="rounded-full bg-neutral-200 p-1 cursor-pointer hover:bg-neutral-300">
                      Delete
                      {/* <IconTrash size={18} /> */}
                    </div>
                  </div>
                </td>
              </tr>
            );
          })}
        </ReusableTable>
      </div>
    </div>
  );
};
