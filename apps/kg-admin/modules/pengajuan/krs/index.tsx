'use client';
import Breadcrumb from '../../../components/breadcrumb/Breadcrumb';
import { ReusableTable } from '../../../components/reusable-table/reusable-table';
import Searchbar from '../../../components/searchbar/Searchbar';
import Link from 'next/link';
import React, { useState } from 'react';
import FakeDummyData from './MOCK_DATA.json';
import { BsCheckCircleFill, BsFillXCircleFill } from 'react-icons/bs';
import { Modal } from '../../../../../libs/components/molecules/src/modal';
import { ModalDetailKRS } from './modalDetail';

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

  const [isModalOpen, setIsModalOpen] = useState(false);
  //   const [userData, setUserData] = useState<TUserDataItem[]>([]);

  const columns = [
    { header: 'No', className: 'w-[20px] h-10 border-b rounded-s-md' },
    {
      header: 'Nama Mahasiswa',
      hasSorting: true,
      className: 'text-center border-b',
      sort_by: 'nik',
    },
    {
      header: 'Program Studi',
      hasSorting: true,
      sort_by: 'name',
      className: 'border-b',
    },
    {
      header: 'NIM',
      hasSorting: true,
      sort_by: 'created_at',
      className: 'border-b',
    },
    { header: 'Status KRS', className: 'border-b' },
    { header: 'Action', className: 'border-b rounded-r-md' },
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
      <div className="flex justify-between w-full ">
        <Breadcrumb items={PengajuanKRSBreadCrumb} />
        <Searchbar placeholder="search" />
      </div>
      <div className="bg-white p-5 shadow-lg rounded-lg ">
        {' '}
        <ReusableTable
          classBody=""
          classHead="bg-[#fff] border-b border-solid"
          columns={columns}
          className="rounded-md"
          MainTableSort={handleSort}
        >
          {data?.map((data, index) => {
            return (
              <tr key={index} className="border-b">
                <td className="text-center">
                  <div className="flex justify-center items-center py-1">
                    {index + 1}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-1">
                    {data.name}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-1">
                    {data.program_studi}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-1">
                    {/* {formatTime(data.created_at).formatedDate} */}
                    {data.nim}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-1">
                    {data.status}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-1 gap-3">
                    <div
                      className="rounded-full p-1 cursor-pointer"
                      onClick={() => setIsModalOpen(!isModalOpen)}
                    >
                      <BsCheckCircleFill
                        size={20}
                        color="#3EB449"
                        className="hover:fill-green-400"
                      />
                    </div>
                    <div className="rounded-full p-1 cursor-pointer">
                      <BsFillXCircleFill
                        size={20}
                        color="#EE2D24"
                        className="hover:fill-red-400"
                      />
                    </div>
                  </div>
                </td>
              </tr>
            );
          })}
        </ReusableTable>
      </div>
      <Modal
        children={<ModalDetailKRS />}
        lookup={isModalOpen}
        withClose={true}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};
