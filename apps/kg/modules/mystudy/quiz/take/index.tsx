'use client';

import { TQuizQuestionsAnswers, TQuizTakeItem } from '../../../../types/quiz';
import { FC, useEffect, useState } from 'react';
import MultipleChoiceQuestion from './MultipleChoiceQuestion';
import QuestionNavigation from './QuestionNavigation';
import QuestionList from './QuestionList';
import { quizTempData } from '../../../../utils/quizFunction';
import CountdownTimer from './CountDownTimer';
import {
  useGetQuizTakeById,
  useRemainingTimeQuiz,
  useSubmitQuiz,
} from '../../../../hooks/mystudy/quiz/hook';
import { PopUpSubmit } from './PopUpSubmit';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

type TId = {
  id: string;
};

export const QuizTakeModule: FC<TId> = ({ id }) => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const lengthQuestion = searchParams.get('total_question');
  const { data } = useGetQuizTakeById(id);
  const { mutate } = useSubmitQuiz();
  // const data = quizTempData as TQuizTakeItem;

  const [isFirstRender, setIsFirstRender] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [isAlreadySubmit, setIsAlreadySubmit] = useState(false);
  const [popUpSubmit, setPopUpSubmit] = useState(false);
  const [questionData, setDataQuestion] = useState<TQuizTakeItem>(
    data as TQuizTakeItem
  );

  const [selectedAnswers, setSelectedAnswers] = useState(() => {
    // create empty array with length of questions_answers

    const emptyArray = Array(Number(lengthQuestion)).fill({
      answer: '',
      id: '',
      status: 'not-answered',
    });

    return emptyArray;
  });

  useEffect(() => {
    // get selected answers from local storage if exists
    if (typeof window !== 'undefined' && id && !isFirstRender) {
      const storedSelectedAnswers = localStorage.getItem(
        `selectedAnswers-${id}`
      );

      if (storedSelectedAnswers !== null) {
        setSelectedAnswers(JSON.parse(storedSelectedAnswers));
        setIsFirstRender(true);
      }
    }
  }, [id, isFirstRender]);

  useEffect(() => {
    // save selected answers to local storage
    if (typeof window !== 'undefined' && id) {
      localStorage.setItem(
        `selectedAnswers-${id}`,
        JSON.stringify(selectedAnswers)
      );
    }
  }, [id, selectedAnswers]);

  const handleAnswerClick = (answerId: string) => {
    // set selected answer
    setSelectedAnswers((prevAnswers: any) =>
      prevAnswers.map((answer: any, index: number) => {
        if (index === currentQuestion) {
          return {
            answer: answerId,
            status: 'answered',
          };
        }
        return answer;
      })
    );
  };

  const handlePrevious = () => {
    // go to previous question
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleUndecided = () => {
    // set undecided answer
    setSelectedAnswers((prevAnswers: any) =>
      prevAnswers.map((answer: any, index: number) => {
        if (index === currentQuestion) {
          return {
            answer: answer.answer,
            id: answer.id,
            status: 'undecided',
          };
        }

        return answer;
      })
    );
  };

  const handleNext = () => {
    // go to next question
    if (currentQuestion < questionData?.questions_answers?.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handleQuestionClick = (index: number) => {
    setCurrentQuestion(index);
  };

  const handleSubmit = () => {
    // submit when time is up
    if (!isAlreadySubmit) {
      const answers = {
        questions_answers: data?.data?.questions_answers.map(
          (question: TQuizQuestionsAnswers) => ({
            question: question.id,
            answer: question.answers.find((answer) =>
              selectedAnswers.some((selected) => selected.answer === answer.id)
            ),
          })
        ),
      };

      console.log(answers);

      // localStorage.removeItem(`selectedAnswers-${id}`);
      // localStorage.removeItem(`endTime-${id}`);
      // localStorage.removeItem(`questionData-${id}`);
      // setIsAlreadySubmit(true);
    }
    return 'submit';
  };

  const handleClosePopUpSubmit = () => {
    setPopUpSubmit(false);
  };

  const handleClickSubmit = () => {
    // submit when click kirim button

    const answers = {
      id: id,
      req: {
        questions_answers: data?.data?.questions_answers.map(
          (question: TQuizQuestionsAnswers) => ({
            question: question.id,
            answer: question.answers.find((answer) =>
              selectedAnswers.some((selected) => selected.answer === answer.id)
            )?.id,
          })
        ),
      },
    };

    mutate(answers, {
      onSuccess: () => {
        router.push(`${pathname}/nilai-quiz`);
      },
    });
    console.log(answers);
    // setPopUpSubmit(false);
    // localStorage.removeItem(`selectedAnswers-${id}`);
    // localStorage.removeItem(`endTime-${id}`);
    // localStorage.removeItem(`questionData-${id}`);
  };

  console.log(data?.data?.questions_answers[currentQuestion]);

  return (
    <div className="bg-white py-14 px-10 rounded-lg flex md:gap-5 lg:gap-10">
      <div className="flex gap-8 w-full">
        {data && (
          <>
            <div className="flex flex-col p-8 border-neutral-300 border-[1px] rounded-2xl w-[calc(100%-400px)]">
              <MultipleChoiceQuestion
                question={
                  data?.data?.questions_answers[currentQuestion]?.question
                }
                answers={data?.data?.questions_answers[currentQuestion].answers}
                selectedAnswer={selectedAnswers[currentQuestion]}
                onAnswerClick={handleAnswerClick}
                currentQuestion={currentQuestion}
              />
              <QuestionNavigation
                onPrevious={handlePrevious}
                onUndecided={handleUndecided}
                onNext={handleNext}
                currentQuestion={currentQuestion}
                lengthQuestions={data?.data?.questions_answers?.length}
                handleSubmit={() => setPopUpSubmit(true)}
              />
            </div>
          </>
        )}
        <div className="w-[400px] flex flex-col gap-4">
          <QuestionList
            questions={data?.data?.questions_answers}
            selectedAnswers={selectedAnswers}
            currentQuestion={currentQuestion}
            onQuestionClick={handleQuestionClick}
          />
          {data && (
            <>
              <CountdownTimer
                duration={Number(data?.data?.duration)}
                onSubmit={handleSubmit}
                isAlreadySubmit={isAlreadySubmit}
                id={id}
              />
            </>
          )}
        </div>
      </div>
      <PopUpSubmit
        isOpen={popUpSubmit}
        setIsOpen={setPopUpSubmit}
        closeModal={handleClosePopUpSubmit}
        openModal={() => setPopUpSubmit(true)}
        handleClickSubmit={handleClickSubmit}
      />
    </div>
  );
};
