'use client';

import { FC, ReactElement, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MdArrowDropDown, MdMonitor } from 'react-icons/md';
import { TDataSession } from '../../../../types/subjectDetails';
import imgDoneIcon from '../../../../public/images/mystudy/subject-details/done-icon.svg';
import imgLockIcon from '../../../../public/images/mystudy/subject-details/lock-icon.svg';
import imgModuleIcon from '../../../../public/images/mystudy/subject-details/module-icon.svg';
import imgQuizIcon from '../../../../public/images/mystudy/subject-details/quiz-icon.svg';
import imgAssignmentIcon from '../../../../public/images/mystudy/subject-details/assignment-icon.svg';
import imgDiscussionIcon from '../../../../public/images/mystudy/subject-details/discussion-icon.svg';
import { usePathname } from 'next/navigation';
import { IoChatboxEllipses, IoDocumentText } from 'react-icons/io5';
import { BsQuestionCircle } from 'react-icons/bs';
import { FaClipboardList, FaUserEdit } from 'react-icons/fa';
import { TbCloudSearch } from 'react-icons/tb';

export const SessionSection: FC<{ session: TDataSession; index: number }> = ({
  session,
  index,
}): ReactElement => {
  const [isOpen, setIsOpen] = useState('');
  const pathname = usePathname();

  function isProgressFinished(status: string) {
    let isFinished = false;
    session.progress.map((progress) => {
      if (
        progress.type.includes(status) &&
        progress.status.includes('FINISHED')
      ) {
        isFinished = true;
      }
    });

    return isFinished;
    // return session.progress.some((progress) => progress.type === status);
  }

  const dataModule = [
    {
      title: 'Module',
      type: 'MODULE',
      icon: <IoDocumentText className="text-primary-500 text-xl" />,
      link: `${pathname}/modul-${index + 1}/${session.id}`,
    },
    {
      title: 'Quiz',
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
    {
      title: 'Refleksi Eksplorasi',
      type: 'EXPLORATION_REFLECTION',
      icon: <TbCloudSearch className="text-orange-500 text-xl" />,
      link: `${pathname}/refleksi-eksplorasi/${session.id}`,
    },
    {
      title: 'Penilaian Pengajar',
      type: 'TEACHER_ASSESSMENT',
      icon: <FaUserEdit className="text-teal-500 text-xl" />,
      link: `${pathname}/penilaian-pengajar/${session.id}`,
    },
  ];

  return (
    <div key={index} className="flex flex-col">
      <button
        onClick={() =>
          isOpen == ''
            ? setIsOpen(`Accordion-${session.session_no}`)
            : setIsOpen('')
        }
        disabled={session.is_locked}
        className={`px-[30px] py-[14px] flex justify-between items-center rounded-lg text-white cursor-pointer ${
          !session.is_locked
            ? 'bg-primary-500 hover:opacity-80'
            : 'bg-neutral-500 cursor-auto'
        }`}
      >
        <p className="text-lg font-medium">Pertemuan {session.session_no}</p>
        {!session.is_locked ? (
          <MdArrowDropDown
            className={`text-3xl relative ${isOpen ? 'rotate-180' : ''}`}
          />
        ) : (
          <Image
            src={imgLockIcon}
            alt=""
            className={`relative ${isOpen ? 'rotate-180' : ''}`}
          />
        )}
      </button>

      {/* CONTENT */}
      {isOpen === `Accordion-${session.session_no}` ? (
        <div className="w-[94%] mx-auto">
          <div className="h-[60px] items-center flex justify-between border-b border-neutral-300 pl-[21px] pr-[40.5px]">
            <div className="flex gap-x-6">
              <Image src={imgModuleIcon} alt="module" />
              <Link
                href={`${pathname}/modul-${index + 1}/${session.id}`}
                className="text-base text-neutral-800 hover:underline"
              >
                Modul
              </Link>
            </div>
            <div>
              {isProgressFinished('MODULE') && (
                <Image src={imgDoneIcon} alt="done" />
              )}
            </div>
          </div>
          <div className="h-[60px] items-center flex justify-between border-b border-neutral-300 pl-[21px] pr-[40.5px]">
            <div className="flex gap-x-6">
              <Image src={imgQuizIcon} alt="quiz" />
              <Link
                href={`${pathname}/kuis/${session.id}`}
                className="text-base text-neutral-800 hover:underline"
              >
                Quiz
              </Link>
            </div>
            <div>
              {isProgressFinished('QUIZ') && (
                <Image src={imgDoneIcon} alt="done" />
              )}
            </div>
          </div>
          <div className="h-[60px] items-center flex justify-between border-b border-neutral-300 pl-[21px] pr-[40.5px]">
            <div className="flex gap-x-6">
              <Image src={imgAssignmentIcon} alt="assignment" />
              <Link
                href={`${pathname}/tugas/${session.id}`}
                className="text-base text-neutral-800 hover:underline"
              >
                Tugas
              </Link>
            </div>
            <div>
              {isProgressFinished('ASSIGNMENT') && (
                <Image src={imgDoneIcon} alt="done" />
              )}
            </div>
          </div>
          <div className="h-[60px] items-center flex justify-between border-b border-neutral-300 pl-[21px] pr-[40.5px]">
            <div className="flex gap-x-6">
              <Image src={imgDiscussionIcon} alt="discussion" />
              <Link
                href={`${pathname}/diskusi/${session.id}`}
                className="text-base text-neutral-800 hover:underline"
              >
                Diskusi
              </Link>
            </div>
            <div>
              {isProgressFinished('DISSCUSSION') && (
                <Image src={imgDoneIcon} alt="done" />
              )}
            </div>
          </div>
          <div className="h-[60px] items-center flex justify-between border-b border-neutral-300 pl-[21px] pr-[40.5px]">
            <div className="flex gap-x-6">
              <Image src={imgDiscussionIcon} alt="discussion" />
              <Link
                href={`${pathname}/live-mentoring/${session.id}`}
                className="text-base text-neutral-800 hover:underline"
              >
                Live Mentoring
              </Link>
            </div>
            <div>
              {isProgressFinished('MENTORING') && (
                <Image src={imgDoneIcon} alt="done" />
              )}
            </div>
          </div>
          <div className="h-[60px] items-center flex justify-between border-b border-neutral-300 pl-[21px] pr-[40.5px]">
            <div className="flex gap-x-6">
              <Image src={imgDiscussionIcon} alt="discussion" />
              <Link
                href={`${pathname}/refleksi-eksplorasi/${session.id}`}
                className="text-base text-neutral-800 hover:underline"
              >
                Refleksi Eksplorasi
              </Link>
            </div>
            <div>
              {isProgressFinished('MENTORING') && (
                <Image src={imgDoneIcon} alt="done" />
              )}
            </div>
          </div>
        </div>
      ) : (
        ''
      )}
    </div>
  );
};
