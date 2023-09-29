'use client';

type TMultipleChoiceQuestion = {
  question: string;
  answers: { id: string; answer: string }[];
  selectedAnswer: string | null;
  onAnswerClick: (id: string) => void;
};

const MultipleChoiceQuestion = ({
  question,
  answers,
  selectedAnswer,
  onAnswerClick,
}: TMultipleChoiceQuestion) => {
  return (
    <div className="p-4 border rounded border-yellow-500 mb-4">
      <p className="font-bold mb-2">{question}</p>
      {answers?.map((answer) => (
        <label
          key={answer?.id}
          className={`block mb-2 cursor-pointer ${
            selectedAnswer === answer?.id ? 'text-blue-500' : 'text-yellow-500'
          }`}
        >
          <input
            type="radio"
            name="answers"
            value={answer?.id}
            checked={selectedAnswer === answer?.id}
            onChange={() => onAnswerClick(answer?.id)}
            className="mr-2"
          />
          {answer?.answer}
        </label>
      ))}
    </div>
  );
};

export default MultipleChoiceQuestion;
