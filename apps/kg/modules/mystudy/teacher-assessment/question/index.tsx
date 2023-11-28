import React, { useState } from 'react';
import Question from '../component/card';

const QuestionOfAssesment: React.FC = () => {
  const [questions, setQuestions] = useState([
    {
      id: 1,
      text: 'What is the capital of France?',
      options: ['Berlin', 'Paris', 'Madrid', 'Rome'],
      correctAnswer: 'Paris',
    },
    {
      id: 2,
      text: 'Which planet is known as the Red Planet?',
      options: ['Earth', 'Mars', 'Jupiter', 'Venus'],
      correctAnswer: 'Mars',
    },
    {
      id: 3,
      text: 'What is the largest mammal in the world?',
      options: ['Elephant', 'Blue Whale', 'Giraffe', 'Hippopotamus'],
      correctAnswer: 'Blue Whale',
    },
    {
      id: 4,
      text: 'Which planet is known as the Red Planet?',
      options: ['Earth', 'Mars', 'Jupiter', 'Venus'],
      correctAnswer: 'Mars',
    },
    {
      id: 5,

      text: 'What is the capital of France?',
      options: ['Berlin', 'Paris', 'Madrid', 'Rome'],
      correctAnswer: 'Paris',
    },
  ]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);

  const handleAnswer = (selectedAnswer: any) => {
    if (selectedAnswer === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    setCurrentQuestion(currentQuestion + 1);
  };
  return (
    <div className="flex flex-col p-4">
      <div>
        <h1>test</h1>
      </div>
      <div>
        {currentQuestion < questions.length ? (
          <Question
            question={questions[currentQuestion]}
            onAnswer={handleAnswer}
          />
        ) : (
          <div>
            <h2>Quiz completed!</h2>
            <p>
              Your score: {score} out of {questions.length}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuestionOfAssesment;
