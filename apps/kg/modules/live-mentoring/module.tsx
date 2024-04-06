import { Tab } from '@headlessui/react';
import { LoadingSpinner } from '@kampus-gratis/components/atoms';
import EmptyState from 'apps/kg/components/empty-state';
import { useParams } from 'next/navigation';
import { Fragment } from 'react';
import { useLiveMentoring } from '../../hooks/live-mentoring/hooks';
import { ListMentoring } from './list-mentoring';

interface Params {
  sessionId: string;
}

export const LiveMentoringModul: React.FC<Params> = ({ sessionId }) => {
  const { data: mentoring, isLoading } = useLiveMentoring(sessionId);
  const DataMentoring = mentoring?.data;
  const { subjectName, subjectId } = useParams<{
    subjectName: string;
    subjectId: string;
  }>();

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!DataMentoring?.length) {
    return <EmptyState text="Oops! Belum ada live mentoring" />;
  }

  return (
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
  );
};
