'use client';

import { BaseLayout } from '@kampus-gratis/apps/kg/components';
import { useGetRoleplayList } from '@kampus-gratis/apps/kg/hooks/roleplay/hook';
import { TRoleplayListItem } from '@kampus-gratis/apps/kg/types/roleplay';
import { BreadCrumb, LoadingSpinner } from '@kampus-gratis/components/atoms';
import { usePathname, useRouter } from 'next/navigation';
import TabList from '../common/tab-list';
import { RoleplayListBreadcrumb } from '../constant';

export default function RoleplayListModule() {
  const pathname = usePathname();
  const router = useRouter();

  const { data, isLoading } = useGetRoleplayList();

  const onSubmit = () => {
    router.push(`${pathname}/team`);
  };

  console.log(data);

  if (isLoading) {
    return <LoadingSpinner />;
  }
  return (
    <BaseLayout>
      <BreadCrumb items={RoleplayListBreadcrumb} bgColor="bg-grey-100" />
      <div className="bg-grey-100">
        <div className="w-full max-w-[1440px] mt-4 mb-12  mx-auto min-h-[80vh] space-y-6 px-8 md:px-14 lg:px-16 2xl:px-0 ">
          <div className="bg-white rounded-md p-8 w-full shadow-sm">
            <h2 className="text-2xl font-bold">Roleplay</h2>
          </div>
          <div className="bg-white rounded-md p-8 w-full shadow-sm">
            {data?.data ? (
              data?.data?.roleplays.map((item: TRoleplayListItem) => (
                <TabList
                  key={item.id}
                  badgeColor="bg-[#ff7b00]"
                  badgeText="Roleplay"
                  href="#"
                  title={item.topic}
                  type="roleplay"
                  modal="confirmation"
                  onSubmit={onSubmit}
                  text="Apakah Anda yakin ingin mengikuti roleplay ini?"
                />
              ))
            ) : (
              <p className="text-center">{data?.message}</p>
            )}
          </div>
        </div>
      </div>
    </BaseLayout>
  );
}
