import { FC, ReactElement } from 'react';
import { ScoreDetailTable } from './scoreDetailTable/scoreDetailTable';
import { MdChevronLeft } from 'react-icons/md';
import { ShowDetailStatus } from '../../../../../recoil/atoms/score-sertificate';
import { useSetRecoilState } from 'recoil';
import { dataNilai } from '../../../constant';

export const ScoreDetail: FC = (): ReactElement => {
  const setDetailStatus = useSetRecoilState(ShowDetailStatus);

  return (
    <div className="mb-10">
      <button
        onClick={() => {
          setDetailStatus(false);
        }}
        className="flex justify-start gap-2 items-center text-primary-600"
      >
        <MdChevronLeft />
        Kembali
      </button>
      {dataNilai.semestrial_reports.semestrial_grades.map((score : any, i) => (
        <div key={i} className="my-6">
          <section className="flex gap-x-2 items-center mb-4">
            <div className="h-2 w-2 rounded bg-yellow-500"></div>
            <h1>Semester {score.semester}</h1>
          </section>
          <ScoreDetailTable detailScore={score.subjects} />
        </div>
      ))}
    </div>
  );
};
