'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FC, ReactElement, useState } from 'react';
import { toast } from 'react-hot-toast';
import { BsQuestionCircle } from 'react-icons/bs';
import { FaClipboardList, FaUserEdit } from 'react-icons/fa';
import { FaCircleCheck } from 'react-icons/fa6';
import { IoIosLock } from 'react-icons/io';
import {
  IoChatboxEllipses,
  IoCloseCircle,
  IoDocumentText,
} from 'react-icons/io5';
import { MdArrowDropDown, MdMonitor } from 'react-icons/md';
import { TbCloudSearch } from 'react-icons/tb';
import imgLockIcon from '../../../../public/images/mystudy/subject-details/lock-icon.svg';
import { TDataSession } from '../../../../types/subjectDetails';

export const SessionSection: FC<{
  session: TDataSession;
  index: number;
  subjectSession: TDataSession[];
}> = ({ session, index, subjectSession }): ReactElement => {
  const [isOpen, setIsOpen] = useState('');
  const pathname = usePathname();

  function isProgressFinished(status: string) {
    let isFinished = '';
    session.progress.map((progress) => {
      if (
        progress.type.includes(status) &&
        progress.status.includes('FINISHED')
      ) {
        isFinished = 'FINISHED';
      } else if (
        progress.type.includes(status) &&
        progress.status.includes('FAILED')
      ) {
        isFinished = 'FAILED';
      } else if (
        progress.type.includes(status) &&
        progress.status.includes('LOCKED')
      ) {
        isFinished = 'LOCKED';
      }
    });

    return isFinished;
  }

  const isSessionStarted = () => {
    if (!session.start_at) {
      return false;
    }

    const currentDate = new Date();
    const sessionDate = new Date(session.start_at);

    return currentDate.getTime() > sessionDate.getTime();
  };

  function isProgressOnGoing(progress: any[], status: string) {
    const foundProgress = progress.find((item) => item.type === status);
    return foundProgress ? foundProgress.status : 'NOT_FOUND';
  }

  const handleOnClick = () => {
    if (session.is_locked) {
      toast.dismiss();
      const lastOnGoingSession = subjectSession
        .slice(0, index)
        .reverse()
        .find((session) => !session.is_locked);
      if (lastOnGoingSession) {
        const lastOnGoingContent = dataModule.find(
          (item) =>
            isProgressOnGoing(lastOnGoingSession.progress, item.type) ===
            'ONGOING'
        );
        if (lastOnGoingContent) {
          return toast.error(
            `Anda harus mengerjakan ${lastOnGoingContent.title} pada pertemuan ${lastOnGoingSession.no} terlebih dahulu`
          );
        }
        return toast.error(`Pertemuan ini belum dibuka`);
      }
      return toast.error('Pertemuan ini belum dibuka');
    }
    setIsOpen(
      isOpen === `Accordion-${session.no}` ? '' : `Accordion-${session.no}`
    );
  };

  const dataModule = [
    {
      title: 'Module',
      type: 'MODULE',
      icon: <IoDocumentText className="text-primary-500 text-xl" />,
      link: `${pathname}/${session.id}`,
    },
    {
      title: 'Kuis',
      type: 'QUIZ',
      icon: <BsQuestionCircle className="text-yellow-500 text-xl" />,
      link: `${pathname}/kuis/${session.id}`,
    },
    {
      title: 'Tugas',
      type: 'ASSIGNMENT',
      icon: <FaClipboardList className="text-red-500 text-xl" />,
      link: `${pathname}/tugas/${session.id}`,
    },
    {
      title: 'Refleksi Pembelajaran',
      type: 'REFLECTION',
      icon: <TbCloudSearch className="text-orange-500 text-xl" />,
      link: `${pathname}/refleksi-pembelajaran/${session.id}`,
    },
    {
      title: 'Penilaian Pengajar',
      type: 'ASSESSMENT',
      icon: <FaUserEdit className="text-teal-500 text-xl" />,
      link: `${pathname}/penilaian-pengajar/${session.id}`,
    },
    {
      title: 'Diskusi Kuliah',
      type: 'DISSCUSSION',
      icon: <IoChatboxEllipses className="text-green-500 text-xl" />,
      link: `${pathname}/diskusi/${session.id}`,
    },
    {
      title: 'Live Mentoring',
      type: 'LIVE_MENTORING',
      icon: <MdMonitor className="text-blue-500 text-xl" />,
      link: `${pathname}/live-mentoring/${session.id}`,
    },
  ];

  return (
    <div key={index} className="flex flex-col">
      <button
        onClick={() => handleOnClick()}
        className={`px-[30px] py-[14px] flex justify-between items-center rounded-lg text-white ${
          session.is_locked || !isSessionStarted()
            ? 'bg-neutral-500 hover:opacity-90'
            : 'bg-primary-500 hover:opacity-80 cursor-pointer'
        }`}
      >
        <p className="text-lg font-medium text-start">
          {index + 1}
          {'. '} {session.title}
          {session.is_locked && session.start_at
            ? ` - ${new Date(session.start_at).toLocaleDateString('id-ID', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}`
            : ''}
        </p>
        {session.is_locked || !isSessionStarted() ? (
          <Image
            src={imgLockIcon}
            alt=""
            className={`relative ${isOpen ? 'rotate-180' : ''}`}
          />
        ) : (
          <MdArrowDropDown
            className={`text-3xl relative ${isOpen ? 'rotate-180' : ''}`}
          />
        )}
      </button>

      {/* CONTENT */}
      {isOpen === `Accordion-${session.no}` ? (
        <div className="w-[94%] mx-auto">
          {dataModule.map((item, index) => (
            <>
              <div
                key={index}
                className="h-[60px] items-center flex justify-between border-b border-neutral-300 pl-[21px] pr-[40.5px]"
              >
                <div className="flex gap-x-6">
                  {item.icon}
                  <Link
                    href={
                      isProgressFinished(item.type) === 'LOCKED'
                        ? ''
                        : item.link
                    }
                    aria-disabled={isProgressFinished(item.type) === 'LOCKED'}
                    className={`text-base 
                  ${
                    isProgressFinished(item.type) === 'LOCKED'
                      ? 'text-gray-400 cursor-default'
                      : 'text-neutral-800 hover:underline'
                  }
                  `}
                  >
                    {item.title}
                  </Link>
                </div>
                <div>
                  {isProgressFinished(item.type) === 'FINISHED' ? (
                    <FaCircleCheck
                      className="text-green-600 mr-0.5"
                      size={20}
                    />
                  ) : isProgressFinished(item.type) === 'FAILED' ? (
                    <IoCloseCircle className="text-red-500" size={24} />
                  ) : isProgressFinished(item.type) === 'LOCKED' ? (
                    <IoIosLock className="text-gray-400" size={24} />
                  ) : (
                    ''
                  )}
                </div>
              </div>
            </>
          ))}
        </div>
      ) : (
        ''
      )}
    </div>
  );
};
