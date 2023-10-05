import { usePathname } from 'next/navigation';
import { useQuizQuitPopup } from '../../../../hooks/mystudy/quiz/hook';
import { FC, ReactElement, Fragment, useEffect } from 'react';
import { MdChevronRight } from 'react-icons/md';

type TParams = {
  params: {
    quizId: string;
    subjectName: string;
    subjectId: string;
    sessionId: string;
  };
};

export const QuizTakeBreadCrumb: FC<TParams> = ({ params }): ReactElement => {
  const { subjectName, subjectId, sessionId, quizId } = params;
  const { getQuizQuitPopup, setQuizQuitPopup } = useQuizQuitPopup();

  const prevPath = usePathname();

  useEffect(() => {
    if (prevPath.includes('nilai-quiz')) {
      setQuizQuitPopup({
        ...getQuizQuitPopup,
        prevPath: prevPath,
        quizTakeId: quizId,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prevPath]);

  const quizTakeBreadCrumb = [
    {
      name: 'Beranda',
      link: '/',
    },
    {
      name: 'Studi-ku',
      link: '/studi-ku',
    },
    {
      name: decodeURIComponent(subjectName.replace(/\+/g, ' ')),
      link: `/studi-ku/${subjectName}/${subjectId}`,
    },
    {
      name: 'Kuis',
      link: `/studi-ku/${subjectName}/${subjectId}/kuis/${sessionId}`,
    },
    {
      name: 'Mulai',
      link: '#',
    },
  ];
  function onClickHandler(link: string) {
    setQuizQuitPopup({ ...getQuizQuitPopup, link, status: true });
  }

  return (
    <div
      className="w-full px-8 md:px-14 lg:px-16 py-4 !font-extrabold text-xs md:text-sm bg-neutral-50"
      aria-label="Breadcrumb"
    >
      <div className="w-full max-w-[1440px] mx-auto">
        <ol className="flex w-full items-center gap-x-2">
          {quizTakeBreadCrumb.map((crumb, index) => {
            const isLastItem = index === quizTakeBreadCrumb.length - 1;
            if (!isLastItem) {
              return (
                <Fragment key={index}>
                  <button
                    key={index}
                    onClick={() => onClickHandler(crumb.link)}
                    className="inline-flex text-primary-500 text-sm font-semibold items-center"
                  >
                    {crumb.name}
                  </button>
                  <MdChevronRight className="text-xl text-neutral-400" />
                </Fragment>
              );
            } else {
              return (
                <button key={index}>
                  <span className="text-neutral-400 text-sm font-semibold cursor-default">
                    {crumb.name}
                  </span>
                </button>
              );
            }
          })}
        </ol>
      </div>
    </div>
  );
};
