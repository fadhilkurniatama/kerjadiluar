import React from 'react';
import Content from './assets/content.svg';
import Image from 'next/image';
import { Button } from '@kampus-gratis/components/atoms';
import QuestionOfAssesment from './question';
const PenilaianPengajarModule: React.FC = () => {
  const [start, setStart] = React.useState(true);
  const [assesment, setAssesment] = React.useState(false);
  const handleStart = () => {
    setStart(false);
    setAssesment(true);
  };
  return (
    <div className=" w-full max-w-[1440px] mx-auto min-h-(calc(100vh-192px))">
      {start && (
        <div className="px-3 space-y-5">
          <div className="bg-white py-[32px] px-4 rounded mt-5">
            <h1 className="text-2xl font-semibold">Penilaian Pengajar</h1>
          </div>
          <div className=" bg-white px-3 py-2 rounded">
            <div className="bg-blue-200 text-blue-800 px-2 py-5 rounded">
              <p>
                Pilihlah keterangan nilai yang paling mewakili penilaian Anda
                terhadap instruktur.
              </p>
              <p>
                Keterangan: Sangat setuju, Setuju, Tidak Setuju dan Sangat Tidak
                Setuju
              </p>
            </div>
            <div className="flex flex-col justify-center w-full pt-10 mb-10">
              <Image
                src={Content}
                alt={'content-images'}
                width={200}
                height={200}
                className="w-full h-full rounded-xl"
              />
              <div className=" w-full pt-5 flex justify-center">
                <Button
                  type="button"
                  className=" bg-blue-500 w-[300px] rounded-md py-1 text-white"
                  onClick={handleStart}
                >
                  Mulai
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
      {assesment && <QuestionOfAssesment />}
    </div>
  );
};

export default PenilaianPengajarModule;
