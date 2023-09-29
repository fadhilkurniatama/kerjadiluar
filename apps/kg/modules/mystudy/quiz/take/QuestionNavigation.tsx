import { BiChevronLeft, BiChevronRight } from 'react-icons/bi';
import { BsExclamationCircle } from 'react-icons/bs';
import { FcNext, FcPrevious } from 'react-icons/fc';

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
    <div className="flex justify-center items-center gap-3 mb-4">
      <button
        className=" flex items-center justify-center bg-blue-500 hover:bg-blue-700 text-white font-bold py-3 px-2 w-[160px] rounded"
        onClick={onPrevious}
      >
        <BiChevronLeft className="w-6 h-6 inline-block mr-1 text-white" />
        Sebelumnya
      </button>
      <button
        className=" flex items-center justify-center bg-yellow-500 hover:bg-yellow-700 text-white font-bold py-3 px-2 w-[160px] rounded"
        onClick={onUndecided}
      >
        <BsExclamationCircle className="w-6 h-6 inline-block mr-2 text-white" />
        Ragu-ragu
      </button>
      <button
        className=" flex items-center justify-center bg-blue-500 hover:bg-blue-700 text-white font-bold py-3 px-2 w-[160px] rounded"
        onClick={onNext}
      >
        Selanjutnya
        <BiChevronRight className="w-6 h-6 inline-block ml-1 text-white" />
      </button>
    </div>
  );
};

export default QuestionNavigation;
