import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { BsCalendar } from 'react-icons/bs';
import ModalConfirmation from '../../../common/modal-confirmation';
import SelectMember from './select-member';

export default function CardTeam() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const onSubmit = () => {
    router.push(`/roleplay-dan-assesmen/roleplay/detail`);
  };

  return (
    <>
      <div className="border rounded-xl flex gap-4 w-full px-4 py-6">
        <div className="w-full">
          <p className="font-medium">Tim Roleplay 1</p>
          <div className="space-y-2 py-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <SelectMember
                key={index}
                text={`Anggota ${index + 1}`}
                placeholder="Pilih Rekan"
              />
            ))}
            <div className="flex gap-2">
              <div className="flex w-full">
                <div className="flex-shrink-0 z-10 inline-flex items-center py-2.5 px-4 text-sm font-medium text-center text-gray-500 bg-gray-100 border border-gray-300 rounded-s-lg hover:bg-gray-200 focus:ring-4 focus:outline-none focus:ring-gray-100">
                  <BsCalendar className="mr-2" />
                  Tanggal
                </div>
                <input
                  type="date"
                  className="appearance-none bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-e-lg border-s-gray-100 dark:border-s-gray-700 border-s-2 focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                />
              </div>
              <div className="flex w-full">
                <div className="flex-shrink-0 z-10 inline-flex items-center py-2.5 px-4 text-sm font-medium text-center text-gray-500 bg-gray-100 border border-gray-300 rounded-s-lg hover:bg-gray-200 focus:ring-4 focus:outline-none focus:ring-gray-100">
                  <BsCalendar className="mr-2" />
                  Waktu
                </div>
                <input
                  type="time"
                  className="appearance-none bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-e-lg border-s-gray-100 dark:border-s-gray-700 border-s-2 focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="w-full">
          <p className="font-medium">Catatan</p>
          <div className="py-4">
            <textarea
              className="w-full border rounded-lg p-2 resize-none"
              placeholder="Tulis catatan disini"
              rows={7}
            ></textarea>
            <button
              className="bg-primary-500 text-white rounded-lg w-full py-2 mt-2"
              onClick={() => setIsOpen(true)}
            >
              Konfirmasi
            </button>
          </div>
        </div>
      </div>
      <ModalConfirmation
        text="Apakah anda yakin ingin membuat tim ini?"
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        onSubmit={onSubmit}
      />
    </>
  );
}
