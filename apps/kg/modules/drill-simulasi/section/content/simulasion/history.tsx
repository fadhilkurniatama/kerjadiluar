import { FC, ReactElement, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Done from '../../../../../assets/drill-simulasi/assigned-done.svg';
import drillDummy from '../../../../../assets/drill-simulasi/dummy-drill.svg';
import simulasiDone from '../../../../../assets/drill-simulasi/dummy-success.svg';
import simulasiChecked from '../../../../../assets/drill-simulasi/simulasi-checked.svg';
import {
  useGetHistorySimulation,
  usePopupSubmissionStatus,
} from '../../../../../hooks/drill-simulasi/hook';
import { PopupModal } from '@kampus-gratis/components/molecules';
import { THistoryItem } from '../../../../../types/drillSimulasi';
import { dataHistory } from '../../../constant';
import simulasiNull from '../../../../../assets/drill-simulasi/simualasi-null.svg';

export const HistorySimulasion: FC = (): ReactElement => {
  const { data } = useGetHistorySimulation();
  const getHistory = data?.data;
  console.log('history: ', getHistory);
  const { setPopupStatus, getPopupStatus } = usePopupSubmissionStatus();
  const [selectedItemDate, setSelectedItemDate] = useState<string>('');
  const [selectedItemTime, setSelectedItemTime] = useState<string>('');

  return (
    <div className="md:px-6 py-0 mb-20">
      <>
        {getHistory?.length === 0 ? (
          <div className="flex flex-col align-center items-center ">
            <Image src={simulasiNull} alt="simulasi-null" />
            <h1 className="text-black mb-20">
              Belum ada history simulasi yang tersedia.
            </h1>
          </div>
        ) : (
          <>
            {getHistory?.map((items: THistoryItem, i: any) => {
              const formatDate = (dateString: string) => {
                const date = new Date(dateString);
                const formattedDate = new Intl.DateTimeFormat('id', {
                  dateStyle: 'full',
                }).format(date);
                const time = dateString.slice(11, 16);
                console.log(formattedDate);
                console.log(time);
                return { formattedDate, time };
              };
              const { formattedDate, time } = formatDate(items.picked_schedule);
              return (
                <>
                  <div
                    key={i}
                    className={`flex flex-col md:flex-row bg-white rounded-lg drop-shadow-lg relative justify-between  mb-5 md:items-center lg:py-3 px-6 lg:px-0 ${
                      items.status === 'FINISHED' ? 'cursor-pointer' : ''
                    }`}
                    onClick={() => {
                      if (items.status === 'FINISHED') {
                        setSelectedItemDate(formattedDate);
                        setSelectedItemTime(time);
                      }
                      setPopupStatus(items.status === 'FINISHED');
                    }}
                  >
                    <div
                      className={`flex absolute -left-0 top-0 rounded-tl-lg rounded-bl-lg h-full w-2 ${
                        items.status === 'FINISHED'
                          ? 'bg-success-500'
                          : 'bg-yellow-500'
                      }`}
                    />
                    <div className="flex lg:flex-row flex-col items-start lg:items-center ">
                      <Image
                        alt="Image"
                        src={drillDummy}
                        className="w-max object-contain md:ml-10 mx-auto mt-5 lg:mt-0 rounded-[8px]"
                      />
                      <div className="banner md:px-8 px-0 md:py-6 py-4">
                        <h1 className="md:text-[20px] text-[18px] font-[700] dark:text-white text-neutral-800">
                          {items.topic}
                        </h1>
                        <p className="text-neutral-base font-[400] md:text-[16px] text-[14px] lg:mt-3 md:mt-2 mt-0">
                          {items.assessor_name}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col md:items-center items-start mr-6 md:mr-0 md:px-8 px-0 mb-7 md:py-0 md:mt-3">
                      {items.status === 'FINISHED' ? (
                        <div className="flex md:flex-col flex-row gap-3 md:gap-0 items-center ">
                          <Image
                            alt="Image"
                            src={Done}
                            className="md:mt-3 mt-0 md:w-[21px] w-[19px]"
                          />

                          <p className="md:text-[16px] text-[14px] font-[600] text-success-500">
                            Selesai
                          </p>
                        </div>
                      ) : (
                        <Link
                          href={`/simulasi-drill-dan-assestment/perubahan-jadwal/${items.id}`}
                        >
                          <button className="bg-yellow-500 text-white md:text-[14px] text-[12px] font-[600] rounded-[8px] px-2 md:px-4 py-2 md:py-3 w-max md:mt-3 mt-0">
                            Ajukan Perubahan Jadwal
                          </button>
                        </Link>
                      )}

                      <div className="flex flex-row text-neutral-800  md:text-[16px] text-[14px] font-[400] mt-2  ">
                        <p>{items?.picked_schedule.slice(0, 11)}</p>
                        <p className="px-2">|</p>
                        <p>{items?.picked_schedule.slice(11, 16)}</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <PopupModal
                      icon={simulasiChecked}
                      image={simulasiDone}
                      stylePopup={
                        'font-[700] text-[16px] md:text-[20px] lg:text-[23.4px]'
                      }
                      lookup={getPopupStatus}
                      className="!h-85 w-[100%] text-md py-10"
                      onClose={() => setPopupStatus(false)}
                    >
                      <center>
                        <Image
                          className="-mt-10"
                          src={simulasiDone}
                          alt="done"
                        />
                      </center>
                      <p className="text-black font-[700] lg:text-[20px] md:text-[18px]">
                        Anda Telah Selesai Melakukan Simulasi!
                        <p className=" text-neutral-base font-[600] text-[20px]">
                          Kamu telah melakukan simulasi di hari
                          <span className="text-neutral-500 ">
                            {' '}
                            {selectedItemDate} Pukul {selectedItemTime} WIB
                          </span>
                        </p>
                      </p>
                    </PopupModal>
                  </div>
                </>
              );
            })}
          </>
        )}
      </>
    </div>
  );
};
