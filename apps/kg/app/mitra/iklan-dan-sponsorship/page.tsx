import { BaseLayout } from 'apps/kg/components';
import CSRModules from 'apps/kg/modules/mega-menu/mitra/csr';
import IklanSponsorshipModules from 'apps/kg/modules/mega-menu/mitra/iklan-dan-sponsorship';

export default function IklandanSponsorshipPages() {
  return (
    <BaseLayout>
      <IklanSponsorshipModules />
    </BaseLayout>
  );
}
