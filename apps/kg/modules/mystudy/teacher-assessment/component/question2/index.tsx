'use client';
import { PopupModal } from '@kampus-gratis/components/molecules';
import React, { useState } from 'react';
import { IoChevronBackSharp } from 'react-icons/io5';

interface Question {
  id: string;
  question: string;
  type: 'OPTION' | 'SCORE' | 'ESSAY';
  answers: number[];
}

interface QuizProps {
  questions?: Question[]; // Make questions optional
}

const QuizComponent: React.FC<QuizProps> = ({ questions = [] }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: number }>({});
  const [showPopup, setShowPopup] = useState(false);

  const handleNext = () => {
    setCurrentQuestionIndex((prevIndex) => prevIndex + 1);
  };

  const handlePrev = () => {
    setCurrentQuestionIndex((prevIndex) => prevIndex - 1);
  };

  const handleAnswer = (answer: number) => {
    setAnswers((prevAnswers) => ({
      ...prevAnswers,
      [questions[currentQuestionIndex].id]: answer,
    }));
  };
  const handleFinish = () => {
    setShowPopup(true);
  };

  const renderQuestion = () => {
    const currentQuestion = questions[currentQuestionIndex];

    if (!currentQuestion) {
      return <div>Question not found</div>;
    }

    return (
      <div>
        <h2 className="text-xl font-semibold pt-5">
          {currentQuestion.question}
        </h2>
        <h3 className="text-sm text-slate-500">*Pilih salah satu</h3>
        {currentQuestion.type === 'OPTION' && (
          <div>
            {currentQuestion.answers.map((option) => (
              <div key={option}>
                <div className="flex space-x-5 border-2 my-4 px-3 py-2 rounded">
                  <input
                    type="radio"
                    id={`${currentQuestion.id}-${option}`}
                    name={`${currentQuestion.id}-options`}
                    value={option}
                    onChange={() => handleAnswer(option)}
                    checked={answers[currentQuestion.id] === option}
                  />
                  <label htmlFor={`${currentQuestion.id}-${option}`}>
                    {option === 1
                      ? 'Sangat Baik'
                      : option === 2
                      ? 'Baik'
                      : option === 3
                      ? 'Biasa Saja'
                      : option === 4
                      ? 'Tidak Baik'
                      : 'Sangat Tidak Baik'}
                  </label>
                </div>
              </div>
            ))}
          </div>
        )}
        {currentQuestion.type === 'SCORE' && (
          <div>
            <div className="flex border-2 gap-10 px-4 pb-6 pt-7 my-2 rounded justify-center">
              <h1 className="text-slate-500">Kurang Baik</h1>
              {currentQuestion.answers.map((score) => (
                <div key={score} className="flex flex-col">
                  <input
                    type="radio"
                    id={`${currentQuestion.id}-${score}`}
                    name={`${currentQuestion.id}-options`}
                    value={score}
                    onChange={() => handleAnswer(score)}
                    checked={answers[currentQuestion.id] === score}
                    className="cursor-pointer"
                  />
                  <label htmlFor={`${currentQuestion.id}-${score}`}>
                    {score}
                  </label>
                </div>
              ))}
              <h1 className="text-slate-500">Sangat Baik</h1>
            </div>
          </div>
        )}
        {currentQuestion.type === 'ESSAY' && (
          <textarea
            className="w-full border-4 rounded-md bg-slate-100 h-[30vh] px-2 py-2"
            placeholder="Masukkan tanggapan Anda ..."
            onChange={(e: any) => handleAnswer(e.target.value)}
            value={answers[currentQuestion.id]}
          />
        )}
        <PopupModal
          lookup={showPopup}
          popupTitle={'Apakah Anda yakin Ingin Submit Penilaian Pengajar ?'}
          description={'Cek kembali Jawaban Anda dengan benar'}
          className={''}
        >
          <div className="flex items-center justify-center w-full gap-10">
            <button
              onClick={() => {
                setShowPopup(false);
              }}
              type="button"
              className={
                'bg-white hover:bg-neutral-100 transition-colors ease-in-out duration-300 py-3 w-72 text-blue-500 font-bold border-2 border-blue-500 rounded-md'
              }
            >
              Tinjau Ulang
            </button>

            <button
              type="button"
              className={
                'text-white hover:bg-blue-500 transition-colors ease-in-out duration-300 py-3 w-72 bg-blue-500 font-bold border-2 hover:bg-white hover:text-blue-500 hover:border-blue-500 rounded-md'
              }
              onClick={() => {
                setShowPopup(false);
              }}
            >
              Selesai
            </button>
          </div>
        </PopupModal>
      </div>
    );
  };

  return (
    <>
      {renderQuestion()}
      <div className="flex place-items-center justify-between">
        <button
          onClick={handlePrev}
          disabled={currentQuestionIndex === 0}
          className="text-blue-500 flex space-x-3 place-items-center"
        >
          <IoChevronBackSharp />
          <p>Kembali</p>
        </button>
        <button
          onClick={
            currentQuestionIndex === questions.length - 1
              ? handleFinish
              : handleNext
          }
          //   disabled={currentQuestionIndex === questions.length - 1}
          className="bg-blue-50 hover:bg-blue-500 hover:text-white text-blue-500 px-5 py-2 border rounded"
        >
          Selanjutnya
        </button>
      </div>
      {/* <div>
        <h3>Hasil Jawaban:</h3>
        <pre>{JSON.stringify(answers, null, 2)}</pre>
      </div> */}
    </>
  );
};

export default QuizComponent;
