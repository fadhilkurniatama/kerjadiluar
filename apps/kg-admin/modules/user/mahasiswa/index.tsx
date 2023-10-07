import { Button } from '@kampus-gratis/components/atoms';
import { IconDelete } from '../../../components/icons/ic-delete';
import { IconEdit } from '../../../components/icons/ic-edit';
import Table from '../../../components/table/Table';
import { useUser } from '../../../hooks/user/hook';
import { FC, Fragment, ReactElement } from 'react';
import { useRouter } from 'next/navigation';
import { PopupModal } from '../../../components/popup';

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
      {/* <PopupModal
    icon={CheckList}
    lookup={getPopupStatus}
    image={EventSuccess as string}
    popupTitle={'Kamu Berhasil Mendaftar'}
    description={
      'Kamu telah mendaftar webinar di hari Selasa, 28 Februari 2023 Pukul 19:00 WIB'
    }
    className={''}
  >
    <div className="flex items-center gap-2 py-2 mt-4 mb-5 text-base rounded-md shadow-sm bg-primary-100 px-7">
      <AiFillInfoCircle className="text-primary-500" />
      <p className="text-primary-500/60">
        Untuk informasi lebih lanjut silakan pergi ke page{' '}
        <span className="font-bold text-primary-500">
          <Link passHref href={'/event'}>
            Event Terdaftar
          </Link>
        </span>
      </p>
    </div>
    <div className="flex items-center justify-center w-full gap-10">
      <Button
        onClick={() => {
          setPopupStatus(false);
        }}
        type="button"
        className={
          'bg-white hover:bg-neutral-100 transition-colors ease-in-out duration-300 py-3 w-72 text-primary-500 font-bold border-2 border-primary-500 rounded-md'
        }
      >
        Tutup
      </Button>
      <Link href={'/event'}>
        <Button
          type="button"
          className={
            'text-white hover:bg-primary-600 transition-colors ease-in-out duration-300 py-3 w-72 bg-primary-500 font-bold border-2 border-primary-500 rounded-md'
          }
          onClick={() => {
            setPopupStatus(false);
          }}
        >
          Event Terdaftar
        </Button>
      </Link>
    </div>
  </PopupModal> */}
    </Fragment>
  );
};
