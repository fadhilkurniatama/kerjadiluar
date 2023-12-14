import { Metadata, NextPage } from 'next';
import { ComponentSemester } from '../../modules/rencana-studi/component-rencana-studi/component';

export const metadata: Metadata = {
  title: 'Kampus Gratis - Kalender Saya',
  description:
    'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
};

const MyCalendar: NextPage = () => {
  return (
    <>
      <ComponentSemester />
    </>
  );
};
export default MyCalendar;
