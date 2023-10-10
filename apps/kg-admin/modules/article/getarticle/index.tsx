import { useArticle } from '../../../hooks/article/hook';
import { FC, ReactElement } from 'react';
import { useRouter } from 'next/navigation';
import Table from '../../../components/table/Table';

import Button from '../../../components/button/Button';
import Searchbar from '../../../components/searchbar/Searchbar';
import { IconEdit } from '../../../components/icons/ic-edit';
import { IconDelete } from '../../../components/icons/ic-delete';

export const ArticleModule: FC = (): ReactElement => {
  // const { data } = useArticle(page);
  // const getArticle = data?.data;
  // console.log(data);

  const router = useRouter();

  const addArtikel = () => {
    return router.push('/sekilas-ilmu/tambah-artikel');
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
        <Table>
          <tr>
            <th>No</th>
            <th>Judul Artikel</th>
            <th>Tanggal Upload</th>
            <th>Disimpan</th>
            <th>Tags</th>
            <th>Action</th>
          </tr>
          {/* {getArticle?.map((article: any, i: number) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>{article.title}</td>
              <td>{article.title}</td>
              <td>{article.title}</td>
              <td>#{article.title}</td>
              <td>
                <div className="flex justify-evenly">
                  <IconEdit />
                  <IconDelete />
                </div>
              </td>
            </tr>
          ))} */}
        </Table>
        {/* <Pagination
          // onPageChange={handlePageChange}
          totalPages={Number(getArticleData?.data?.max_page)}
          currentPage={Number(page)}
        /> */}
      </div>
    </>
  );
};
