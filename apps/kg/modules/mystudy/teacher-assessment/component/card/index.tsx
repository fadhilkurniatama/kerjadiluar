import React, { useState, ChangeEvent, FormEvent } from 'react';

interface QuestionProps {
  question: {
    text: string;
    options: string[];
  };
  onAnswer: (selectedAnswer: string) => void;
}

const Question: React.FC<QuestionProps> = ({ question, onAnswer }) => {
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);

  const handleOptionChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSelectedAnswer(e.target.value);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onAnswer(selectedAnswer);

    // Move to the next question
    setCurrentQuestionIndex((prevIndex) => prevIndex + 1);
    // Clear the selected answer for the next question
    setSelectedAnswer('');
  };

  return (
    <div>
      <h2>{question.text}</h2>
      <h1 className="text-sm text-slate-500">*Pilih Satu</h1>
      <form onSubmit={handleSubmit}>
        {question.options.map((option, index) => (
          <div key={index}>
            <div className="mt-5 gap-5 rounded-xl flex pt-5 pb-5 pl-5 border place-items-center bg-white">
              <input
                type="radio"
                value={option}
                checked={selectedAnswer === option}
                onChange={handleOptionChange}
              />

              <div>
                <label>{option}</label>
              </div>
            </div>
          </div>
        ))}
        <div className="w-full pt-5 pb-5 flex justify-end">
          <button
            type="submit"
            className="px-5 py-1 bg-primary-500 rounded-md text-white"
          >
            Selanjutnya
          </button>
        </div>
      </form>
    </div>
  );
};

export default Question;
