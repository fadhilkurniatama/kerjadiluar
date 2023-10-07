import { Button } from '@kampus-gratis/components/atoms';
import { IconDelete } from '../../../components/icons/ic-delete';
import { IconEdit } from '../../../components/icons/ic-edit';
import Table from '../../../components/table/Table';
import { useUser } from '../../../hooks/user/hook';
import { FC, Fragment, ReactElement } from 'react';
import { useRouter } from 'next/navigation';

export const MahasiswaData: FC = (): ReactElement => {
  const router = useRouter();
  const { data } = useUser();
  console.log(data?.data?.users);

  const handleEditButton = () => {
    router.push('user/edituser');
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
            .filter((user: any) => user.role.includes('STUDENT'))
            .map((user: any, i) => (
              <tr key={user.id}>
                <td>{i + 1}</td>
                <td>{user.full_name}</td>
                <td>{user.role.toLowerCase()}</td>
                <td>{user.email}</td>
                <td>
                  <span className="text-primary-base font-semibold">
                    Lihat Berkas
                  </span>
                </td>
                <td>
                  <div className="flex justify-center gap-3 mx-6">
                    <Button type="button" onClick={handleEditButton}>
                      <IconEdit />
                    </Button>
                    <IconDelete />
                  </div>
                </td>
              </tr>
            ))}
        </Table>
      </div>
    </Fragment>
  );
};
