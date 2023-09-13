import { TMetaResponse } from '@kampus-gratis/utils';

export type ContentLayoutTypes = {
  children: ReactNode;
  className?: string;
  withFlex?: boolean;
  withGrid?: boolean;
  withGap?: boolean;
};

type TItemCertificate = {
  id: string;
  student_id: string;
  subject_id: any;
  event_id: string;
  type: string;
  id_certificate: string;
  file: string;
  link: string;
  thumbnail: string;
  thumbnail_link: string;
  subject_certificate: string;
  event_certificate: EventCertificate;
};

export type TCertificateResponse = TMetaResponse<TItemCertificate>;

export type certificateTypes = {
  id: number;
  name: string;
  role: string;
  type: string;
  urlDownload: string;
};