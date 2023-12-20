import InternshipProgramModule from '../../modules/internship-program';

import { Metadata, NextPage } from 'next';

export const metadata: Metadata = {
  title: 'Kampus Gratis - Internship Program',
  description:
    'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
};

const IntershipProgramPage: NextPage = () => {
  return (
    <>
      <InternshipProgramModule />
    </>
  );
};

export default IntershipProgramPage;
