export type TKontrak = 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
export type TStatus = 'open' | 'closed';
export type TNegara = 'Jepang' | 'Korea';

export const NEGARA_OPTIONS: TNegara[] = ['Jepang', 'Korea'];

export const KONTRAK_OPTIONS: TKontrak[] = [
  'Full-time',
  'Part-time',
  'Contract',
  'Internship',
];

export const formatGaji = (
  gajiMin: number,
  gajiMax: number,
  mataUang: string
): string => {
  const formatter = new Intl.NumberFormat('id-ID');
  if (!gajiMax) return `${mataUang} ${formatter.format(gajiMin)}`;
  return `${mataUang} ${formatter.format(gajiMin)} - ${formatter.format(gajiMax)}`;
};
