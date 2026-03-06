import KebijakanPrivasiModule from '../../modules/kebijakan-privasi/module';
import { Metadata, NextPage } from 'next';

export const metadata: Metadata = {
  title: 'Kampus Gratis - Kalender Saya',
  description:
    'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
};

const PrivacyPolicy: NextPage = () => {
  return (
    <>
      <KebijakanPrivasiModule />
    </>
  );
};

export default PrivacyPolicy;
