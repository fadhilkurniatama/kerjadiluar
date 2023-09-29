'use client';
import { useGetAllDiscussion } from '../../../hooks/ruang-diskusi/hooks';
import { FC, ReactElement } from 'react';
import { AiOutlineSearch } from 'react-icons/ai';
import { IoMdAddCircleOutline } from 'react-icons/io';
import { DiscussionCard } from '../discussionCard';
import { FaTelegramPlane } from 'react-icons/fa';
import { DiscussionPostOption } from '../discussionPostOption';
import { useRecoilState } from 'recoil';
import { isModalOpen, selectedOption } from '../store';
import { CommentSection } from '../commentSection';
import { MdCameraAlt } from 'react-icons/md';
import { Modal } from '@kampus-gratis/components/molecules';
import { PostCreateModal } from '../modal/Post-Create';
import { PostEditModal } from '../modal/Post-Edit';
import { DeleteConfirmationModal } from '../modal/Delete-Confirmation';
import { CommentInput } from '../commentInput';
import { useProfile } from '../../../hooks/profile/hook';
import { PostReportModal } from '../modal/Post-Report';
import { ReportSuccessModal } from '../modal/Report-Success';
import { PostEditCommentModal } from '../modal/Post-Edit-Comment';

export const DiscussionContent: FC = (): ReactElement => {
  const [isOptionOpen, setOptionOpen] = useRecoilState(isModalOpen);
  const [getSelectedOption, setSelectedOption] = useRecoilState(selectedOption);

  const { data: user } = useProfile();
  // console.log(user?.data?.user?.id);
  const { data } = useGetAllDiscussion('100', 'LATEST');
  const listDiscussionData = data?.data;
  function daysAgo(days: string) {
    const today = new Date();
    const msInDay = 24 * 60 * 60 * 1000;
    const createdOn = new Date(days);
    createdOn.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    return String((+today - +createdOn) / msInDay);
  }

  return (
    <div className="px-8 py-8 mx-8 my-8 bg-white rounded-md shadow-sm md:mx-14 lg:mx-16 md:px-14 lg:px-16">
      <section className="flex flex-wrap items-center justify-between w-full mb-6 md:flex-nowrap gap-x-2 gap-y-3">
        <label
          htmlFor="searchDiscussion"
          className="flex  px-3 w-full gap-4 items-center rounded-md shadow-sm  bg-neutral-100  text-neutral-500 h-[42px] lg:h-[50px]"
        >
          <AiOutlineSearch className="text-xl md:text-2xl text-neutral-500 " />
          <input
            type="text"
            className="w-full px-2 text-xs outline-none bg-neutral-100 text-neutral-700 md:text-sm"
            id="searchDiscussion"
            placeholder="Cari Topik Diskusi"
          />
        </label>
        <section className="w-full md:w-[200px] gap-10 lg:w-[200px] h-[42px] lg:h-[50px] flex justify-start md:justify-end">
          <button
            type="button"
            className="relative z-10 flex items-center justify-center w-full gap-2 py-4 text-sm font-bold transition-colors duration-300 ease-in-out border-2 rounded-md border-version2-500 disabled:bg-[#106FA4]-200/70 disabled:border-none bg-[#106FA4] text-neutral-100 hover:opacity-50 hover:border-version2-300"
            onClick={() => {
              setOptionOpen(true);
              setSelectedOption('create');
            }}
          >
            <IoMdAddCircleOutline className="text-xl text-neutral-50" />
            <h1>Buat Diskusi</h1>
          </button>
        </section>
      </section>
      <section className="relative w-full py-4">
        {/* {console.log(listDiscussionData)} */}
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
                title={discussion.title}
                text={discussion.content}
                id={discussion.id}
                option={
                  <DiscussionPostOption
                    discussion_id={discussion.id}
                    id={discussion.id as unknown as string}
                    author_id={discussion.user_id}
                    comment_id=""
                    type="discussion"
                  />
                }
                isLiked={discussion.isLiked}
              >
                <section>
                  <h1 className="mb-6 text-sm font-bold md:mb-8 lg:mb-10 text-[#106FA4]">
                    {discussion?.comments} balasan
                  </h1>
                  <CommentSection id={discussion.id} key={index} />
                </section>
              </DiscussionCard>
            </div>
          );
        })}
      </section>
      <Modal
        withClose={false}
        hasImage={false}
        lookup={isOptionOpen}
        onClose={() => setOptionOpen(false)}
      >
        {getSelectedOption === 'create' && <PostCreateModal />}
        {getSelectedOption === 'editDiscussion' && <PostEditModal />}
        {getSelectedOption === 'editComment' && (
          <PostEditCommentModal type="comment" />
        )}
        {getSelectedOption === 'editReply' && (
          <PostEditCommentModal type="reply" />
        )}
        {getSelectedOption === 'reportDiscussion' && (
          <PostReportModal type="discussion" />
        )}
        {getSelectedOption === 'reportComment' && (
          <PostReportModal type="comment" />
        )}
        {getSelectedOption === 'reportSuccess' && <ReportSuccessModal />}
        {getSelectedOption === 'deleteDiscussion' && (
          <DeleteConfirmationModal type="discussion" />
        )}
        {getSelectedOption === 'deleteComment' && (
          <DeleteConfirmationModal type="comment" />
        )}
        {getSelectedOption === 'deleteReply' && (
          <DeleteConfirmationModal type="reply" />
        )}
      </Modal>
    </div>
  );
};
