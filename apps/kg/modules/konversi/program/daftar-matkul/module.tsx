import { BaseLayout } from '../../../../components';
import TableMatkul from './table-matkul';

const DaftarMatkulKonversiModule = () => {
  return (
    <BaseLayout>
      <main className="bg-neutral-100">
        <p>test</p>
        <div className="max-w-[1440px] mx-auto">
          <TableMatkul />
        </div>
      </main>
    </BaseLayout>
  );
};

export default DaftarMatkulKonversiModule;
