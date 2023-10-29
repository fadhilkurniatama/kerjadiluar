import { Calenderku } from '../../modules/calenderku/module';
import { Metadata, NextPage } from 'next';

export const metadata: Metadata = {
  title: 'Kampus Gratis - Kalender Saya',
  description:
    'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
};

const MyCalendar: NextPage = () => {
  return (
    <>
      <Calenderku />
    </>
  );
};

export default MyCalendar;
