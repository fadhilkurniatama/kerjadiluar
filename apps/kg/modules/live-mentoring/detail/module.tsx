import { BaseLayout } from 'apps/kg/components';
import { useDetailLiveMentoring } from 'apps/kg/hooks/live-mentoring/hooks';
import { useParams } from 'next/navigation';
import { DetailProps } from '../../../types/livementoring';
import { DetailLive } from './components/details';

export const DetailLiveModule = () => {
  const { sessionId, liveId } = useParams();
  const { data: Detail } = useDetailLiveMentoring(`${sessionId}`, `${liveId}`);
  const DetailData = Detail?.data;

  
  if (!DetailData) {
    return <div>Loading...</div>; // or some other loading indicator
  }

  
  const {
    id,
    session,
    title,
    content,
    teacher,
    duration,
    location,
    date,
    time,
    link,
  } = DetailData;

  const detailProps: DetailProps = {
    id: id || '', 
    session: session || 0,
    title: title || '',
    content: content || '',
    teacher: teacher || { full_name: '' }, // Replace with appropriate default value
    duration: duration || 0,
    location: location || '',
    date: date || '',
    time: time || '',
    link: link || '',
  };

  return (
    <div>
        <BaseLayout title="Detail">
        <div className=" bg-neutral-100">
        <div className="w-full  py-5 md:px-8 lg:px-[60px] min-h-[calc(100vh-140px)]">
      <div className="bg-white p-10 rounded-md">
      <DetailLive {...detailProps} />
      </div>
      </div>
      </div>
        </BaseLayout>
    </div>
  );
};
