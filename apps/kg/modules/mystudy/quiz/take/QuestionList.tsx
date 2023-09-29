'use client';

type TQuestionList = {
  questions: { id: string }[];
  currentQuestion: number;
  onQuestionClick: (index: number) => void;
};

const QuestionList = ({
  questions,
  currentQuestion,
  onQuestionClick,
}: TQuestionList) => {
  return (
    <div>
      {questions?.map((question, index) => (
        <button
          key={question?.id}
          onClick={() => onQuestionClick(index)}
          className={`mr-2 mb-2 p-2 rounded ${
            currentQuestion === index
              ? 'bg-blue-500 text-white'
              : 'bg-yellow-500 text-black'
          }`}
        >
          {index + 1}
        </button>
      ))}
    </div>
  );
};

export default QuestionList;
