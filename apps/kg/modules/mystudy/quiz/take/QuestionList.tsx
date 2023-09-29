'use client';

type TQuestionList = {
  questions: { id: string }[];
  currentQuestion: number;
  onQuestionClick: (index: number) => void;
  selectedAnswers: { answer: string; status: string }[];
};

const QuestionList = ({
  questions,
  currentQuestion,
  onQuestionClick,
  selectedAnswers,
}: TQuestionList) => {
  return (
    <div className="flex flex-col gap-8 border-[2px] border-neutral-300 rounded-xl p-8">
      <h4 className="text-lg font-semibold">Daftar Soal:</h4>
      <div className="flex flex-wrap gap-2">
        {questions?.map((question, index) => {
          console.log(selectedAnswers[index]);

          return (
            <button
              key={index}
              onClick={() => onQuestionClick(index)}
              className={`mr-2 mb-2 w-[48px] h-[48px] border-[2px] p-2 rounded ${
                selectedAnswers[index]?.status === 'answered'
                  ? 'bg-primary-500 text-white border-transparent'
                  : selectedAnswers[index]?.status === 'not-answered'
                  ? 'bg-white text-primary-500 border-primary-500'
                  : 'bg-yellow-500 text-white border-transparent'
              } ${index === currentQuestion && 'font-bold'}`}
            >
              {index + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuestionList;
