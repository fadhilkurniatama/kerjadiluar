"use client"
import Breadcrumb from "../../../components/breadcrumb/Breadcrumb";
import Searchbar from "../../../components/searchbar/Searchbar";
import { ReusableTable } from "apps/kg-admin/components/reusable-table/reusable-table";
import { BsCheckCircleFill, BsFillXCircleFill } from "react-icons/bs";
import Pagination from "apps/kg/components/general/pagination";
import { useState } from "react";
import { Button } from '@kampus-gratis/components/atoms';
import { IconEdit } from "apps/kg-admin/components/icons/ic-edit";
import { IconDelete } from "apps/kg-admin/components/icons/ic-delete";
import { IconLock } from "apps/kg-admin/components/icons/ic-lock";
import { dataProgramStudi } from "./constant";

export const ProgramStudiSection = () => {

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

    return (
        <div>
          
      <div className="bg-white p-5 shadow-lg rounded-lg ">
        {' '}
        <ReusableTable
          classBody=""
          classHead="bg-[#fff] border-b border-solid"
          columns={columns}
          className="rounded-md"
        //   MainTableSort={handleSort}
        >
          {dataProgramStudi?.map((data, index) => {
            return (
              <tr key={index} className="border-b">
                <td className="text-center">
                  <div className="flex justify-center items-center py-2">
                    {index + 1}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-2">
                    {data.ID_Progam_Studi}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-2">
                    {data.Nama_Progam_Studi}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-2 ">
                    {/* {formatTime(data.created_at).formatedDate} */}
                    {data.Fakultas}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-2 ">
                    {/* {formatTime(data.created_at).formatedDate} */}
                    {data.Jumlah_Sks} SKS
                  </div>
                </td>
                <td>
                  <div className="flex justify-center gap-3 mx-6">
                    <Button type="button">
                      <IconEdit />
                    </Button>
                    <Button  type="submit">
                      <IconDelete />
                    </Button>
                    <Button  type="submit">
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
        </div>
    )
}