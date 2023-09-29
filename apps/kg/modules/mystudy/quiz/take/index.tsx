'use client';

import { TQuizQuestionsAnswers } from '../../../../types/quiz';
import { useGetQuizTakeById } from '../../../../hooks/mystudy/quiz/hook';
import { FC, useState } from 'react';
import MultipleChoiceQuestion from './MultipleChoiceQuestion';
import QuestionNavigation from './QuestionNavigation';
import QuestionList from './QuestionList';

type TId = {
  id: string;
};

type TUserAnswers = {
  question: string;
  answer: string;
  isDoubt: boolean;
};

export const QuizTakeModule: FC<TId> = ({ id }) => {
  const { data: quiz } = useGetQuizTakeById(id);
  const data = quiz?.data;
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState(() => {
    if (data) {
      return Array(data?.questions_answers?.length).fill(null);
    }

    return [];
  });

  const handleAnswerClick = (answerId: string) => {
    setSelectedAnswers((prevAnswers) =>
      prevAnswers.map((answer, index) =>
        index === currentQuestion ? answerId : answer
      )
    );
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleUndecided = () => {
    setSelectedAnswers((prevAnswers) =>
      prevAnswers.map((answer, index) =>
        index === currentQuestion ? 'undecided' : answer
      )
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

  console.log(data);

  return (
    <div className="bg-white py-14 px-10 rounded-lg flex md:gap-5 lg:gap-10">
      <div className="border-neutral-300 border-[1px] rounded-2xl p-8">
        <div className="w-3/4 pr-4">
          <MultipleChoiceQuestion
            question={data?.questions_answers[currentQuestion]?.question}
            answers={data?.questions_answers[currentQuestion]?.answers}
            selectedAnswer={selectedAnswers[currentQuestion]}
            onAnswerClick={handleAnswerClick}
          />
          <QuestionNavigation
            onPrevious={handlePrevious}
            onUndecided={handleUndecided}
            onNext={handleNext}
          />
        </div>
        <div className="w-1/4">
          <QuestionList
            questions={data?.questions_answers}
            currentQuestion={currentQuestion}
            onQuestionClick={handleQuestionClick}
          />
        </div>
      </div>
    </div>
  );
};
