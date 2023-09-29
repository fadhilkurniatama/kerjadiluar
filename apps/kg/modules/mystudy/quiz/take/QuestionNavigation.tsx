type TQuestionParams = {
  onPrevious: () => void;
  onUndecided: () => void;
  onNext: () => void;
};

const QuestionNavigation = ({
  onPrevious,
  onUndecided,
  onNext,
}: TQuestionParams) => {
  return (
    <div className="flex justify-between mb-4">
      <button
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        onClick={onPrevious}
      >
        Previous
      </button>
      <button
        className="bg-yellow-500 hover:bg-yellow-700 text-white font-bold py-2 px-4 rounded"
        onClick={onUndecided}
      >
        Undecided
      </button>
      <button
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        onClick={onNext}
      >
        Next
      </button>
    </div>
  );
};

export default QuestionNavigation;
