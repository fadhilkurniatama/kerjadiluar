import { useSession } from 'next-auth/react';
import { useUser } from '../../../hooks/user/hook';
import { FC, Fragment, ReactElement } from 'react';
import Table from '../../../components/table/Table';
import { IconEdit } from '../../../components/icons/ic-edit';
import { IconDelete } from '../../../components/icons/ic-delete';

export const AdminData: FC = (): ReactElement => {
  const { data } = useUser();
  console.log(data);
  const { data: session, status } = useSession();
  console.log('session', session, status);

  return (
    <Fragment>
      <div className="bg-white rounded-lg shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-3">
        <Table>
          <tr>
            <th>No</th>
            <th>Nama Pengguna</th>
            <th>Role</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
          {data?.data?.users
            .filter((user: any) => user.role.includes('ADMIN'))
            .map((user: any, i) => (
              <tr key={user.id}>
                <td>{i + 1}</td>
                <td>{user.full_name}</td>
                <td>{user.role.toLowerCase()}</td>
                <td>{user.email}</td>
                <td>
                  <div className="flex justify-center gap-3 mx-6">
                    <IconEdit />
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
