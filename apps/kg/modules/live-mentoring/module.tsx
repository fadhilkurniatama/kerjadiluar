import { Tab } from '@headlessui/react';
import { Fragment } from 'react';
import { BaseLayout } from '../../components/layouts/base/section';
import { useLiveMentoring } from '../../hooks/live-mentoring/hooks';
import { ListMentoring } from './list-mentoring';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { useParams } from 'next/navigation';

interface Params {
  sessionId: string;
}

export const LiveMentoringModul: React.FC<Params> = ({ sessionId }) => {
  const { data: mentoring } = useLiveMentoring(sessionId);
  const DataMentoring = mentoring?.data;
  const { subjectName, subjectId } = useParams<{
    subjectName: string;
    subjectId: string;
  }>();

  const decodedSubjectName = decodeURIComponent(
    subjectName.replace(/\+/g, ' ')
  );

  const studyBreadcrumb = [
    {
      name: 'Beranda',
      link: '/beranda',
    },
    {
      name: 'Studi-ku',
      link: '/studi-ku',
    },
    {
      name: decodedSubjectName,
      link: `/studi-ku/${subjectName}/${subjectId}`,
    },
    {
      name: 'Live Mentoring',
      link: `/studi-ku/${subjectName}/${subjectId}/live-mentoring/${sessionId}`,
    },
  ];

  return (
    <BaseLayout title="Live Mentoring">
      <div className=" bg-neutral-100">
        <BreadCrumb items={studyBreadcrumb} />
        <div className="w-full  py-5 md:px-8 lg:px-[60px] min-h-[calc(100vh-140px)] bg-white">
          <div className="max-w-[1440px] mx-auto p-10 rounded-md">
            <Tab.Group>
              <Tab.List
                as={'div'}
                className="flex gap-2 mb-5 text-sm font-medium border-b-2 text-neutral-400"
              >
                <Tab as={Fragment}>
                  {({ selected }) => (
                    <div
                      className={`${
                        selected
                          ? 'border-b-2 outline-none   border-primary-500 text-primary-500'
                          : ''
                      } py-2 px-4 cursor-pointer  font-bold`}
                    >
                      Daftar Live
                    </div>
                  )}
                </Tab>
                {/* <Tab as={Fragment}>
                {({ selected }) => (
                  <div
                    className={`${
                      selected
                        ? 'border-b-2 outline-none  border-primary-500 text-primary-500'
                        : ''
                    } py-2 px-4 cursor-pointer  font-bold`}
                  >
                    Riwayat Live
                  </div>
                )}
              </Tab> */}
              </Tab.List>
              <Tab.Panels>
                <Tab.Panel>
                  <ListMentoring
                    className="grid grid-cols-3 flex"
                    data={DataMentoring}
                  />
                </Tab.Panel>
                {/* <Tab.Panel>aowdkoad</Tab.Panel> */}
              </Tab.Panels>
            </Tab.Group>
          </div>
        </div>
      </div>
    </BaseLayout>
  );
};
