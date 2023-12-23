import { FC, Fragment, ReactElement } from 'react';
// import { DiscussionPostOption } from "./post/option";
// import { useGetCommentById } from "./hooks";
// import { ReplySection } from "./ReplySection";
import { DiscussionCard } from '../discussionCard';
import { DiscussionPostOption } from '../discussionPostOption';
import {
  useGetAllComment,
  useGetCommentById,
} from '../../../../hooks/ruang-diskusi/hooks';
import { useGetComments } from '../../../../hooks/mystudy/discussion/hooks';
import { ReplySection } from '../replySection';
import {
  TDiscussionItem,
  TDiscussionComment,
} from '../../../../types/mystudy-discussions';
type TCommentProps = {
  subject_id: string;
  session_id: string;
  discussion_id: string;
};

export const CommentSection: FC<TCommentProps> = ({
  subject_id,
  session_id,
  discussion_id,
}): ReactElement => {
  const { data } = useGetComments(subject_id, session_id, discussion_id);
  const listCommentData = data?.data?.comments;
  function daysAgo(days: string) {
    const today = new Date();
    const msInDay = 24 * 60 * 60 * 1000;
    const createdOn = new Date(days);
    createdOn.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    return String((+today - +createdOn) / msInDay);
  }
  return (
    <Fragment>
      {listCommentData?.map((comment: TDiscussionComment, index: number) => {
        return (
          <section
            key={`comment-${index}`}
            className="pl-6 mb-10 md:pl-8 lg:pl-14"
          >
            <DiscussionCard
              avatar={comment.author.avatar}
              hasImage={comment.image ? true : false}
              countLikes={comment.likes}
              time={comment.time_elapsed}
              id={comment.id}
              isLiked={comment.is_liked}
              discussionId={discussion_id}
              subjectId={subject_id}
              sessionId={session_id}
              // time={`${daysAgo(comment.created_at)} Hari yang lalu`}
              type="comment"
              userName={comment.author.full_name}
              text={comment.content}
              imgSource={comment.image}
              session={`Pertemuan ${data?.data?.detail.session_no}`}
              option={
                <DiscussionPostOption
                  type="comment"
                  author_id={comment.author.id}
                  comment_id={comment.id}
                  discussion_id={discussion_id}
                  reply_id=""
                />
              }
            >
              <h1 className="mb-6 text-sm font-bold md:mb-8 lg:mb-10 text-[#106FA4]">
                {comment?.replies} balasan
              </h1>
              <ReplySection
                subject_id={subject_id}
                session_id={session_id}
                discussion_id={discussion_id}
                comment_id={comment.id}
                key={index}
              />

              {/* <ReplySection data={comment.comment_replies} /> */}
              {/* {comment.comment_replies.map((reply, index) => (
                <div
                  key={`reply-${index}`}
                  className="pl-6 mb-10 md:pl-8 lg:pl-14"
                >
                  <DiscussionCard
                    avatar={reply.author.avatar}
                    hasImage={reply.image ? true : false}
                    countLikes={reply.likes}
                    // time={reply.time_elapsed}
                    discussionId={id}
                    id={reply.id}
                    isLiked={reply.isLiked}
                    time={`${daysAgo(reply.created_at)} Hari yang lalu`}
                    type="reply"
                    userName={reply.author.full_name}
                    text={reply.content}
                    title={data?.data?.title}
                    imgSource={reply.image}
                    session="Pertemuan 1"
                    option={
                      <DiscussionPostOption
                        type="reply"
                        author_id={reply.user_id}
                        id={reply.id}
                        discussion_id={id}
                        comment_id={comment.id}
                      />
                    }
                  ></DiscussionCard>
                </div>
              ))} */}
            </DiscussionCard>
          </section>
        );
      })}
    </Fragment>
  );
};
