import { Metadata } from 'next';
import TesKepemimpinanModule from '../../modules/tes-kepemimpinan/module';

export const metadata: Metadata = {
  title: 'Tes Kepemimpinan',
  description:
    'Platform belajar gratis pertama di Indonesia, belajar mudah dengan kampus gratis bisa diakses siapapun khususnya kaum marginal',
};

export default function TesKepemimpinanPage() {
  return <TesKepemimpinanModule />;
}
