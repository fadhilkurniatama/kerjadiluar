import { TMetaResponseSingle } from '@kampus-gratis/utils';

export type TAddUserPaylod = {
  name: string;
  email: string;
  password: string;
  confirm_password: string;
  role: string;
};

export type TAdduserResponseDetail = TMetaResponseSingle<TAddUserPaylod>;
