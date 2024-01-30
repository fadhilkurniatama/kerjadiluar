import { Button } from '@kampus-gratis/components/atoms';
import { PopupModal } from '@kampus-gratis/components/molecules';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React from 'react';

interface PopupAdministrationProps {
  getAdministrasiKonversiModal: boolean;
  setAdministrasiKonversiModal: (val: boolean) => void;
  setAdministratsiKonversi: (val: boolean) => void;
}

export default function PopupAdministration({
  getAdministrasiKonversiModal,
  setAdministrasiKonversiModal,
  setAdministratsiKonversi,
}: PopupAdministrationProps & { children?: React.ReactNode }) {
  const router = useRouter();
  return (
    <PopupModal
      lookup={getAdministrasiKonversiModal}
      onClose={setAdministrasiKonversiModal(false)}
    >
      <div className="flex flex-col gap-4 items-center justify-center w-[50vw]">
        <Image
          src={'/images/administration.png'}
          width={200}
          height={200}
          alt={'administration'}
        />
        <h2 className="text-center text-2xl font-semibold mt-4">
          Administrasi
        </h2>
        <p className="text-center text-base">
          Kamu bisa memilih administrasi untuk Konversi dan tidak Konversi
        </p>
        <div className="flex flex-col gap-2 w-full mt-4">
          <Button
            type="button"
            className="bg-primary-500 py-4 w-1/2 mx-auto rounded-lg text-white font-medium"
            onClick={() => {
              setAdministratsiKonversi(false);
              setAdministrasiKonversiModal(false);
              router.push('/administrasi');
            }}
          >
            Tidak Konversi
          </Button>
          <Button
            type="button"
            className="border-2 border-primary-500 py-4 w-1/2 mx-auto rounded-lg text-primary-500 font-medium"
            onClick={() => {
              setAdministratsiKonversi(true);
              setAdministrasiKonversiModal(false);
              router.push('/administrasi');
            }}
          >
            Ajukan Konversi
          </Button>
        </div>
      </div>
    </PopupModal>
  );
}
