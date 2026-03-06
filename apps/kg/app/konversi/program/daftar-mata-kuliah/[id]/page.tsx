import { Metadata, NextPage } from 'next';
import { ReactElement } from 'react';
import DetailMataKuliahKonversiModule from '../../../../../modules/konversi/program/detail-matkul';

export const metadata: Metadata = {
  title: 'Kampus Gratis - Daftar Mata Kuliah Konversi ',
  description: 'Lakukan konversi mata kuliah di kampus gratis dengan mudah',
};

type Props = {
  params: { id: string };
};

const DetailMataKuliahKonversiPage = ({ params }: Props): ReactElement => {
  const { id } = params;
  return <DetailMataKuliahKonversiModule id={id} />;
};

export default DetailMataKuliahKonversiPage;
