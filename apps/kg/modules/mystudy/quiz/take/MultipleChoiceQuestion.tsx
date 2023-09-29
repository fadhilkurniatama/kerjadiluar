'use client';

type TMultipleChoiceQuestion = {
  question: string;
  answers: { id: string; answer: string }[];
  selectedAnswer: string | null;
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
  const translateIndex = (index: string) => {
    switch (index) {
      case '0':
        return 'a';
      case '1':
        return 'b';
      case '2':
        return 'c';
      case '3':
        return 'd';
      case '4':
        return 'e';
      default:
        return 'f';
    }
  };
  return (
    <div className="text-center flex flex-col items-center justify-center  mb-4">
      <p className="font-semibold text-xl  mb-10">
        {currentQuestion + 1}. {question}
      </p>
      {answers?.map((answer, index) => (
        <label
          key={answer?.id}
          className={`block mb-5 max-w-[550px] w-[80%] py-3 rounded-md font-medium cursor-pointer border-2 tracking-wider ${
            selectedAnswer === answer?.id
              ? 'bg-primary-500 text-white border-transparent'
              : 'bg-white text-primary-500 border-primary-500'
          }`}
        >
          <input
            type="radio"
            name="answers"
            value={answer?.id}
            checked={selectedAnswer === answer?.id}
            onChange={() => onAnswerClick(answer?.id)}
            className="mr-2 w-0 h-0"
          />
          {translateIndex(index.toString())}. {answer?.answer}
        </label>
      ))}
    </div>
  );
};

export default MultipleChoiceQuestion;
