'use client';

import { BaseLayout } from '@kampus-gratis/apps/kg/components';
import {
  useGetAssesmenDetailSession,
  useSubmitAssesmenSession,
} from '@kampus-gratis/apps/kg/hooks/asesmen/hook';
import {
  TAssesmenSessionCompetency,
  TAssesmenSessionDetail,
} from '@kampus-gratis/apps/kg/types/asesmen';
import { BreadCrumb, LoadingSpinner } from '@kampus-gratis/components/atoms';
import { useQueryClient } from '@tanstack/react-query';
import { useParams, usePathname } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';
import SectionDetail from '../../common/section-detail';
import { AssesmenListBreadcrumb } from '../../constant';

export default function AssesmenDetailModules() {
  const pathname = usePathname();
  const queryClient = useQueryClient();

  const { session_id } = useParams();

  const { data, isLoading } = useGetAssesmenDetailSession(session_id as string);
  const { mutate, isLoading: submitLoading } = useSubmitAssesmenSession(
    session_id as string
  );

  const [score, setScore] = useState(0);

  const breadcrumbData = {
    name: 'Detail Assesmen',
    link: pathname,
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const payload = {
      video_url: formData.get('link'),
      document: formData.get('file-input'),
    };

    try {
      mutate(payload, {
        onSuccess: (data) => {
          queryClient.invalidateQueries(['assesmen-detail-session']);
          toast.success(data.message);
        },
        onError: (error) => {
          toast.error(
            error.response?.data.message || 'Gagal mengumpulkan assesmen'
          );
        },
      });
    } catch (error) {
      toast.error('Terjadi kesalahan');
    }
    toast.dismiss();
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <BaseLayout>
      <BreadCrumb
        items={[...AssesmenListBreadcrumb, breadcrumbData]}
        bgColor="bg-grey-100"
      />
      <div className="bg-grey-100">
        <div className="w-full max-w-[1440px] mt-4 mb-12 mx-auto min-h-[80vh] space-y-6 px-8 md:px-14 lg:px-16 2xl:px-0 ">
          <div className="bg-white rounded-md p-8 w-full shadow-sm">
            <h2 className="text-2xl font-medium">Assesmen Matkul</h2>
          </div>
          <div className="px-8 py-4 bg-white rounded-lg shadow-lg space-y-6">
            <SectionDetail
              avatar={data.data.detail.participant_avatar}
              name={data.data.detail.participant_full_name}
              topic={data.data.assessment.topic}
              description={data.data.assessment.description}
              caseStudy={data.data.assessment.case_study}
              rules={data.data.assessment.rules}
              duration={data.data.assessment.duration}
              value={data.data.submission}
              status={data.data.session.status}
              isLoading={submitLoading}
              onSubmit={onSubmit}
            />
            <div className="mb-4">
              <h2 className="text-xl font-medium">Penilaian diri sendiri</h2>
              <p className="text-sm text-gray-500">
                Berikan penilaian untuk diri sendiri dengan
                <span className="text-primary-700 font-semibold">
                  {' '}
                  klik nomor 1 - 10{' '}
                </span>
                , dan berikan rekomendasi perbaikan jika diperlukan.
              </p>
              <div className="flex flex-col">
                <div className="overflow-x-auto">
                  <div className="inline-block w-[1440px] py-2">
                    <div className="overflow-hidden rounded-xl border border-neutral-400/70">
                      <table className="min-w-full  text-center text-sm font-light table-auto">
                        <thead className="border-b border-neutral-400/70 font-medium">
                          <tr className="bg-yellow-base/20">
                            <th
                              scope="col"
                              rowSpan={2}
                              className="border-e border-neutral-400/70 px-6 py-4"
                            >
                              Kompetensi
                            </th>
                            <th
                              rowSpan={2}
                              scope="col"
                              className="border-e border-neutral-400/70 px-6 py-4"
                            >
                              Deskripsi
                            </th>
                            <th
                              scope="col"
                              colSpan={4}
                              className="border-e border-b border-neutral-400/70 px-6 py-4"
                            >
                              Kurang (1 - 4)
                            </th>
                            <th
                              scope="col"
                              colSpan={2}
                              className="border-e border-b border-neutral-400/70 px-6 py-4"
                            >
                              Cukup (5 - 6)
                            </th>
                            <th
                              scope="col"
                              colSpan={2}
                              className="border-e border-b border-neutral-400/70 px-6 py-4"
                            >
                              Baik (7 - 8)
                            </th>
                            <th
                              scope="col"
                              colSpan={2}
                              className="border-e border-b border-neutral-400/70 px-6 py-4"
                            >
                              Sangat Baik (9 - 10)
                            </th>
                            <th
                              rowSpan={2}
                              scope="col"
                              className="border-e border-neutral-400/70 px-6 py-4"
                            >
                              Kelemahan Ybs, Rekomendasi Perbaikan
                            </th>
                          </tr>
                          <tr>
                            {Array.from({ length: 10 }).map((_, index) => (
                              <th
                                key={index}
                                scope="col"
                                className={`border-e border-neutral-400/70 px-6 py-4 cursor-pointer transition ${
                                  score === index
                                    ? 'bg-primary-600 text-white'
                                    : ' hover:bg-gray-100 '
                                }`}
                                onClick={() => setScore(index)}
                              >
                                {index + 1}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        {data.data.scores.competencies.map(
                          (item: TAssesmenSessionCompetency, index: number) => (
                            <tbody key={index}>
                              <tr className="border-b border-neutral-400/70">
                                <td className="border-e border-neutral-400/70 px-6 py-4 w-[20%]">
                                  {item.aspect}
                                </td>
                                <td className="border-e border-neutral-400/70 px-6 py-4 w-[10%]">
                                  {item.description}
                                </td>
                                {item.details.map(
                                  (
                                    detail: TAssesmenSessionDetail,
                                    index: number
                                  ) => (
                                    <td
                                      key={index}
                                      colSpan={2}
                                      className="border-e border-neutral-400/70 px-6 py-4 w-[10%]"
                                    >
                                      {detail.description}
                                    </td>
                                  )
                                )}
                                <td className="w-[20%]">
                                  <textarea
                                    className="w-full p-2 outline-none border-none resize-none"
                                    rows={6}
                                    placeholder="Ketik rekomendasi perbaikan disini..."
                                  ></textarea>
                                </td>
                              </tr>
                            </tbody>
                          )
                        )}
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="px-4 py-2 font-medium text-white bg-blue-base rounded-md"
            >
              Kumpulkan
            </button>
          </div>
        </div>
      </div>
    </BaseLayout>
  );
}
