'use client';

import { translateIndex } from '../../../../utils/quizFunction';

type TMultipleChoiceQuestion = {
  question: string;
  answers: { id: string; answer: string }[];
  selectedAnswer: { answer: string | null; status: string };
  onAnswerClick: (id: string) => void;
  currentQuestion: number;
};

const MultipleChoiceQuestion = ({
  question,
  answers,
  selectedAnswer,
  onAnswerClick,
  currentQuestion,
}: TMultipleChoiceQuestion) => {
  return (
    <div className="text-center flex flex-col items-center justify-center  mb-4">
      <p className="font-semibold text-xl  mb-10">
        {currentQuestion + 1}. {question}
      </p>
      {answers?.map((answer, index) => {
        return (
          <label
            key={index}
            className={`block mb-5 w-full md:max-w-[550px] md:w-[80%] py-3 rounded-md font-medium cursor-pointer border-2 tracking-wider ${
              selectedAnswer?.answer === answer?.id
                ? 'bg-primary-500 text-white border-transparent'
                : 'bg-white text-primary-500 border-primary-500'
            }`}
          >
            <input
              type="radio"
              name="answers"
              value={answer?.id}
              checked={selectedAnswer.answer === answer?.id}
              onChange={() => onAnswerClick(answer?.id)}
              className="mr-2 w-0 h-0"
            />
            {translateIndex(index.toString())}. {answer?.answer}
          </label>
        );
      })}
    </div>
  );
};

export default MultipleChoiceQuestion;
