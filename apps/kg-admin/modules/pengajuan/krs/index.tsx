'use client';
import { TKRSRequest } from 'apps/kg-admin/types/pengajuan/krs/types';
import Pagination from 'apps/kg/components/general/pagination';
import { useRouter, useSearchParams } from 'next/navigation';
import { DependencyList, useCallback, useEffect, useState } from 'react';
import { AiOutlineSearch } from 'react-icons/ai';
import { BsCheckCircleFill, BsFillXCircleFill } from 'react-icons/bs';
import Breadcrumb from '../../../components/breadcrumb/Breadcrumb';
import { ReusableTable } from '../../../components/reusable-table/reusable-table';
import { useGetStudyPlanRequest } from '../../../hooks/pengajuan/krs/hooks';
import { ModalAcc } from './modalAcc';
import { ModalPenolakan } from './modalPenolakan';

export function useDebounce(
  effect: VoidFunction,
  dependencies: DependencyList,
  delay: number
): void {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const callback = useCallback(effect, dependencies);

  useEffect(() => {
    const timeout = setTimeout(callback, delay);
    return () => clearTimeout(timeout);
  }, [callback, delay]);
}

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
  const [sortBy, setSortBy] = useState<string>('');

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
  const [deb, setDeb] = useState('');
  useEffect(() => {
    setOption(option);
  }, [option]);

  useDebounce(
    () => {
      setOption((prev) => ({ ...prev, search: deb, page: 1 }));
      router.replace(`/pengajuan/krs?page=1&search=${deb}`);
    },
    [deb],
    1000
  );

  const { data } = useGetStudyPlanRequest(
    page,
    searchQuery,
    option.limit,
    sortBy
  );

  const columns = [
    { header: 'No', className: 'w-[20px] h-10 border-b rounded-s-md' },
    {
      header: 'Nama Mahasiswa',
      hasSorting: true,
      className: 'text-center border-b',
      sort_by: 'student_name',
    },
    {
      header: 'Mata Kuliah',
      hasSorting: true,
      sort_by: 'subject_name',
      className: 'border-b',
    },
    {
      header: 'NIM',
      className: 'border-b',
    },
    { header: 'Status KRS', className: 'border-b' },
    { header: 'Action', className: 'border-b rounded-r-md min-w-[100px]' },
  ];

  const handleSort = (header: string) => {
    if (header === 'subject_name' || header === 'student_name') {
      // If sorting by SUBJECT_NAME or STUDENT_NAME, set the sort_by state accordingly.
      setSortBy(header);
    }
    // // If clicking on the same column, toggle the sort order.
    // if (header === sortColumn) {
    //   setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    // } else {
    //   // If clicking on a different column, set the sort order to the default (e.g., 'asc').
    //   setSortOrder('asc'); // You can set your preferred default order here.
    // }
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
        <label
          htmlFor="searchBar"
          className="flex  px-3 w-[80%] gap-4 items-center rounded-md shadow-lg  bg-neutral-100  text-neutral-500 h-[42px] lg:h-[50px]"
        >
          <AiOutlineSearch className="text-xl md:text-2xl text-neutral-500 " />
          <input
            type="text"
            className="w-full px-2 text-xs outline-none bg-neutral-100 text-neutral-700 md:text-sm"
            id="searchBar"
            placeholder="Cari"
            value={deb}
            onChange={(e) => setDeb(e.target.value)}
          />
        </label>
      </div>
      <div className="bg-white p-5 shadow-lg rounded-lg ">
        <ReusableTable
          classBody=""
          classHead="bg-[#fff] border-b border-solid"
          columns={columns}
          className="rounded-md"
          MainTableSort={handleSort}
        >
          {data?.data
            ?.filter((data: TKRSRequest) => data.status === 'PENDING')
            .map((data: TKRSRequest, index: number) => {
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
