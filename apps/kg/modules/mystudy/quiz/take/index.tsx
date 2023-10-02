'use client';

import { TQuizTakeItem } from '../../../../types/quiz';
import { FC, useEffect, useState } from 'react';
import MultipleChoiceQuestion from './MultipleChoiceQuestion';
import QuestionNavigation from './QuestionNavigation';
import QuestionList from './QuestionList';
import { quizTempData } from '../../../../utils/quizFunction';
import CountdownTimer from './CountDownTimer';
import { useRemainingTimeQuiz } from '../../../../hooks/mystudy/quiz/hook';

type TId = {
  id: string;
};

export const QuizTakeModule: FC<TId> = ({ id }) => {
  // const { data: quiz } = useGetQuizTakeById(id);
  const data = quizTempData as TQuizTakeItem;

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState(() => {
    if (data) {
      const emptyArray = Array(data?.questions_answers?.length).fill({
        answer: null,
        status: 'not-answered',
      });

      return emptyArray;
    }

    return [];
  });

  useEffect(() => {
    if (typeof window !== 'undefined' && id) {
      localStorage.setItem(
        `selectedAnswers-${id}`,
        JSON.stringify(selectedAnswers)
      );
    }
  }, [id, selectedAnswers]);

  const [isAlreadySubmit, setIsAlreadySubmit] = useState(false);
  const { getRemainingTime } = useRemainingTimeQuiz();

  const handleAnswerClick = (answerId: string) => {
    setSelectedAnswers((prevAnswers) =>
      prevAnswers.map((answer, index) => {
        if (index === currentQuestion) {
          return {
            answer: answerId,
            status: 'answered',
          };
        }
        console.log(answer);

        return answer;
      })
    );
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleUndecided = () => {
    setSelectedAnswers((prevAnswers) =>
      prevAnswers.map((answer, index) => {
        if (index === currentQuestion) {
          return {
            answer: answer.answer,
            status: 'undecided',
          };
        }

        return answer;
      })
    );
  };

  const handleNext = () => {
    if (currentQuestion < data?.questions_answers?.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handleQuestionClick = (index: number) => {
    setCurrentQuestion(index);
  };

  const handleSubmit = () => {
    // submit when time is up
    if (!isAlreadySubmit) {
      console.log('submit');
      localStorage.removeItem(`selectedAnswers-${id}`);
      localStorage.removeItem(`endTime-${id}`);
      setIsAlreadySubmit(true);
    }
    return 'submit';
  };

  const handleClickSubmit = () => {
    localStorage.removeItem(`selectedAnswers-${id}`);
    localStorage.removeItem(`endTime-${id}`);
  };

  return (
    <div className="bg-white py-14 px-10 rounded-lg flex md:gap-5 lg:gap-10">
      <div className="flex gap-8 w-full">
        <div className="flex flex-col p-8 border-neutral-300 border-[1px] rounded-2xl w-[calc(100%-400px)]">
          <MultipleChoiceQuestion
            question={data?.questions_answers[currentQuestion]?.question}
            answers={data?.questions_answers[currentQuestion]?.answers}
            selectedAnswer={selectedAnswers[currentQuestion]}
            onAnswerClick={handleAnswerClick}
            currentQuestion={currentQuestion}
          />
          <QuestionNavigation
            onPrevious={handlePrevious}
            onUndecided={handleUndecided}
            onNext={handleNext}
            currentQuestion={currentQuestion}
            lengthQuestions={data?.questions_answers?.length}
            handleSubmit={() => handleClickSubmit()}
          />
        </div>
        <div className="w-[400px] flex flex-col gap-4">
          <QuestionList
            questions={data?.questions_answers}
            selectedAnswers={selectedAnswers}
            currentQuestion={currentQuestion}
            onQuestionClick={handleQuestionClick}
          />
          <CountdownTimer
            duration={data?.duration}
            onSubmit={() => handleSubmit()}
            isAlreadySubmit={isAlreadySubmit}
            id={id}
          />
        </div>
      </div>
    </div>
  );
};
