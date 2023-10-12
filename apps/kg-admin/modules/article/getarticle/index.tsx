'use client';
import { useArticle } from '../../../hooks/article/hook';
import { FC, ReactElement, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

import Button from '../../../components/button/Button';
import Searchbar from '../../../components/searchbar/Searchbar';
import { IconEdit } from '../../../components/icons/ic-edit';
import { IconDelete } from '../../../components/icons/ic-delete';
import { ReusableTable } from '../../../components/reusable-table/reusable-table';
// eslint-disable-next-line @nx/enforce-module-boundaries
import Pagination from '../../../../kg/components/general/pagination';

export const ArticleModule: FC = (): ReactElement => {
  const searchParams = useSearchParams();
  const page = searchParams.get('page') || '1';

  const [searchQuery, setSearchQuery] = useState<string>('');
  const { data, refetch } = useArticle(Number(page), 10, searchQuery);

  const getArticle = data?.data?.data;
  console.log(getArticle);

  const router = useRouter();

  const addArtikel = () => {
    return router.push('/sekilas-ilmu/addarticle');
  };
  const columns = [
    { header: 'No', className: 'w-[20px] h-10 border-b rounded-s-md' },
    {
      header: 'Judul Artikel',
      className: 'text-center border-b',
    },
    {
      header: 'Tanggal Upload',
      className: 'border-b',
    },
    {
      header: 'Disimpan',
      className: 'border-b',
    },
    { header: 'Tags', className: 'border-b' },
    {
      header: 'Action',
      className: 'border-b overflow-hidden rounded-t-md',
    },
  ];
  const handlePageChange = async (page: number) => {
    window.scrollTo(0, 0);

    router.push(`/sekilas-ilmu?page=${page}`);
  };
  return (
    <>
      <div className="flex justify-between mb-10">
        <p className="font-bold">Sekilas Ilmu</p>
        <div className="flex">
          <Button
            plus={true}
            title="Artikel"
            buttonStyle="flex items-center justify-center bg-primary-base w-full px-3 rounded text-white"
            onClick={addArtikel}
          />
          <Searchbar placeholder="Cari Mahasiswa" />
        </div>
      </div>
      <div className="bg-white rounded-lg shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-3">
        <ReusableTable
          classBody=""
          classHead="bg-[#fff] border-b border-solid"
          columns={columns}
          className="rounded-md"
        >
          {getArticle?.map((data: any, index: number) => {
            return (
              <tr key={index} className="border-b">
                <td className="text-center">
                  <div className="flex justify-center items-center py-2">
                    {index + 1 + (Number(page) - 1) * 10}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-2">
                    {data.title}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-2">
                    {data.created_at.slice(0, 10)}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-2 ">
                    {/* {formatTime(data.created_at).formatedDate} */}
                    {data.views}
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-2">
                    <p>#{data.tags[0]}</p>
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-2 space-x-3">
                    <IconEdit />
                    <IconDelete />
                  </div>
                </td>
              </tr>
            );
          })}
        </ReusableTable>
        <Pagination
          currentPage={Number(page)}
          totalPages={Number(data?.data?.max_page)}
          onPageChange={handlePageChange}
        />
      </div>
    </>
  );
};
