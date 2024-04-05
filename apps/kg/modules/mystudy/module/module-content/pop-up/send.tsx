'use client';
import { PopupModal } from '@kampus-gratis/components/molecules';
import { useQueryClient } from '@tanstack/react-query';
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
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const queryClient = useQueryClient();
  const { setPopupStatus, getPopupStatus } = usePopupConfirmModul();
  const { setConfirmModul } = useConfirmModul();
  const { mutate } = useSubmitModuleResumeById();

  function onSendHandler() {
    const payload: TModuleResumePayload = {
      id: moduleId,
      req: { module_answer: textareaRef.current?.value as string },
    };

    mutate(payload, {
      onSuccess: () => {
        toast.success('Selamat! Kamu Berhasil Menyelesaikan Modul');
        queryClient.invalidateQueries(['module-content-get']);
        setPopupStatus(false);
      },
      onError: (error) => {
        toast.error(
          error?.response?.data?.message || 'Gagal mengirimkan jawaban'
        );
      },
    });
  }

  return (
    <PopupModal
      onClose={() => setPopupStatus(false)}
      lookup={getPopupStatus}
      className="!h-max !w-[100%] text-md !py-0"
    >
      <h1 className="flex p-4 rounded-md bg-orange-base text-white w-full font-semibold">
        Materi apa yang kamu pelajari dari modul ini?
      </h1>
      <p className="text-neutral-400 text-sm my-3 text-start">
        Buatlah rangkuman pemahaman anda dari modul yang telah dipelajari,
        minimal 52 karakter dan maksimal 2048 karakter.
      </p>
      <div className="shadow flex justify-start p-2 w-full my-3">
        <textarea
          ref={textareaRef}
          className="w-full h-auto p-2 rounded-md outline-none min-h-[100px]"
          placeholder="Tulis materi yang kamu dapat"
        />
      </div>
      <p className="text-gray-400 text-sm text-start">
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
