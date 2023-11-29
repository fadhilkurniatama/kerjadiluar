import React, { useState } from 'react';
import { IoMdArrowBack } from 'react-icons/io';
import { toast } from 'react-toastify';

// Define types
interface Option {
  value: string;
  label: string;
}

interface Question {
  id: string;
  question: string;
  type: 'OPTION' | 'SCORE' | 'ESSAY';
  answers: number;
  options?: Option[];
}

interface QuizProps {
  questions: Question[];
}

const Quiz: React.FC<QuizProps> = ({ questions }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [answers, setAnswers] = useState<string[]>([]);

  const handleOptionSelect = (value: string) => {
    setSelectedOption(value);
  };

  const handleNextQuestion = () => {
    if (selectedOption !== null) {
      setAnswers([...answers, selectedOption]);
      setSelectedOption(null);
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      toast.error('Pilih Opsi Terlebih Dahulu!');
    }
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setAnswers(answers.slice(0, -1)); // Remove the last answer
    }
  };

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div>
      {currentQuestion ? (
        <div>
          <h2 className="text-xl font-semibold pt-5">
            {currentQuestion.question}
          </h2>
          <p className="text-sm text-slate-500">*Pilih salah satu</p>
          {currentQuestion.type === 'OPTION' && (
            <div className="flex flex-col gap-8 pt-6">
              {currentQuestion.options?.map((option, index) => (
                <div
                  key={index}
                  className="space-x-5 border py-3 px-3 rounded-lg"
                >
                  <input
                    type="radio"
                    id={option.value}
                    value={option.value}
                    checked={selectedOption === option.value}
                    onChange={() => handleOptionSelect(option.value)}
                  />
                  <label htmlFor={option.value}>{option.label}</label>
                </div>
              ))}
            </div>
          )}
          <div className="flex justify-between py-10">
            <button
              onClick={handleBack}
              className="flex place-items-center gap-3 text-blue-600"
            >
              <IoMdArrowBack /> Back
            </button>
            <button
              onClick={handleNextQuestion}
              className="px-5 py-1 bg-primary-400 hover:bg-primary-700 hover:transition rounded-md text-white"
            >
              Selanjutnya
            </button>
          </div>
        </div>
      ) : (
        <div>
          <h2>Quiz Completed!</h2>
          <p>Answers: {answers.join(', ')}</p>
        </div>
      )}
    </div>
  );
};

// Sample data
const apiQuestions: Question[] = [
  {
    id: '7fa60683-ce1b-4777-bc6c-d8779f72ce28',
    question: 'Instruktur menerangkan konsep pada modul dengan jelas',
    type: 'OPTION',
    answers: 1,
  },
  {
    id: 'b0e95b0d-fbbe-45e7-978a-1d82bf1a489a',
    question: 'Alur penjelasan instruktur runut dan mudah dipahami',
    type: 'OPTION',
    answers: 1,
  },
  {
    id: 'd0fe54ed-ff2a-4c19-8b3d-f68f7687dfc0',
    question: 'Instruktur memberikan contoh praktis nyata yang mudah dipahami',
    type: 'OPTION',
    answers: 1,
  },
  {
    id: '56e5bcc1-483b-4cfb-ba64-c7804c22ccde',
    question:
      'Instruktur menyampaikan materi dengan detail, didukung gambar, video dan animasi yang tepat',
    type: 'OPTION',
    answers: 1,
  },
  {
    id: '5ce09560-030a-4367-8a34-b799d384012b',
    question: 'Kualitas Materi Ajar',
    type: 'OPTION',
    answers: 1,
  },
  {
    id: 'cfe19978-2918-45bd-9ae5-7d8dd0c037e3',
    question: 'Kualitas Pengajar',
    type: 'OPTION',
    answers: 1,
  },
  {
    id: '58f3f426-285f-4516-a7a5-a1f4635e1759',
    question:
      'Tuliskan hal-hal yang ingin Anda sampaikan pada instruktur tersebut',
    type: 'ESSAY',
    answers: 1,
  },
];

// Map the API data to match the structure expected by the Quiz component
const formattedQuestions: Question[] = apiQuestions.map((q) => ({
  ...q,
  options: [
    { value: 'Sangat baik', label: 'Sangat baik' },
    { value: 'Baik', label: 'Baik' },
    { value: 'Cukup', label: 'Cukup' },
    { value: 'Buruk', label: 'Buruk' },
    { value: 'Sangat Buruk', label: 'Sangat Buruk' },
  ],
}));

// Render the Quiz component with the formatted data
const App: React.FC = () => {
  return (
    <div>
      <Quiz questions={formattedQuestions} />
    </div>
  );
};

export default App;
