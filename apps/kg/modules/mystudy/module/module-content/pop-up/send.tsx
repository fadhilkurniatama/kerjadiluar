'use client';
import { PopupModal } from '@kampus-gratis/components/molecules';
import { FC, ReactElement, useRef } from 'react';
import { toast } from 'react-hot-toast';
import 'react-toastify/dist/ReactToastify.css';
import {
  useConfirmModul,
  usePopupConfirmModul,
  useSubmitModuleResumeById,
} from '../../../../../hooks/mystudy/module/hook';
import { TModuleResumePayload } from '../../../../../types/module-content';
import { ModuleButton } from '../../components/button';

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
        toast.success('Selamat! Kamu Berhasil Menyelesaikan Modul');
      },
      onError: (error) => {
        toast.error(
          'Kamu harus menonton semua video hingga selesai untuk menyelesaikan modul'
        );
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
      <h1 className="flex p-4 rounded-md bg-orange-base text-white w-full font-semibold">
        Materi apa yang kamu pelajari dari modul ini?
      </h1>
      <div className="shadow flex justify-start p-2 w-full my-3">
        <input
          ref={inputRef}
          className="w-full h-auto lg:p-5 p-2 rounded-md outline-none"
          type="text"
          placeholder="Tulis materi yang kamu dapat disini..."
        />
      </div>
      <p className="text-gray-400 text-sm">
        Materi kamu akan di-review oleh dosen atau pembimbing kamu. Pastikan
        kamu mengisi dengan sesuai!
      </p>
      <div className="py-4 flex w-full justify-end items-end">
        <ModuleButton
          onClick={onSendHandler}
          text="Kirim"
          color="blue"
          size="base"
          disabled={false}
        />
      </div>
    </PopupModal>
  );
};
