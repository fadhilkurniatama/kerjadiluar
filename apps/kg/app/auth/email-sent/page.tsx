import { EmailSentModule } from '../../../modules/auth/email-sent';
import { Metadata, NextPage } from 'next';

export const metadata: Metadata = {
  title: 'Kerjadiluar - Email Terkirim',
  description:
    'Platform persiapan kerja ke luar negeri terlengkap di Indonesia, dari pelatihan hingga penempatan kerja',
};

const EmailSentPages: NextPage = () => {
  return <EmailSentModule />;
};

export default EmailSentPages;
