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
import { useRouter, useSearchParams } from 'next/navigation';
import { set } from 'zod';
import { ModalPenolakan } from './modalPenolakan';
import Pagination from 'apps/kg/components/general/pagination';
import {
  useAccKrs,
  useGetStudyPlanRequest,
  useRejectKrs,
} from '../../../hooks/pengajuan/krs/hooks';
import { TKRSRequest } from 'apps/kg-admin/types/pengajuan/krs/types';
import { ModalAcc } from './modalAcc';

export const PengajuanKRSModule = () => {
  const PengajuanKRSBreadCrumb = [
    {
      name: 'Pengajuan',
      link: '/pengajuan',
    },
    { name: 'Pengajuan KRS', link: '/pengajuan/krs' },
  ];
  const router = useRouter();
  const [sortColumn, setSortColumn] = useState<string>('_id');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [selecteSubjectId, setSelectedSubjectId] = useState<string>('');
  const [selectedStudentId, setSelectedStudentId] = useState<string>('');
  const searchParams = useSearchParams();
  const page = Number(searchParams.get('page')) || 1;
  const searchQuery = searchParams.get('search') || '';

  const [option, setOption] = useState({
    page: 1,
    search: '',
    limit: 10,
    sort_by: '',
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isReject, setIsReject] = useState(false);
  const [isAccept, setIsAccept] = useState(false);
  //   const [userData, setUserData] = useState<TUserDataItem[]>([]);
  const { data } = useGetStudyPlanRequest(
    page,
    searchQuery,
    option.limit,
    option.sort_by
  );
  console.log(data);
  const columns = [
    { header: 'No', className: 'w-[20px] h-10 border-b rounded-s-md' },
    {
      header: 'Nama Mahasiswa',
      hasSorting: true,
      className: 'text-center border-b',
      sort_by: 'nik',
    },
    {
      header: 'Mata Kuliah',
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
    { header: 'Action', className: 'border-b rounded-r-md min-w-[100px]' },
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

  const handlePageChange = async (page: number) => {
    setOption((prev) => ({ ...prev, page: page }));
    router.push(`/pengajuan/krs?page=${page}`);
  };
  // const data = FakeDummyData;

  const handleReject = (student_id: string, subject_id: string) => {
    setIsModalOpen(true);
    setIsReject(true);
    setIsAccept(false);
    setSelectedStudentId(student_id);
    setSelectedSubjectId(subject_id);
  };

  const handleAccept = (student_id: string, subject_id: string) => {
    setIsModalOpen(true);
    setIsAccept(true);
    setIsReject(false);
    setSelectedStudentId(student_id);
    setSelectedSubjectId(subject_id);
  };

  const handleClosePopUpSubmit = () => {
    setIsModalOpen(false);
    setSelectedStudentId('');
    setSelectedSubjectId('');
  };

  return (
    <div>
      <div className="flex justify-between w-full bg-neutral-100 mb-5">
        <Breadcrumb items={PengajuanKRSBreadCrumb} bgColor="bg-neutral-100" />
        <Searchbar placeholder="search" />
      </div>
      <div className="bg-white p-5 shadow-lg rounded-lg ">
        <ReusableTable
          classBody=""
          classHead="bg-[#fff] border-b border-solid"
          columns={columns}
          className="rounded-md"
          MainTableSort={handleSort}
        >
          {data?.data?.map((data: TKRSRequest, index: number) => {
            return (
              <tr key={index} className="border-b">
                <td className="text-center">
                  <div className="flex justify-center items-center py-2">
                    {index + 1}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-2">
                    {data.student_name}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-2">
                    {data.subject_name}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-2 ">
                    {/* {formatTime(data.created_at).formatedDate} */}
                    {data.national_student_number}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-2">
                    <div
                      className={`rounded-lg p-1 text-center w-full ${
                        data.status === 'DISETUJUI'
                          ? 'bg-green-100 text-green-600'
                          : data.status === 'DITOLAK'
                          ? 'bg-red-100 text-red-600'
                          : 'bg-yellow-100 text-yellow-600'
                      }`}
                    >
                      {data.status}
                    </div>
                  </div>
                </td>
                <td>
                  <div className="flex justify-around items-center w-full py-2 ">
                    <div
                      className="relative group"
                      onClick={() =>
                        handleAccept(data.student_id, data.subject_id)
                      }
                      // onClick={() => setIsModalOpen(true)}
                    >
                      <BsCheckCircleFill
                        size={20}
                        color="#3EB449"
                        className="hover:fill-green-400 cursor-pointer"
                      />
                      <div className="opacity-0 group-hover:opacity-100 absolute top-6 left-1/2 transform -translate-x-1/2 bg-white  text-gray-600 border border-neutral-300 py-1 px-2 rounded-md text-xs transition-opacity duration-300">
                        Setujui
                      </div>
                    </div>
                    <div
                      className="relative group"
                      onClick={() =>
                        handleReject(data.student_id, data.subject_id)
                      }
                    >
                      <BsFillXCircleFill
                        size={20}
                        color="#EE2D24"
                        className="hover:fill-red-400 cursor-pointer"
                      />
                      <div className="opacity-0 group-hover:opacity-100 absolute top-6 left-1/2 transform -translate-x-1/2 bg-white text-gray-600 border border-neutral-300 py-1 px-2 rounded-md text-xs transition-opacity duration-300">
                        Tolak
                      </div>
                    </div>
                  </div>
                </td>
              </tr>
            );
          })}
        </ReusableTable>
        <Pagination
          onPageChange={handlePageChange}
          totalPages={data?.meta?.max_page || 1}
          currentPage={data?.meta?.current_page || 1}
        />
      </div>
      {isAccept ? (
        <ModalAcc
          isOpen={isModalOpen}
          closeModal={handleClosePopUpSubmit}
          student_id={selectedStudentId}
          subject_id={selecteSubjectId}
        />
      ) : (
        <ModalPenolakan
          isOpen={isModalOpen}
          closeModal={handleClosePopUpSubmit}
          student_id={selectedStudentId}
          subject_id={selecteSubjectId}
        />
      )}
    </div>
  );
};
