import { Button } from '@kampus-gratis/components/atoms';
import { useQueryClient } from '@tanstack/react-query';
import { useTakeSubjectPlan } from 'apps/kg/hooks/rencana-studi/hooks';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { BiSolidCalendar } from 'react-icons/bi';
import { toast } from 'react-toastify';
import PopupSuccess from '../popup-success';
import TakeBootcampModal from '../take-bootcamp';

interface CardBootcampProps {
  id?: string;
  name: string;
  level: number;
  thumbnail: string;
  is_taken?: boolean;
  is_available?: boolean;
  start_at?: string;
  description?: string;
  brochure?: string;
  total_session?: number;
}

export default function CardBootcamp({
  id,
  level,
  name,
  thumbnail,
  is_taken,
  is_available,
  start_at,
  description,
  brochure,
  total_session,
}: CardBootcampProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const queryClient = useQueryClient();
  const { mutate, isLoading } = useTakeSubjectPlan();
  const router = useRouter();

  const handleTakeSubject = () => {
    try {
      mutate(id as string, {
        onSuccess: () => {
          setIsSuccess(!isSuccess);
          queryClient.invalidateQueries(['get-all-subject']);
          setIsOpen(!isOpen);
        },
        onError: (error) => {
          if (
            error.response?.data &&
            error.response?.data.message === 'Subject cannot be taken yet'
          ) {
            toast.error('Bootcamp Ini Belum Tersedia', {
              position: 'top-right',
              autoClose: 2000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
              theme: 'light',
            });
          } else if (
            error.response?.data &&
            error.response?.data.message === 'You already enroll this Subject'
          ) {
            toast.error('Kamu Telah Memilih Bootcamp Ini', {
              position: 'top-right',
              autoClose: 2000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
              theme: 'light',
            });
          } else if (
            error.response?.data &&
            error.response?.data.message ===
              'You can only take 2 group subjects or bootcamp'
          ) {
            toast.error('Kamu Hanya Bisa Memilih 2 Bootcamp', {
              position: 'top-right',
              autoClose: 2000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
              theme: 'light',
            });
          } else {
            const errorMessage = error.response?.data.message;
            toast.error(`${errorMessage}`, {
              position: 'top-right',
              autoClose: 2000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
              progress: undefined,
              theme: 'light',
            });
          }
          setIsOpen(!isOpen);
        },
      });
    } catch (err) {
      return err;
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-lg flex flex-col justify-between">
      <div className="w-full p-4 relative">
        <Image
          src={thumbnail}
          loading="lazy"
          alt=""
          width={0}
          height={0}
          sizes="100vh"
          style={{
            width: 'auto',
            minWidth: '100%',
            height: '150px',
            objectFit: 'cover',
          }}
          className="rounded-lg"
        />
        <div
          className={`absolute top-6 right-6 text-white px-2 py-1 text-[10px] rounded-md font-semibold
        ${
          level === 1
            ? 'bg-blue-500'
            : level === 2
            ? 'bg-green-500'
            : 'bg-rose-500'
        }
        `}
        >
          <span>
            {level === 1
              ? ' Basic'
              : level === 2
              ? ' Intermediate'
              : ' Advance'}
          </span>
        </div>
      </div>
      <div className="pt-0 p-4 h-full flex flex-col justify-between">
        <div>
          {start_at && start_at && (
            <div className="text-warning-base text-xs rounded-md font-semibold w-max flex gap-1 items-center">
              <BiSolidCalendar size={18} className="-mt-0.5" />
              {new Date(start_at).toLocaleDateString('id-ID', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </div>
          )}
          <h5 className="my-2 text-lg font-bold tracking-tight text-gray-900 line-clamp-2">
            {name}
          </h5>
          <p className="text-sm text-gray-500 line-clamp-5">{description}</p>
        </div>
        <div className="flex items-center gap-2 w-full justify-between pt-8 flex-row">
          <Link href={brochure || ''} target="_blank" className="w-full">
            <Button
              type="button"
              className="inline-flex justify-center items-center w-full px-3 py-1.5 text-sm font-medium text-center text-primary-500 border-2 border-primary-500 rounded-lg hover:bg-gray-100 focus:ring-4 focus:outline-none focus:ring-blue-300 "
            >
              Detail
            </Button>
          </Link>
          <Button
            type="button"
            disabled={is_taken || !is_available || total_session === 0}
            className={`inline-flex justify-center items-center w-full px-3 py-2 text-sm font-medium text-center text-white bg-primary-500 rounded-lg hover:bg-primary-600 focus:ring-4 focus:outline-none focus:ring-blue-300 disabled:bg-gray-300 disabled:cursor-not-allowed
              ${is_taken ? '!bg-success-base/50' : ''}
            `}
            onClick={() => {
              setIsOpen(!isOpen);
            }}
          >
            {is_taken
              ? 'Terdaftar'
              : !is_available || total_session === 0
              ? 'Tidak Tersedia'
              : 'Daftar'}
          </Button>
        </div>
      </div>
      <TakeBootcampModal
        handleClick={handleTakeSubject}
        closeModal={() => setIsOpen(!isOpen)}
        isOpen={isOpen}
        isLoading={isLoading}
      />
      <PopupSuccess
        closeModal={() => {
          setIsSuccess(!isSuccess);
          router.push('/beranda');
        }}
        isOpen={isSuccess}
      />
    </div>
  );
}
