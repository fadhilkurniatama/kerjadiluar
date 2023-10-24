'use client';
import { useArticle, usePopUpDeleteArticle } from '../../../hooks/article/hook';
import { FC, Fragment, ReactElement, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Button from '../../../components/button/Button';

import { PopupModal } from '../../../components/popup';
import Searchbar from '../../../components/searchbar/Searchbar';
import { IconEdit } from '../../../components/icons/ic-edit';
import Junk from '../../../public/assets/ic-junk.svg';
import { IconDelete } from '../../../components/icons/ic-delete';
import { ReusableTable } from '../../../components/reusable-table/reusable-table';
import { toast } from 'react-toastify';
// eslint-disable-next-line @nx/enforce-module-boundaries
import Pagination from '../../../../kg/components/general/pagination';
import Link from 'next/link';
import { useDeleteArticle } from '../../../hooks/article/deletearticle/hooks';
import { useQueryClient } from '@tanstack/react-query';
import { useRecoilValue } from 'recoil';
import { selectedArticleId } from '../../../hooks/article/deletearticle/atom';

export const ArticleModule: FC = (): ReactElement => {
  const { getDeleteStatus, setDeleteStatus } = usePopUpDeleteArticle();
  const searchParams = useSearchParams();
  const page = searchParams.get('page') || '1';
  const [searchQuery, setSearchQuery] = useState<string>('');
  const { data, refetch } = useArticle(Number(page), 10, searchQuery);
  const { mutate, isLoading, isSuccess } = useDeleteArticle();
  const queryClient = useQueryClient();
  const getArticleById = useRecoilValue(selectedArticleId);
  // console.log(getArticleById);

  const handleDeleteArticle = async () => {
    try {
      mutate(getArticleById, {
        onSuccess: () => {
          queryClient.invalidateQueries(['delete-article']);
          setDeleteStatus(false);
          toast.success('Berhasil menghapus Artikel');
        },
      });
    } catch (error) {
      console.log(error);
    }
  };

  const getArticle = data?.data?.data;
  // const articleID = getArticle.id
  console.log(getArticle);

  const router = useRouter();

  const HandleaddArtikel = () => {
    return router.push('/sekilas-ilmu/addarticle');
  };

  const handleCancelAddArticle = () => {
    setDeleteStatus(true);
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
    <Fragment>
      <div className="flex justify-between mb-10">
        <p className="font-bold">Sekilas Ilmu</p>
        <div className="flex">
          <Button
            plus={true}
            title="Artikel"
            buttonStyle="flex items-center justify-center bg-primary-base w-full px-3 rounded text-white hover:bg-primary-600"
            onClick={HandleaddArtikel}
          >
            Artikel
          </Button>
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
                  <div className="flex flex-col justify-center items-center py-2">
                    <p>{data.tags?.[0]}</p>
                  </div>
                </td>
                <td>
                  <div className="flex justify-center items-center py-2 space-x-3">
                    <Link
                      href={`/sekilas-ilmu/editarticle/${getArticle[index].slug}`}
                    >
                      <IconEdit />
                    </Link>

                    <button type="submit" onClick={handleCancelAddArticle}>
                      <IconDelete />
                    </button>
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
      <PopupModal
        icon={Junk}
        lookup={getDeleteStatus}
        image={Junk as string}
        popupTitle={'Konfirmasi'}
        description={'Apakah anda ingin menghapus article ini?'}
        className={''}
      >
        <div className="flex items-center justify-center w-full gap-10">
          <button
            onClick={handleDeleteArticle}
            type="button"
            className={
              'bg-white hover:bg-neutral-100 transition-colors ease-in-out duration-300 py-3 w-72 text-primary-500 font-bold border-2 border-primary-500 rounded-md'
            }
          >
            <h1>{isLoading ? 'Sedang menghapus...' : 'Ya, Hapus'}</h1>
          </button>
          <button
            type="button"
            className={
              'text-white hover:bg-primary-600 transition-colors ease-in-out duration-300 py-3 w-72 bg-primary-500 font-bold border-2 border-primary-500 rounded-md'
            }
            onClick={() => {
              setDeleteStatus(false);
            }}
          >
            Tidak
          </button>
        </div>
      </PopupModal>
    </Fragment>
  );
};
