import { Subject } from '../../../../../../types/score-sertificate';
import { FC, ReactElement } from 'react';

interface scoreSubject {
  detailScore: Array<Subject>;
}

export const ScoreDetailTable: FC<scoreSubject> = ({
  detailScore,
}): ReactElement => {
  return (
    <div className="flex flex-col w-auto ">
      <div className=" overflow-x-scroll scrollbar-hide md:scrollbar-default">
        <div className="p-1.5 min-w-full inline-block align-middle">
          <div className="border rounded-lg shadow overflow-hidden dark:border-gray-700 dark:shadow-gray-900">
            <table className="min-w-full divide-y divide-neutral-400 dark:divide-gray-700">
              <thead className="bg-primary-500">
                <tr className="divide-x divide-neutral-300 dark:divide-gray-700">
                  <th
                    scope="col"
                    className="lg:px-6 lg:py-3 px-3 py-1  text-center font-medium text-white lg:text-sm text-[4px]"
                  >
                    No
                  </th>
                  <th
                    scope="col"
                    className="lg:px-6 lg:py-3 px-3 py-1  text-center font-medium text-white lg:text-sm text-[4px]"
                  >
                    Kode Matkul
                  </th>
                  <th
                    scope="col"
                    className="lg:px-6 lg:py-3 px-3 py-1  text-center font-medium text-white lg:text-sm text-[4px]"
                  >
                    Mata Kuliah
                  </th>
                  <th
                    scope="col"
                    className=" col-span-2 lg:px-6 lg:py-3 px-3 py-1  text-center font-medium text-white lg:text-sm text-[4px]"
                  >
                    SKS
                  </th>
                  <th
                    scope="col"
                    className="lg:px-6 lg:py-3 px-3 py-1  text-center font-medium text-white lg:text-sm text-[4px]"
                  >
                    Huruf Mutu
                  </th>
                  <th
                    scope="col"
                    className="lg:px-6 lg:py-3 px-3 py-1  text-center font-medium text-white lg:text-sm text-[4px]"
                  >
                    Angka Mutu
                  </th>
                  <th
                    scope="col"
                    className="lg:px-6 lg:py-3 px-3 py-1  text-center font-medium text-white lg:text-sm text-[4px]"
                  >
                    Keterangan
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 dark:divide-gray-700 text-center text-primary-600 font-bold">
                {detailScore.map((item, i) => (
                  <tr key={i}>
                    <td className="lg:px-6 lg:py-4 px-3 py-1 border-r whitespace-nowrap lg:text-sm text-[5px] ">
                      {i + 1}
                    </td>
                    <td className="lg:px-6 lg:py-4 px-3 py-1 border-r whitespace-nowrap lg:text-sm text-[5px] ">
                      {item.subject_code}
                    </td>
                    <td className="lg:px-6 lg:py-4 px-3 py-1 border-r whitespace-nowrap lg:text-sm text-[4px] ">
                      {item.subject_name}
                    </td>
                    <td className="lg:px-6 lg:py-4 px-3 py-1  border-r whitespace-nowrap lg:text-sm text-[5px] ">
                      {item.credit}
                    </td>
                    <td className="lg:px-6 lg:py-4 px-3 py-1  border-r whitespace-nowrap lg:text-sm text-[5px] ">
                      {item.score_letter}
                    </td>
                    <td className="lg:px-6 lg:py-4 px-3 py-1  border-r whitespace-nowrap lg:text-sm text-[5px] ">
                      {item.score_gpa}
                    </td>
                    <td className="lg:px-6 lg:py-4 px-3 py-1  border-r whitespace-nowrap lg:text-sm text-[5px] ">
                      {item.enroll_status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
