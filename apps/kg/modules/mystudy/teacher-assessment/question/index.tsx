import React, { useState } from 'react';
import Question from '../component/card';
import { useGetQuizTeacherAssessment } from '../../../../hooks/mystudy/teacher-assesment/hooks';
import { useParams } from 'next/navigation';
import { TextField } from '@kampus-gratis/components/atoms';
import { PopUpSubmit } from '../../quiz/take/PopUpSubmit';

const PenilaianPengajarStartModule = () => {
  const params = useParams();
  const { subjectName, subjectId, sessionId } = params;
  // console.log(params);

  const { data } = useGetQuizTeacherAssessment(subjectId, sessionId);
  // console.log(data);

  const [questions, setQuestions] = useState([
    {
      id: 1,
      text: 'What is the capital of France?',
      options: [
        'Sangat Baik',
        'Baik',
        'Biasa Saja',
        'Tidak Baik',
        'Sangat Tidak Baik',
      ],
    },
    {
      id: 2,
      text: 'Which planet is known as the Red Planet?',
      options: [
        'Sangat Baik',
        'Baik',
        'Biasa Saja',
        'Tidak Baik',
        'Sangat Tidak Baik',
      ],
    },
    {
      id: 3,
      text: 'What is the largest mammal in the world?',
      options: [
        'Sangat Baik',
        'Baik',
        'Biasa Saja',
        'Tidak Baik',
        'Sangat Tidak Baik',
      ],
    },
  ]);
  const [QuizNo4, setQuestionNo4] = useState(true);
  const [QuizNo5, setQuestionNo5] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);

  const handleAnswer = (selectedAnswer: any) => {
    if (selectedAnswer === questions[currentQuestion]) {
      setScore(score + 1);
    }

    setCurrentQuestion(currentQuestion + 1);
  };
  const handleQuestionNo5 = () => {
    setQuestionNo5(true);
    setQuestionNo4(false);
  };
  return (
    <div className="md:px-14 lg:px-16 w-full ">
      <div className="max-w-[1440px] mx-auto flex flex-col px-5 ">
        <div className="bg-[#E1F0FA] flex px-5 py-5 gap-2 rounded-md mt-10">
          <div className="h-10 w-10 rounded-full bg-gray-300"></div>
          <div>
            <h1>Neneng Rohaye</h1>
            <p className="text-xs text-slate-500">Pengajar</p>
          </div>
        </div>

        <div className="pt-5">
          {currentQuestion < questions.length ? (
            <div>
              <Question
                question={questions[currentQuestion]}
                onAnswer={handleAnswer}
              />
            </div>
          ) : (
            <div>
              {QuizNo4 && (
                <div>
                  <h1>Berikan Penilaian skala 1-10</h1>
                  <p className="text-sm text-slate-500 pb-5">*pilih satu</p>
                  <div className="flex w-full">
                    <div className=" w-full  mt-5 px-20 gap-5 rounded-xl  pt-5 pb-5 pl-5 border place-items-center bg-white">
                      <h1 className="font-semibold">Kualitas Materi Ajar</h1>
                      <div className="flex px-20 py-5">
                        <label className="w-full text-slate-500">
                          Kurang Baik
                        </label>
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item, index) => (
                          <div
                            key={index}
                            className="flex justify-center w-full"
                          >
                            <div className="flex flex-col-reverse">
                              <label>{item}</label>
                              <input
                                type="radio"
                                value={item}
                                checked={score === item}
                                onChange={() => setScore(item)}
                              />
                            </div>
                          </div>
                        ))}
                        <label className="w-full text-slate-500">
                          Sangat Baik
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="flex w-full">
                    <div className=" w-full  mt-5 px-20 gap-5 rounded-xl  pt-5 pb-5 pl-5 border place-items-center bg-white">
                      <h1 className="font-semibold ">Kualitas Pengajar</h1>
                      <div className="flex px-20 py-5">
                        <label className="w-full text-slate-500">
                          Kurang Baik
                        </label>
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item, index) => (
                          <div
                            key={index}
                            className="flex justify-center w-full"
                          >
                            <div className="flex flex-col-reverse">
                              <label>{item}</label>
                              <input
                                type="radio"
                                value={item}
                                checked={score === item}
                                onChange={() => setScore(item)}
                              />
                            </div>
                          </div>
                        ))}
                        <label className="w-full text-slate-500">
                          Sangat Baik
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="w-full pt-5 pb-5 flex justify-end">
                    <button
                      onClick={handleQuestionNo5}
                      type="submit"
                      className="px-5 py-1 bg-primary-500 rounded-md text-white"
                    >
                      Selanjutnya
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
          {QuizNo5 && (
            <div>
              <h1>
                Tuliskan hal-hal yang ingin Anda sampaikan pada instruktur
                tersebut
              </h1>
              <p className="text-sm text-slate-500 pb-5">*pilih satu</p>
              <textarea
                className="px-2 py-2 w-full h-[200px] bg-slate-100 rounded-md border-2"
                placeholder="Masukkan Tanggan Anda..."
              />
              <div className="w-full pt-5 pb-5 flex justify-end">
                <button
                  type="submit"
                  className="px-5 py-1 bg-primary-500 rounded-md text-white"
                >
                  Selesai
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PenilaianPengajarStartModule;
