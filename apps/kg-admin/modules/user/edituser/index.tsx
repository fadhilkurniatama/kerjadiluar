import { useRouter } from 'next/navigation';
import { validationEditUserByRole } from '../../../config/validation/user';
import { FC, ReactElement } from 'react';
import { z } from 'zod';
import { useQueryClient } from '@tanstack/react-query';
import { useEditUser } from '../../../hooks/user/editUser/hook';
import { useForm } from 'react-hook-form';
import {
  Button,
  SelectField,
  TextField,
} from '@kampus-gratis/components/atoms';

export const EditUser: FC = (): ReactElement => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { mutate, isLoading } = useEditUser();
  const DummyRole = [
    {
      value: 'ADMIN',
      label: 'Admin',
    },
    {
      value: 'DOSEN',
      label: 'Dosen',
    },
    {
      value: 'MAHASISWA',
      label: 'Mahasiswa',
    },
  ];

  type validationSchema = z.infer<typeof validationEditUserByRole>;

  const {
    control,
    handleSubmit,
    formState: { isValid, errors },
    reset,
  } = useForm<validationSchema>({
    mode: 'all',
    defaultValues: {
      full_name: '', // get data from api
      email: '', // get data from api
      role: '', // get data from api
    },
  });

  const onSubmit = handleSubmit((data) => {
    try {
      mutate(data, {
        onSuccess: () => {
          queryClient.invalidateQueries(['put-all-user']);
          reset();
        },
      });
    } catch (error) {
      console.log('gagal mengedit');
    }
  });
  const handleCancelAddUser = () => {
    router.push('user/mahasiswa');
  };

  return (
    <>
      <div className="flex justify-center place-items-center py-5">
        <div className="bg-white w-full h-full shadow-lg">
          <div className="py-3 px-4">
            <form onSubmit={onSubmit}>
              <div className="py-4 px-4 space-y-3 w-full">
                <TextField
                  variant="md"
                  control={control}
                  className="outline outline-none focus:outline-none !border-2 !border-grey-200"
                  type="text"
                  label={'Nama Lengkap'}
                  name="full_name"
                  placeholder={'Masukkan nama lengkap'}
                  status={errors.full_name ? 'error' : undefined}
                  message={errors.full_name?.message}
                  required
                />
              </div>
              <div className="py-4 px-4 space-y-3 w-full">
                <TextField
                  variant="md"
                  control={control}
                  className="outline outline-none focus:outline-none !border-2 !border-grey-200"
                  type="email"
                  label={'Email'}
                  name="email"
                  placeholder={'Masukkan Email'}
                  status={errors.email ? 'error' : undefined}
                  message={errors.email?.message}
                  required
                />
              </div>
              <div className="grid grid-cols-2">
                <div className="py-4 px-4 space-y-3 w-full">
                  <SelectField
                    placeholder="Pilih pendidikan terakhir"
                    control={control}
                    label="Pendidikan Terakhir"
                    name="role"
                    required={true}
                    options={DummyRole}
                    variant={'md'}
                    error={errors.role?.message}
                    styleText="!text-black text-[10px]"
                  />
                </div>
              </div>
              <div className="py-4 px-4 space-y-3 w-full"></div>
              <div className="flex flex-row justify-end place-items-center pr-[50px] pb-[50px]  gap-8">
                <Button
                  type="button"
                  className="border-2 text-primary-500 px-7 py-3 rounded hover:text-primary-600"
                  onClick={handleCancelAddUser}
                >
                  Batal
                </Button>
                <Button
                  type="submit"
                  className="px-10 py-3 rounded bg-primary-500 text-[#ffff] hover:bg-primary-600"
                  disabled={!isValid}
                >
                  Edit Pengguna
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};
