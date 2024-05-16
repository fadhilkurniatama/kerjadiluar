'use client';
import { BreadCrumb, LoadingSpinner } from '@kampus-gratis/components/atoms';
import { Modal } from '@kampus-gratis/components/molecules';
import { StudiKuBreadCumbs } from 'apps/kg/utils/constantStudiKu';
import Image from 'next/image';
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from 'next/navigation';
import { DependencyList, useCallback, useEffect, useState } from 'react';
import { BiSolidLock } from 'react-icons/bi';
import { useRecoilState } from 'recoil';
import { useGetAllStudikuDiscussion } from '../../../hooks/mystudy/discussion/hooks';
import { useGetSubjectDetailsById } from '../../../hooks/mystudy/subject-detail/hook';
import { CommentSection } from './commentSection';
import { DiscussionCard } from './discussionCard';
import { DeleteConfirmationModal } from './modal/Delete-Confirmation';
import { PostCreateModal } from './modal/Post-Create';
import { PostEditModal } from './modal/Post-Edit';
import { PostEditCommentModal } from './modal/Post-Edit-Comment';
import { PostReportModal } from './modal/Post-Report';
import { ReportSuccessModal } from './modal/Report-Success';
import { isModalOpen, selectedOption } from './store';

export function useDebounce(
  effect: VoidFunction,
  dependencies: DependencyList,
  delay: number
): void {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const callback = useCallback(effect, dependencies);

  useEffect(() => {
    const timeout = setTimeout(callback, delay);
    return () => clearTimeout(timeout);
  }, [callback, delay]);
}

export const DiskusiStudikuModule = () => {
  const { subjectId, sessionId } = useParams();
  const searchParams = useSearchParams();
  const page = searchParams.get('page');
  const { data: dataSubject } = useGetSubjectDetailsById(subjectId as string);
  const [isOptionOpen, setOptionOpen] = useRecoilState(isModalOpen);
  const [getSelectedOption] = useRecoilState(selectedOption);
  const router = useRouter();
  const [pathname, setPathname] = useState(usePathname());
  const [selectedPertemuan, setSelectedPertemuan] = useState<string>(
    sessionId as string
  );
  const { data, isLoading } = useGetAllStudikuDiscussion(
    subjectId as string,
    selectedPertemuan
  );

  const listDiscussionData = data?.data?.discussions;

  const handlePertemuanSelect = (sessionID: string) => {
    const currentUrl = pathname;
    const updatedUrl = currentUrl.replace(sessionId as string, sessionID);
    setPathname(updatedUrl);
    router.push(updatedUrl);
  };

  const DiskusiStudikuBreadcrumb = [
    ...StudiKuBreadCumbs,
    {
      name: data?.data?.detail?.subject_name,
      link: `/studi-ku/${subjectId}`,
    },
    {
      name: 'Diskusi',
      link: `/studi-ku/${subjectId}/diskusi/${sessionId}`,
    },
  ];

  return (
    <>
      <BreadCrumb items={DiskusiStudikuBreadcrumb} bgColor="bg-neutral-50" />
      <div className="mx-auto md:flex-nowrap flex-wrap py-8 lg:py-14 w-full max-w-[1440px] flex  h-full md:min-h-[calc(100vh-192px)] justify-around ">
        <div className="flex flex-col rounded-md gap-3 min-w-[300px] md:w-[30%] w-full bg-neutral-50 p-5 h-fit md:min-h-[100vh]">
          {dataSubject?.data?.sessions?.map((session: any, index: number) => (
            <div
              key={session.id}
              className={`px-4 py-3 flex justify-between items-center rounded-md ${
                session.is_locked === false
                  ? 'bg-neutral-100 hover:bg-neutral-200 cursor-pointer'
                  : 'bg-neutral-50 text-neutral-400 cursor-not-allowed'
              } ${
                session.id === selectedPertemuan && '!bg-blue-base text-white'
              }`}
              onClick={() => {
                handlePertemuanSelect(session.id);
                setSelectedPertemuan(session.id);
              }}
            >
              <p>Pertemuan {index + 1}</p>
              {session.is_locked === true && (
                <BiSolidLock className="text-neutral-400" size={20} />
              )}
            </div>
          ))}
        </div>
        <div className=" flex w-full md:w-[60%] rounded-md">
          {listDiscussionData && listDiscussionData?.length > 0 ? (
            <div className="w-full bg-neutral-50 px-5">
              {listDiscussionData?.map((discussion, index) => {
                return (
                  <div
                    key={index}
                    className="p-2 m-3 border-2 border-gray-200 rounded-lg"
                  >
                    <DiscussionCard
                      avatar={discussion.author.avatar}
                      type="post"
                      hasImage={discussion.images[0] ? true : false}
                      imgSource={discussion.images}
                      countLikes={discussion.likes}
                      time={discussion.time_elapsed}
                      // time={`${daysAgo(discussion.created_at)} Hari yang lalu`}
                      userName={discussion.author.full_name}
                      // title={discussion.title}
                      text={discussion.content}
                      id={discussion.id}
                      session="Pertemuan 1"
                      option={<div></div>}
                      isLiked={discussion.is_liked}
                      discussionId={discussion.id}
                      subjectId={subjectId as string}
                      sessionId={selectedPertemuan}
                      commentId=""
                    >
                      <section>
                        <span className="mb-3 text-sm font-bold text-[#106FA4] mx-2">
                          {discussion?.comments} balasan
                        </span>
                        <CommentSection
                          subject_id={subjectId as string}
                          session_id={selectedPertemuan}
                          discussion_id={discussion.id}
                          key={index}
                        />
                      </section>
                    </DiscussionCard>
                  </div>
                );
              })}
            </div>
          ) : isLoading ? (
            <LoadingSpinner />
          ) : (
            <div className="flex flex-col justify-center items-center h-full w-full">
              <Image
                src="/images/dashboard/emptyMatkul.svg"
                width={280}
                height={280}
                alt="Empty"
              />
              <p>Belum ada diskusi pada pertemuan ini</p>
            </div>
          )}
        </div>

        <Modal
          withClose={false}
          hasImage={false}
          lookup={isOptionOpen}
          onClose={() => setOptionOpen(false)}
        >
          {getSelectedOption === 'create' && <PostCreateModal />}
          {getSelectedOption === 'editDiscussion' && <PostEditModal />}
          {getSelectedOption === 'editComment' && (
            <PostEditCommentModal
              type="comment"
              subject_id={subjectId as string}
              session_id={selectedPertemuan}
            />
          )}
          {getSelectedOption === 'editReply' && (
            <PostEditCommentModal
              type="reply"
              subject_id={subjectId as string}
              session_id={selectedPertemuan}
            />
          )}
          {getSelectedOption === 'reportDiscussion' && (
            <PostReportModal type="discussion" />
          )}
          {getSelectedOption === 'reportComment' && (
            <PostReportModal type="comment" />
          )}
          {getSelectedOption === 'reportSuccess' && <ReportSuccessModal />}
          {getSelectedOption === 'deleteDiscussion' && (
            <DeleteConfirmationModal
              type="discussion"
              subject_id={subjectId as string}
              session_id={selectedPertemuan}
            />
          )}
          {getSelectedOption === 'deleteComment' && (
            <DeleteConfirmationModal
              type="comment"
              subject_id={subjectId as string}
              session_id={selectedPertemuan}
            />
          )}
          {getSelectedOption === 'deleteReply' && (
            <DeleteConfirmationModal
              type="reply"
              subject_id={subjectId as string}
              session_id={selectedPertemuan}
            />
          )}
        </Modal>
      </div>
    </>
  );
};
