'use client';

import { BaseLayout } from '@kampus-gratis/apps/kg/components';
import { BreadCrumb } from '@kampus-gratis/components/atoms';
import { usePathname } from 'next/navigation';
import { RoleplayListBreadcrumb } from '../../constant';
import CardTeam from './common/card-team';

export default function RoleplayTeamModule() {
  const pathname = usePathname();

  const breadcrumbData = {
    name: 'Detail Roleplay',
    link: pathname,
  };

  return (
    <BaseLayout>
      <BreadCrumb
        items={[...RoleplayListBreadcrumb, breadcrumbData]}
        bgColor="bg-grey-100"
      />
      <div className="bg-grey-100">
        <div className="w-full max-w-[1440px] mt-4 mb-12 mx-auto min-h-[80vh] space-y-6 px-8 md:px-14 lg:px-16 2xl:px-0 ">
          <div className="bg-white rounded-md p-8 w-full shadow-sm">
            <h2 className="text-2xl font-semibold">Roleplay Kewirausahaan</h2>
            <table className="w-full mt-4">
              <tbody>
                <tr>
                  <td className="w-2/12 align-top pr-2 py-2 font-medium">
                    Pelatihan
                  </td>
                  <td className="py-2 text-gray-700">
                    Pendidikan Kewirausahaan
                  </td>
                </tr>
                <tr>
                  <td className="w-2/12 align-top pr-2 py-2 font-medium">
                    Peran{' '}
                  </td>
                  <td className="py-2 text-gray-700">
                    Role Utama, Role Pendukung, Observer{' '}
                  </td>
                </tr>
                <tr>
                  <td className="w-2/12 align-top pr-2 py-2 font-medium">
                    Kode Roleplay
                  </td>
                  <td className="py-2 text-gray-700">RP-001</td>
                </tr>
                <tr>
                  <td className="w-2/12 align-top pr-2 py-2 font-medium">
                    Deskripsi
                  </td>
                  <td className="py-2 text-gray-700">
                    Resolusi Konflik di Tempat Kerja Dalam tim kerja Anda,
                    terjadi konflik antara dua anggota tim, yaitu Alex dan Dana.
                    Alex merasa bahwa Dana tidak memberikan kontribusi yang
                    cukup dan merasa frustrasi.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="px-8 py-4 bg-white rounded-lg shadow-lg space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-semibold">Pilih rekan roleplay</h2>
              <p className="text-gray-700 text-sm">
                Pilih rekan roleplay atau gabung dengan roleplay yang sudah ada
              </p>
            </div>
            <div className="px-8 space-y-4">
              <CardTeam />
              <CardTeam />
            </div>
          </div>
        </div>
      </div>
    </BaseLayout>
  );
}
