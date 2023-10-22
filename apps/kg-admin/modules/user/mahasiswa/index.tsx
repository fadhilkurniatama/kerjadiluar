import { Button } from '@kampus-gratis/components/atoms';
import { IconDelete } from '../../../components/icons/ic-delete';
import { IconEdit } from '../../../components/icons/ic-edit';
import Table from '../../../components/table/Table';
import { useUser } from '../../../hooks/user/hook';
import { FC, Fragment, ReactElement } from 'react';
import { useRouter } from 'next/navigation';
import { PopupModal } from '../../../components/popup';
import { usePopupDelete } from '../../../hooks/user/deleteuser/hook';
import Junk from '../../../public/assets/ic-junk.svg';
import Link from 'next/link';
import { TUsersItem } from '../type';

export const MahasiswaData: FC = (): ReactElement => {
  const { getDeleteStatus, setDeleteStatus } = usePopupDelete();
  const router = useRouter();
  const { data } = useUser();
  console.log(data?.data?.users);
  const handleEditButton = () => {
    router.push('/user/edituser');
  };

  return (
    <Fragment>
      <div className="bg-white rounded-lg shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-3">
        <Table>
          <tr>
            <th>No</th>
            <th>Nama Pengguna</th>
            <th>Role</th>
            <th>Email</th>
            <th>Berkas</th>
            <th>Action</th>
          </tr>
          {data?.data?.users
            .filter((user: TUsersItem) => user.role.includes('STUDENT'))
            .map((user: TUsersItem, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{user.full_name}</td>
                <td>{user.role.toLowerCase()}</td>
                <td>{user.email}</td>
                <td>
                  <Link href={`/user/mahasiswa/berkas/${user.id}`}>
                    <span className="text-primary-base hover:text-primary-500 font-semibold">
                      Lihat Berkas
                    </span>
                  </Link>
                </td>
                <td>
                  <div className="flex justify-center gap-3 mx-6">
                    <Button type="button" onClick={handleEditButton}>
                      <IconEdit />
                    </Button>
                    <Button onClick={() => setDeleteStatus(true)} type="submit">
                      <IconDelete />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
        </Table>
      </div>
      <PopupModal
        icon={Junk}
        lookup={getDeleteStatus}
        image={Junk as string}
        popupTitle={'Konfirmasi'}
        description={'Apakah anda ingin menghapus User ini?'}
        className={''}
      >
        <div className="flex items-center justify-center w-full gap-10">
          <Button
            onClick={() => {
              setDeleteStatus(false);
            }}
            type="button"
            className={
              'bg-white hover:bg-neutral-100 transition-colors ease-in-out duration-300 py-3 w-72 text-primary-500 font-bold border-2 border-primary-500 rounded-md'
            }
          >
            Ya, Hapus
          </Button>
          <Button
            type="button"
            className={
              'text-white hover:bg-primary-600 transition-colors ease-in-out duration-300 py-3 w-72 bg-primary-500 font-bold border-2 border-primary-500 rounded-md'
            }
            onClick={() => {
              setDeleteStatus(false);
            }}
          >
            Tidak
          </Button>
        </div>
      </PopupModal>
    </Fragment>
  );
};
