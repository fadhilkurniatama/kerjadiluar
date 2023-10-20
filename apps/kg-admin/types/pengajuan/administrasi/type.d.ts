import { TMetaResponse, TMetaResponseSingle } from '@kampus-gratis/utils';

export interface TPengajuanAdm {
  id: string;
  status: string;
  type: string;
  reason: string;
  action_by: string;
  user_administration: UserAdministration;
  biodata: Biodata;
}

export interface UserAdministration {
  id: string;
  email: string;
  full_name: string;
  user_name: string;
  avatar: string;
  gender: string;
  phone_number: string;
  email_verified_at: string;
  created_at: string;
  updated_at: string;
  deleted_at: string;
}

export interface Biodata {
  id: string;
  administration_id: string;
  full_name: string;
  gender: string;
  phone_number: string;
  birthdate: string;
  birthplace: string;
  address: string;
  last_education: string;
  nim: string;
  university: string;
  major: string;
  semester: number;
}

export type TPengajuanAdmResponse = TMetaResponse<TPengajuanAdm>;

export interface TAccPengajuanAdm {
  user_id: string;
  status: string;
  admin_id: string;
  role: string;
  reason: string;
}

export type TAccPengajuanAdmResponse = TMetaResponseSingle<TAccPengajuanAdm>;
