import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useState } from 'react';
import { toast } from 'react-hot-toast';
import {
  FaCheckCircle,
  FaClipboardList,
  FaHourglassHalf,
  FaRegCalendarAlt,
  FaUserEdit,
} from 'react-icons/fa';
import { IoIosLock } from 'react-icons/io';
import {
  IoChatboxEllipses,
  IoCloseCircle,
  IoDocumentText,
} from 'react-icons/io5';
import { MdArrowDropDown, MdMonitor, MdQuiz } from 'react-icons/md';
import { TbCloudSearch } from 'react-icons/tb';
import imgLockIcon from '../../../../public/images/mystudy/subject-details/lock-icon.svg';

type ProgressStatus = 'LOCKED' | 'FINISHED' | 'ONGOING' | 'FAILED' | 'GRADING';

type SubItem = {
  id: string;
  title: string;
  status: ProgressStatus;
};

type ProgressItem = {
  type: string;
  status: ProgressStatus;
  modules?: SubItem[];
  quizzes?: SubItem[];
  assignments?: SubItem[];
};

type Session = {
  id: string;
  title: string;
  no: number;
  type: string;
  start_at: string | null;
  is_locked: boolean;
  progress: ProgressItem[];
};

type SessionSectionProps = {
  session: Session | any;
  index: number;
  subjectSession: Session[];
};

export const SessionSection: React.FC<SessionSectionProps> = ({
  session,
  index,
  subjectSession,
}) => {
  const [isOpen, setIsOpen] = useState('');
  const pathname = usePathname();

  const isSessionStarted = () => {
    if (!session.start_at) {
      return false;
    }
    const currentDate = new Date();
    const sessionDate = new Date(session.start_at);
    return currentDate.getTime() > sessionDate.getTime();
  };

  const isSessionLocked = () => {
    return session.is_locked || (session.start_at && !isSessionStarted());
  };

  const handleOnClick = () => {
    if (isSessionLocked()) {
      toast.dismiss();
      const lastOnGoingSession = subjectSession
        .slice(0, index)
        .reverse()
        .find((s) => !s.is_locked && (!s.start_at || isSessionStarted()));
      if (lastOnGoingSession) {
        const lastOnGoingContent = lastOnGoingSession.progress.find(
          (p) => p.status === 'ONGOING'
        );
        if (lastOnGoingContent) {
          return toast.error(
            `Anda harus mengerjakan ${getTitle(
              lastOnGoingContent.type
            )} pada pertemuan ${lastOnGoingSession.no} terlebih dahulu`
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

  const getIcon = (type: string) => {
    switch (type) {
      case 'ATTENDANCE':
        return <FaRegCalendarAlt className="text-green-500 text-xl" />;
      case 'MODULE':
        return <IoDocumentText className="text-blue-500 text-xl" />;
      case 'QUIZ':
        return <MdQuiz className="text-yellow-500 text-xl" />;
      case 'ASSIGNMENT':
        return <FaClipboardList className="text-red-500 text-xl" />;
      case 'REFLECTION':
        return <TbCloudSearch className="text-orange-500 text-xl" />;
      case 'ASSESSMENT':
        return <FaUserEdit className="text-teal-500 text-xl" />;
      case 'DISSCUSSION':
        return <IoChatboxEllipses className="text-green-500 text-xl" />;
      case 'LIVE_MENTORING':
        return <MdMonitor className="text-blue-500 text-xl" />;
      default:
        return null;
    }
  };

  const getTitle = (type: string) => {
    switch (type) {
      case 'ATTENDANCE':
        return 'Kehadiran';
      case 'MODULE':
        return 'Modul';
      case 'QUIZ':
        return 'Kuis';
      case 'ASSIGNMENT':
        return 'Tugas Individu';
      case 'REFLECTION':
        return 'Refleksi Pembelajaran';
      case 'ASSESSMENT':
        return 'Penilaian Pengajar';
      case 'DISSCUSSION':
        return 'Diskusi Pertemuan';
      case 'LIVE_MENTORING':
        return 'Live Mentoring';
      default:
        return type;
    }
  };

  const getLink = (type: string) => {
    switch (type) {
      case 'ATTENDANCE':
      case 'MODULE':
      case 'QUIZ':
      case 'ASSIGNMENT':
        return '';
      case 'REFLECTION':
        return `${pathname}/refleksi-pembelajaran/${session.id}`;
      case 'ASSESSMENT':
        return `${pathname}/penilaian-pengajar/${session.id}`;
      case 'DISSCUSSION':
        return `${pathname}/diskusi/${session.id}`;
      case 'LIVE_MENTORING':
        return `${pathname}/live-mentoring/${session.id}`;
      default:
        return '#';
    }
  };

  const getSubItems = (item: ProgressItem): SubItem[] | undefined => {
    switch (item.type) {
      case 'MODULE':
        return item.modules;
      case 'QUIZ':
        return item.quizzes;
      case 'ASSIGNMENT':
        return item.assignments;
      default:
        return undefined;
    }
  };

  const renderProgressItem = (item: ProgressItem, moduleIndex: number) => {
    const isLocked = item.status === 'LOCKED';
    const subItems = getSubItems(item);
    const hasSubItems = subItems && subItems.length > 0;
    const shouldShowLock =
      isLocked ||
      (!hasSubItems && ['MODULE', 'QUIZ', 'ASSIGNMENT'].includes(item.type));
    const showIcon = !['MODULE', 'QUIZ', 'ASSIGNMENT'].includes(item.type);

    return (
      <div key={moduleIndex} className="mb-4 last:mb-0">
        <div
          className={`flex items-center justify-between gap-3 pb-4 ${
            item.type === 'LIVE_MENTORING' ? '' : 'border-b'
          } border-gray-200`}
        >
          <div className="flex items-center gap-4">
            {getIcon(item.type)}
            {shouldShowLock ? (
              <span className="font-medium text-gray-400 cursor-default">
                {getTitle(item.type)}
              </span>
            ) : hasSubItems || item.type === 'ATTENDANCE' ? (
              <span className="font-medium text-gray-800">
                {getTitle(item.type)}
              </span>
            ) : (
              <Link
                href={getLink(item.type)}
                className={`font-medium text-gray-800 hover:underline`}
              >
                {getTitle(item.type)}
              </Link>
            )}
          </div>
          {showIcon && (
            <span
              className={`text-sm font-medium ${
                isLocked
                  ? 'text-gray-400'
                  : item.status === 'FINISHED'
                  ? 'text-green-600'
                  : item.status === 'FAILED'
                  ? 'text-red-500'
                  : item.status === 'ONGOING'
                  ? 'text-blue-500'
                  : item.status === 'GRADING'
                  ? 'text-yellow-500'
                  : 'text-gray-400'
              }`}
            >
              {isLocked ? (
                <IoIosLock className="text-gray-400" size={24} />
              ) : item.status === 'FINISHED' ? (
                <FaCheckCircle className="text-green-600 mr-0.5" size={20} />
              ) : item.status === 'FAILED' ? (
                <IoCloseCircle className="text-red-500" size={24} />
              ) : item.status === 'GRADING' ? (
                <FaHourglassHalf className="text-yellow-500 mr-0.5" size={20} />
              ) : item.status === 'ONGOING' ? (
                <FaHourglassHalf className="text-blue-500 mr-0.5" size={20} />
              ) : null}
            </span>
          )}
        </div>

        {hasSubItems && (
          <div className="ml-6 pl-2 border-b border-gray-200">
            {subItems!.map((subItem, subIndex) => (
              <div
                key={subIndex}
                className="flex justify-between items-center py-4 border-b border-gray-100 last:border-b-0"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`
                      ${isLocked ? 'text-gray-400' : 'text-gray-800'}
                    `}
                  >
                    {getIcon(item.type)}
                  </span>
                  {isLocked ? (
                    <span className="text-sm text-gray-400">
                      {subItem.title}
                    </span>
                  ) : (
                    <Link
                      href={`${pathname}/session/${session.id}/${
                        item.type === 'MODULE'
                          ? 'modul'
                          : item.type === 'QUIZ'
                          ? 'kuis'
                          : 'tugas'
                      }/${subItem.id}`}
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
                      : subItem.status === 'ONGOING'
                      ? 'text-blue-500'
                      : subItem.status === 'GRADING'
                      ? 'text-yellow-500'
                      : 'text-gray-400'
                  }`}
                >
                  {isLocked ? (
                    'LOCKED'
                  ) : subItem.status === 'FINISHED' ? (
                    <FaCheckCircle
                      className="text-green-600 mr-0.5"
                      size={20}
                    />
                  ) : subItem.status === 'FAILED' ? (
                    <IoCloseCircle className="text-red-500" size={24} />
                  ) : subItem.status === 'GRADING' ? (
                    <FaHourglassHalf
                      className="text-yellow-500 mr-0.5"
                      size={20}
                    />
                  ) : isLocked ? (
                    <IoIosLock className="text-gray-400" size={24} />
                  ) : null}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderDiscussion = () => (
    <div className="mb-4 last:mb-0">
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-gray-200">
        <div className="flex items-center gap-4">
          {getIcon('DISSCUSSION')}
          <Link
            href={`${pathname}/diskusi/${session.id}`}
            className={`font-medium text-gray-800 hover:underline`}
          >
            {getTitle('DISSCUSSION')}
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <button
        onClick={handleOnClick}
        className={`w-full px-6 py-4 text-white text-left font-semibold flex justify-between items-center ${
          isSessionLocked() ? 'bg-gray-500' : 'bg-primary-500'
        }`}
      >
        <span>
          Pertemuan {index + 1}: {session.title}
          {session.start_at && isSessionLocked()
            ? ` - ${new Date(session.start_at).toLocaleDateString('id-ID', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}`
            : ''}
        </span>
        {isSessionLocked() ? (
          <Image src={imgLockIcon} alt="" className="relative" />
        ) : (
          <MdArrowDropDown
            className={`text-3xl relative ${isOpen ? 'rotate-180' : ''}`}
          />
        )}
      </button>

      {isOpen === `Accordion-${session.no}` && !isSessionLocked() && (
        <div className="p-4 pb-0">
          {session.progress.some(
            (item: { type: string }) => item.type === 'ATTENDANCE'
          ) &&
            renderProgressItem(
              session.progress.find(
                (item: { type: string }) => item.type === 'ATTENDANCE'
              ),
              -1
            )}

          {(() => {
            let hasRenderedDiscussion = false;
            return session.progress.map(
              (item: ProgressItem, moduleIndex: number) => {
                if (item.type === 'ATTENDANCE') return null; // Skip ATTENDANCE here as it's already rendered

                const isLastQuiz =
                  item.type === 'QUIZ' &&
                  session.progress
                    .slice(moduleIndex + 1)
                    .every(
                      (nextItem: { type: string }) => nextItem.type !== 'QUIZ'
                    );

                if (isLastQuiz) {
                  hasRenderedDiscussion = true;
                  return (
                    <React.Fragment key={moduleIndex}>
                      {renderProgressItem(item, moduleIndex)}
                      {renderDiscussion()}
                    </React.Fragment>
                  );
                }

                return renderProgressItem(item, moduleIndex);
              }
            );
          })()}
        </div>
      )}
    </div>
  );
};

export default SessionSection;
