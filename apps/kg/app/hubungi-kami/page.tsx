import { HubungiKamiModule } from '../../modules/hubungi-kami/module';
import { Metadata, NextPage } from 'next';
import { ReactElement } from 'react';

export const metadata: Metadata = {
  title: 'Hubungi Kami',
  description:
    'Hubungi tim Kerjadiluar.id untuk konsultasi gratis. Kami siap membantu menjawab pertanyaan Anda tentang program kerja di Jepang.',
};

const HubungiKamiPage: NextPage = (): ReactElement => {
  return <HubungiKamiModule />;
};

export default HubungiKamiPage;
