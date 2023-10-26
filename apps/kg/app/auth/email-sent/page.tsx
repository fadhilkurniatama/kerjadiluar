import { EmailSentModule } from '../../../modules/auth/email-sent';
import { Metadata, NextPage } from 'next';

export const metadata: Metadata = {
  title: 'Kampus Gratis - Email Terkirim',
  description:
    'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
};

const EmailSentPages: NextPage = () => {
  return <EmailSentModule />;
};

export default EmailSentPages;
