'use client';

import { TQuizQuestionsAnswers, TQuizTakeItem } from '../../../../types/quiz';
import { FC, useEffect, useState } from 'react';
import MultipleChoiceQuestion from './MultipleChoiceQuestion';
import QuestionNavigation from './QuestionNavigation';
import QuestionList from './QuestionList';
import { quizTempData } from '../../../../utils/quizFunction';
import CountdownTimer from './CountDownTimer';
import { useRemainingTimeQuiz } from '../../../../hooks/mystudy/quiz/hook';
import { PopUpSubmit } from './Components/PopUpSubmit';

type TId = {
  id: string;
};

export const QuizTakeModule: FC<TId> = ({ id }) => {
  // const { data: quiz } = useGetQuizTakeById(id);
  const data = quizTempData as TQuizTakeItem;

  const [isFirstRender, setIsFirstRender] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [isAlreadySubmit, setIsAlreadySubmit] = useState(false);
  const [popUpSubmit, setPopUpSubmit] = useState(false);
  const [questionData, setDataQuestion] = useState<TQuizTakeItem>(
    data as TQuizTakeItem
  );

  const [selectedAnswers, setSelectedAnswers] = useState(() => {
    if (data) {
      // create empty array with length of questions_answers
      const emptyArray = Array(questionData?.questions_answers?.length).fill({
        answer: null,
        status: 'not-answered',
      });

      return emptyArray;
    }

    return [];
  });

  const { getRemainingTime } = useRemainingTimeQuiz();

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
    // get remaining time from local storage if exists
    if (data && typeof window !== 'undefined' && id) {
      const storedQuestionData = localStorage.getItem(`questionData-${id}`);

      if (storedQuestionData !== null) {
        setDataQuestion(JSON.parse(storedQuestionData));
      } else {
        localStorage.setItem(`questionData-${id}`, JSON.stringify(data));
        setDataQuestion(data);
      }
    }
  }, [data, id]);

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
      console.log('remove');

      localStorage.removeItem(`selectedAnswers-${id}`);
      localStorage.removeItem(`endTime-${id}`);
      localStorage.removeItem(`questionData-${id}`);
      setIsAlreadySubmit(true);
    }
    return 'submit';
  };

  const handleClosePopUpSubmit = () => {
    setPopUpSubmit(false);
  };

  const handleClickSubmit = () => {
    // submit when click kirim button
    setPopUpSubmit(false);
    // localStorage.removeItem(`selectedAnswers-${id}`);
    // localStorage.removeItem(`endTime-${id}`);
    // localStorage.removeItem(`questionData-${id}`);
  };

  return (
    <div className="bg-white py-14 px-10 rounded-lg flex md:gap-5 lg:gap-10">
      <div className="flex gap-8 w-full">
        <div className="flex flex-col p-8 border-neutral-300 border-[1px] rounded-2xl w-[calc(100%-400px)]">
          <MultipleChoiceQuestion
            question={
              questionData?.questions_answers[currentQuestion]?.question
            }
            answers={questionData?.questions_answers[currentQuestion]?.answers}
            selectedAnswer={selectedAnswers[currentQuestion]}
            onAnswerClick={handleAnswerClick}
            currentQuestion={currentQuestion}
          />
          <QuestionNavigation
            onPrevious={handlePrevious}
            onUndecided={handleUndecided}
            onNext={handleNext}
            currentQuestion={currentQuestion}
            lengthQuestions={questionData?.questions_answers?.length}
            handleSubmit={() => setPopUpSubmit(true)}
          />
        </div>
        <div className="w-[400px] flex flex-col gap-4">
          <QuestionList
            questions={questionData?.questions_answers}
            selectedAnswers={selectedAnswers}
            currentQuestion={currentQuestion}
            onQuestionClick={handleQuestionClick}
          />
          <CountdownTimer
            duration={questionData?.duration}
            onSubmit={handleSubmit}
            isAlreadySubmit={isAlreadySubmit}
            id={id}
          />
        </div>
      </div>
      <PopUpSubmit
        isOpen={popUpSubmit}
        setIsOpen={setPopUpSubmit}
        closeModal={handleClosePopUpSubmit}
        openModal={() => setPopUpSubmit(true)}
        handleClickSubmit={handleClickSubmit}
        CountdownTimer={
          <CountdownTimer
            duration={questionData?.duration}
            onSubmit={handleSubmit}
            isAlreadySubmit={isAlreadySubmit}
            id={id}
          />
        }
      />
    </div>
  );
};
