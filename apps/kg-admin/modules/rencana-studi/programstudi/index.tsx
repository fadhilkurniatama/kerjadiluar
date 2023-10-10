"use client"

import { ReusableTable } from "../../../components/reusable-table/reusable-table";
import Pagination from "../../../../kg/components/general/pagination";
import { useEffect, useState } from "react";
import { Button, LoadingSpinner } from '@kampus-gratis/components/atoms';
import { IconEdit } from "../../../components/icons/ic-edit";
import { IconDelete } from "../../../components/icons/ic-delete";
import { IconLock } from "../../../components/icons/ic-lock";
import { dataProgramStudi, namaFakultas } from "./constant";
import { ModalTambahProdi } from "./modalTambahProdi";
import { modalBerhasil, modalConfirmation, modalDelete, modalOpenState } from "apps/kg-admin/recoil/atoms/rencana-studi";
import { useRecoilState } from "recoil";
import { Modal } from "apps/kg-admin/components/popup/modal";
import Searchbar from "apps/kg-admin/components/searchbar/Searchbar";
import Dropdown from "apps/kg-admin/components/dropdown/Dropdown";
import { IconArrowDown } from "apps/kg-admin/components/icons/ic-arrow-down";
import ButtonPlus from "apps/kg-admin/components/button-plus/ButtonPlus";
import Popover from "apps/kg-admin/components/popover/Popover";
import { PopupModal } from "apps/kg-admin/components/popup";
import { ModalPopUpBerhasil } from "../fakultas/popUp/popUpBerhasil";
import { ModalPopUpConfirmation } from "./popUp/popUpConfirmation";
import { ModalPopUpDelete } from "./popUp/popUpDelete";
import { useFacultyData, useGetFaculty, useGetMajor, useMajorData } from "apps/kg-admin/hooks/rencana-studi/hook";

export const ProgramStudiSection = () => {
  const [isModalOpen, setIsModalOpen] = useRecoilState(modalOpenState);
  const [isModalBerhasilOpen, setIsModalBerhasilOpen] = useRecoilState(modalBerhasil);
  const [isModalConfirmOpen, setIsModalConfirmOpen] = useRecoilState(modalConfirmation);
  const [isModalDeleteOpen, setIsModalDeleteOpen] = useRecoilState(modalDelete);

const defaultPlaceholder = "Faculty Name";
const defaultDataOptions = ["Faculty Name"];

  const { setFacultyData, getFacultyData } = useFacultyData();
  const { data: facultyData, refetch: refecthFaculty, isLoading: isLoadingFaculty } = useGetFaculty();

  useEffect(() => {
    setFacultyData(facultyData as any);
  }, [facultyData, setFacultyData]);

  const { setMajorData, getMajorData } = useMajorData();
  const { data: majorData, refetch: refecthMajor, isLoading: isLoadingMajor } = useGetMajor();

  useEffect(() => {
    setMajorData(majorData as any);
  }, [majorData, setMajorData]);

  // console.log(getMajorData);
  







  const facultyName = facultyData?.data.map(item => item.name)

  console.log(getFacultyData);
  


  


      const [option, setOption] = useState({
        limit: '5',
        order: 'LATEST',
        title: '',
        page: '1',
      });

      const columns = [
        { header: 'No', className: 'w-[20px] h-10 border-b rounded-s-md' },
        {
          header: 'ID Program Studi',
          hasSorting: true,
          className: 'text-center border-b',
          sort_by: 'nik',
        },
        {
          header: 'Nama Program Studi',
          hasSorting: true,
          sort_by: 'name',
          className: 'border-b',
        },
        {
          header: 'Fakultas',
          hasSorting: true,
          sort_by: 'created_at',
          className: 'border-b',
        },
        {
          header: 'Jumlah SKS',
          hasSorting: true,
          sort_by: 'created_at',
          className: 'border-b',
        },
        { header: 'Action', className: 'border-b rounded-r-md min-w-[100px]' },
      ];

      const handlePageChange = async (page: number) => {
        setOption((prev) => ({ ...prev, page: page.toString() }));
        // router.push(`/ruang-diskusi?page=${page}`);
      };

      if (isLoadingFaculty) {
        return (
          <LoadingSpinner/>
        )
      }

    return (
        <div>
            
      <div className="flex justify-between w-full bg-neutral-100 mb-5 mt-4">
        <Dropdown
         placeholder={facultyName?.[0] || defaultPlaceholder}
         dataOptions={facultyName || defaultDataOptions}
         reverse={false}
          textCentre={true}
          icons={<IconArrowDown />}
          shadow={false}
          bold={false}
        />
        <div className="flex gap-x-2 justify-end">
          <ButtonPlus
            plus={true}
            title="Prodi"
            buttonStyle="px-6 bg-blue-base text-white rounded-md"
            onClick={() => setIsModalOpen(true)}
          />
          <Searchbar placeholder="search" />
        </div>
      </div>
      <div className="bg-white p-5 shadow-lg rounded-lg ">
        {' '}
        <ReusableTable
          classBody=""
          classHead="bg-[#fff] border-b border-solid"
          columns={columns}
          className="rounded-md"
        //   MainTableSort={handleSort}
        >
          {getMajorData?.data?.map((data, index) => {
            return (
              <tr key={index} className="border-b">
                <td className="text-center">
                  <div className="flex justify-center items-center py-2">
                    {index + 1}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-2">
                    {data?.id}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-2">
                    {data.name}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-2 ">
                    {/* {formatTime(data.created_at).formatedDate} */}
                    {data.degree}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-2 ">
                    {/* {formatTime(data.created_at).formatedDate} */}
                    {data.subject_count} SKS
                  </div>
                </td>
                <td>
                  <div className="flex justify-center gap-3 mx-6">
                    <Button type="button">
                      <IconEdit />
                    </Button>
                    <Button  type="button" onClick={() => setIsModalDeleteOpen(true)}>
                      <IconDelete />
                    </Button>
                    <Button  type="button" onClick={() => setIsModalConfirmOpen(true)}>
                      <IconLock />
                    </Button>
                  </div>
                </td>
              </tr>
            );
          })}
        </ReusableTable>
        <Pagination
          onPageChange={handlePageChange}
          // totalPages={Number(data?.meta?.page_size) || 1}
          // currentPage={Number(data?.meta?.page) || 1}
          totalPages={Number(2)}
          currentPage={Number(1)}
        />
      </div>
      <Modal
        children={<ModalTambahProdi />}
        lookup={isModalOpen}
        withClose={true}
        onClose={() => setIsModalOpen(false)
        
        }
      />
     <Modal 
        children={<ModalPopUpBerhasil title="Berhasil Menambahkan Program Studi"/>}
        lookup={isModalBerhasilOpen}
        withClose={true}
        onClose={() => setIsModalBerhasilOpen(false)}
        />
         <Modal 
        children={<ModalPopUpConfirmation /> }
        lookup={isModalConfirmOpen}
        withClose={true}
        onClose={() => setIsModalConfirmOpen(false)}
        />
        <Modal 
        children={<ModalPopUpDelete jumlahProdi={3} jumlahMatkul={18}  /> }
        lookup={isModalDeleteOpen}
        withClose={true}
        onClose={() => setIsModalDeleteOpen(false)}
        />
        </div>
    )
}