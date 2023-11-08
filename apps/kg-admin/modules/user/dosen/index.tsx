import { IconEdit } from '../../../components/icons/ic-edit';
import Table from '../../../components/table/Table';
import { FC, Fragment, ReactElement, useState } from 'react';
import { IconDelete } from '../../../components/icons/ic-delete';
import { useUser } from '../../../hooks/user/hook';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button, LoadingSpinner } from '@kampus-gratis/components/atoms';
import { usePopupDelete } from '../../../hooks/user/deleteuser/hook';
import Junk from '../../../public/assets/ic-junk.svg';
import { PopupModal } from '../../../components/popup';
import { TUsersItem } from '../type';

export const DosenData: FC = (): ReactElement => {
  const { getDeleteStatus, setDeleteStatus } = usePopupDelete();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const searchParams = useSearchParams();
  const page = searchParams.get('page') || '1';
  const { data, isLoading } = useUser(Number(page), 5, searchQuery, 'TEACHER');
  console.log(data?.data?.users);

  const handleEdituser = () => {
    router.push('/user/edituser');
  };
  return (
    <Fragment>
      <div className="bg-white rounded-lg shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-3">
        {isLoading ? (
          <LoadingSpinner />
        ) : (
          <Table>
            <tr>
              <th>No</th>
              <th>Nama Pengguna</th>
              <th>Role</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
            {data?.data?.users.map((user: any, i: number) => (
              <tr key={user.id}>
                <td>{i + 1}</td>
                <td>{user.full_name}</td>
                <td>{user.role.toLowerCase()}</td>
                <td>{user.email}</td>
                <td>
                  <div className="flex justify-center gap-3 mx-6">
                    <Button onClick={handleEdituser} type="submit">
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
        )}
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
