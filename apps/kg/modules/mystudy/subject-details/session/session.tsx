'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FC, ReactElement, useState } from 'react';
import { toast } from 'react-hot-toast';
import { BsQuestionCircleFill } from 'react-icons/bs';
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
        return toast.error('Pertemuan ini belum dibuka');
      }
      return toast.error('Pertemuan ini belum dibuka');
    }
    setIsOpen(
      isOpen === `Accordion-${session.no}` ? '' : `Accordion-${session.no}`
    );
  };

  const dataModule = [
    {
      title: 'Jurnal',
      type: 'MODULE',
      icon: <IoDocumentText className="text-blue-500 text-xl" />,
      link: ``,
      subItemKey: 'modules',
    },
    {
      title: 'Modul',
      type: 'MODULE',
      icon: <IoDocumentText className="text-blue-500 text-xl" />,
      link: ``,
      subItemKey: 'modules',
    },
    {
      title: 'Kuis',
      type: 'QUIZ',
      icon: <BsQuestionCircleFill className="text-yellow-500 text-xl" />,
      link: ``,
      subItemKey: 'quizzes',
    },
    {
      title: 'Tugas Individu',
      type: 'ASSIGNMENT',
      icon: <FaClipboardList className="text-red-500 text-xl" />,
      link: ``,
      subItemKey: 'assignments',
    },
    {
      title: 'Tugas Kelompok',
      type: 'ASSIGNMENT',
      icon: <FaClipboardList className="text-red-500 text-xl" />,
      link: ``,
      subItemKey: 'assignments',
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
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <button
        onClick={() => handleOnClick()}
        className={`w-full px-6 py-4 text-white text-left font-semibold flex justify-between items-center ${
          session.is_locked || !isSessionStarted()
            ? 'bg-gray-500'
            : 'bg-primary-500'
        }`}
      >
        <span>
          {index + 1}. {session.title}
          {session.is_locked && session.start_at
            ? ` - ${new Date(session.start_at).toLocaleDateString('id-ID', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}`
            : ''}
        </span>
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

      {isOpen === `Accordion-${session.no}` && (
        <div className="p-4 pb-0">
          {dataModule.map((item, moduleIndex) => {
            const progressItem = session.progress.find(
              (p) => p.type === item.type
            );
            const isLocked = isProgressFinished(item.type) === 'LOCKED';
            return (
              <div key={moduleIndex} className="mb-4 last:mb-0">
                <div
                  className={`flex items-center justify-between gap-3 pb-4 ${
                    item.type === 'LIVE_MENTORING' ? '' : 'border-b'
                  } border-gray-200`}
                >
                  <div className="flex items-center gap-4">
                    {item.icon}
                    <Link
                      href={isLocked || !item.link ? '' : item.link}
                      aria-disabled={isLocked}
                      className={`font-medium ${
                        isLocked
                          ? 'text-gray-400 cursor-default'
                          : 'text-gray-800'
                      }
                      ${
                        item.link && !isLocked
                          ? 'hover:underline'
                          : 'cursor-default'
                      }
                      `}
                    >
                      {item.title}
                    </Link>
                  </div>
                  <div>
                    {isLocked ? (
                      <IoIosLock className="text-gray-400" size={24} />
                    ) : item.type === 'ASSESSMENT' ||
                      (item.type === 'REFLECTION' &&
                        isProgressFinished(item.type) === 'FINISHED') ? (
                      <FaCircleCheck
                        className="text-green-600 mr-0.5"
                        size={20}
                      />
                    ) : null}
                  </div>
                </div>
                {progressItem &&
                  item.subItemKey &&
                  progressItem[item.subItemKey] && (
                    <div className="ml-6 pl-2 border-b border-gray-200">
                      {progressItem[item.subItemKey].map(
                        (subItem: any, subIndex: number) => (
                          <div
                            key={subIndex}
                            className="flex justify-between items-center py-4 border-b border-gray-100 last:border-b-0"
                          >
                            <div className="flex items-center gap-2">
                              <span
                                className={`
                                  ${
                                    isLocked ? 'text-gray-400' : 'text-gray-800'
                                  }
                                `}
                              >
                                {progressItem.type === 'MODULE' ? (
                                  <IoDocumentText className="" size={20} />
                                ) : progressItem.type === 'QUIZ' ? (
                                  <BsQuestionCircleFill
                                    className=""
                                    size={18}
                                  />
                                ) : progressItem.type === 'ASSIGNMENT' ? (
                                  <FaClipboardList className="" size={20} />
                                ) : null}
                              </span>
                              {isLocked ? (
                                <span className="text-sm text-gray-400">
                                  {subItem.title}
                                </span>
                              ) : (
                                <Link
                                  href={`
                                    ${
                                      progressItem.type === 'MODULE'
                                        ? `${pathname}/session/${session.id}/modul/${subItem.id}`
                                        : progressItem.type === 'QUIZ'
                                        ? `${pathname}/session/${session.id}/kuis/${subItem.id}`
                                        : progressItem.type === 'ASSIGNMENT'
                                        ? `${pathname}/session/${session.id}/tugas/${subItem.id}`
                                        : ''
                                    }
                                    `}
                                  className="text-sm text-gray-600 hover:underline"
                                >
                                  {subItem.title}
                                </Link>
                              )}
                            </div>
                            <span
                              className={`text-sm font-medium ${
                                isLocked
                                  ? 'text-gray-400'
                                  : subItem.status === 'FINISHED'
                                  ? 'text-green-600'
                                  : subItem.status === 'FAILED'
                                  ? 'text-red-500'
                                  : subItem.status === 'PENDING'
                                  ? 'text-blue-500'
                                  : 'text-gray-400'
                              }`}
                            >
                              {isLocked ? (
                                'LOCKED'
                              ) : isProgressFinished(item.type) ===
                                'FINISHED' ? (
                                <FaCircleCheck
                                  className="text-green-600 mr-0.5"
                                  size={20}
                                />
                              ) : isProgressFinished(item.type) === 'FAILED' ? (
                                <IoCloseCircle
                                  className="text-red-500"
                                  size={24}
                                />
                              ) : isLocked ? (
                                <IoIosLock
                                  className="text-gray-400"
                                  size={24}
                                />
                              ) : null}
                            </span>
                          </div>
                        )
                      )}
                    </div>
                  )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
