'use client';
import { FC, ReactElement, useRef } from 'react';
import { usePopupConfirmModul } from '../../../../../hooks/mystudy/module/hook';
import { useConfirmModul } from '../../../../../hooks/mystudy/module/hook';
import { PopupModal } from '@kampus-gratis/components/molecules';
import { ModuleButton } from '../../components/button';
import { useSubmitModuleResumeById } from '../../../../../hooks/mystudy/module/hook';
import { TModuleResumePayload } from '../../../../../types/module-content';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export const ModulePopup: FC<{ moduleId: string }> = ({
  moduleId,
}): ReactElement => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { setPopupStatus, getPopupStatus } = usePopupConfirmModul();
  const { setConfirmModul } = useConfirmModul();
  const { mutate } = useSubmitModuleResumeById();

  function onSendHandler() {
    const payload: TModuleResumePayload = {
      id: moduleId,
      req: { module_answer: inputRef.current?.value as string },
    };
    mutate(payload, {
      onSuccess: () => {
        toast.success('Selamat! Kamu Berhasil Menyelesaikan Modul', {
          position: 'top-right',
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: 'light',
        });
      },
      onError: (error) => {
        toast.error(error?.response?.data?.message, {
          position: 'top-right',
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          theme: 'light',
          progress: undefined,
        });
      },
    });
    setPopupStatus(false);
    setConfirmModul(true);
  }

  return (
    <PopupModal
      onClose={() => setPopupStatus(false)}
      lookup={getPopupStatus}
      className="!h-60 !w-[100%] text-md"
    >
      <h1 className="flex p-4 pt-2 rounded-md bg-yellow-400 text-white w-full">
        Apa Pelajaran yang kamu pelajari hari ini?
      </h1>
      <div className="shadow flex justify-start p-2 w-full my-3">
        <input
          ref={inputRef}
          className="w-full h-auto lg:p-5 p-2 rounded-md outline-none"
          type="text"
          placeholder="Tulis materi yang kamu dapat disini..."
        />
      </div>
      <p className="text-gray-400 lg:text-lg text-sm">
        Materi kamu akan di-review oleh dosen atau pembimbing kamu. Pastikan
        kamu mengisi dengan sesuai!
      </p>
      <div className="p-4 flex w-full justify-end items-end">
        <ModuleButton
          onClick={onSendHandler}
          text="Kirim"
          color="yellow"
          size="base"
          disabled={false}
        />
      </div>
    </PopupModal>
  );
};
