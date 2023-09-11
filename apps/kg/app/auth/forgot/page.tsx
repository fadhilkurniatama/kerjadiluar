import { ForgotModule } from '../../../modules/auth/forgot/module';
import { NextPage } from 'next';

const ForgotPages: NextPage = async () => {
  return <ForgotModule />;
};

export default ForgotPages;
