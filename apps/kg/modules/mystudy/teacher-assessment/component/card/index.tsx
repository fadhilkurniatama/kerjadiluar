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

  const handleOptionChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSelectedAnswer(e.target.value);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onAnswer(selectedAnswer);
  };

  return (
    <div>
      <h2>{question.text}</h2>
      <form onSubmit={handleSubmit}>
        {question.options.map((option, index) => (
          <div key={index}>
            <label>
              <input
                type="radio"
                value={option}
                checked={selectedAnswer === option}
                onChange={handleOptionChange}
              />
              {option}
            </label>
          </div>
        ))}
        <button type="submit">Next</button>
      </form>
    </div>
  );
};

export default Question;
