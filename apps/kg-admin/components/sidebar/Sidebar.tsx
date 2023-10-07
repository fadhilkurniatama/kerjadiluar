'use client';

import { TSidebarProp } from '@/types';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useState } from 'react';
import { MdKeyboardArrowRight, MdKeyboardArrowDown } from 'react-icons/md';
interface SidebarItem {
  title: string;
  path: string;
  icon?: React.ReactNode;
  children?: SidebarItem[]; // Optional for submenus
}
const SidebarItem: React.FC<{
  item: SidebarItem;
  pathname: string;
  isOpen: boolean;
  toggleMenu: (path: string) => void;
}> = ({ item, pathname, isOpen, toggleMenu }) => {
  const handleClick = () => {
    toggleMenu(item.path);
  };

  const isActive =
    pathname === item.path || pathname.startsWith(`${item.path}/`);

  // Set isOpen based on whether the current item's path is active
  const itemIsOpen = isActive || (item.children && isOpen);

  return (
    <div key={item.title} className="relative my-1" onClick={handleClick}>
      {item.children && item.children.length > 0 ? (
        <div
          className={`group flex gap-[6px] rounded-md cursor-pointer p-[8px] items-center text-sm ${
            isActive && 'bg-primary-base text-white'
          } hover:bg-primary-base hover:text-white text-neutral-600`}
        >
          <span className={`p-1 ${isActive ? '!text-white' : ''}`}>
            {item.icon}
          </span>
          <span className="text-md">{item.title}</span>
          <span className="ml-auto">
            {itemIsOpen ? <MdKeyboardArrowDown /> : <MdKeyboardArrowRight />}
          </span>
        </div>
      ) : (
        <Link
          className={`group flex gap-[6px] rounded-md cursor-pointer p-[8px] items-center text-sm ${
            isActive
              ? 'bg-primary-base text-white'
              : 'hover:bg-primary-base hover:text-white text-neutral-600'
          }`}
          href={item.path}
        >
          <span className={`p-1 ${isActive ? '!text-white' : ''}`}>
            {item.icon}
          </span>
          <span className="text-md">{item.title}</span>
        </Link>
      )}
      {itemIsOpen && item.children && item.children.length > 0 && (
        <div className="ml-4">
          {item.children.map((child) => (
            <SidebarItem
              key={child.title}
              item={child}
              pathname={pathname}
              isOpen={isOpen} // Pass isOpen to child components
              toggleMenu={toggleMenu}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const Sidebar: React.FC<{
  children: React.ReactNode;
  dataSidebar: SidebarItem[];
}> = ({ children, dataSidebar }) => {
  const pathname = usePathname();

  // State variable to manage the open state of menu items
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});

  // Function to toggle the open state of a menu item
  const toggleMenu = (path: string) => {
    setOpenMenus((prevState) => ({
      ...prevState,
      [path]: !prevState[path],
    }));
  };

  return (
    <div className="flex justify-normal w-full">
      <aside
        id="separator-sidebar"
        className="fixed top-0 left-0 z-50 lg:sm:translate-x-0 w-[250px] h-screen transition-transform text-black bg-neutral-100"
        aria-label="Sidebar"
      >
        <div className="h-screen px-3 py-4 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
          <div>
            <Image
              src="/assets/ic-logo.svg"
              alt="logo"
              className="m-6"
              width={100}
              height={100}
            />
          </div>
          <div className="py-4 font-medium w-full">
            {dataSidebar?.map((item) => (
              <SidebarItem
                key={item.title}
                item={item}
                pathname={pathname}
                isOpen={openMenus[item.path] || false}
                toggleMenu={toggleMenu}
              />
            ))}
          </div>
        </div>
      </aside>
      <div className="w-full bg-neutral-100">{children}</div>
    </div>
  );
};

export default Sidebar;

// 'use client';

// import { TSidebarProp } from '@/types';
// import Image from 'next/image';
// import Link from 'next/link';
// import { usePathname } from 'next/navigation';
// import React, { useState } from 'react';
// import Popover from '@/components/popover/Popover';

// const Sidebar = ({ children, dataSidebar }: TSidebarProp) => {
//   const pathname = usePathname();
//   const [openUser, setOpenUser] = useState(false);
//   const [openPengajuan, setOpenPengajuan] = useState(false);
//   const [openRencanaStudi, setOpenRencanaStudi] = useState(false);
//   const [openNilaiSertif, setOpenNilaiSertif] = useState(false);
//   const [openKonsulLayanan, setOpenKonsulLayanan] = useState(false);

//   const menuUserPopover = ['Mahasiswa', 'Admin'];
//   const menuPengajuanPopover = ['Administrasi', 'KRS', 'Konversi'];
//   const menuRencanaStudiPopover = ['Fakultas', 'Program Studi', 'Mata Kuliah'];
//   const menuNilaiSertifPopover = ['Nilai', 'Sertifikat'];
//   const menuKonsulLayananPopover = ['Konsultasi', 'Layanan'];
//   const activeLink =
//     'group flex gap-[6px] rounded-md cursor-pointer p-[8px] items-center text-sm  bg-primary-base !text-white shadow-lg';

//   const normalLink =
//     'group flex gap-[6px] rounded-md cursor-pointer p-[8px] items-center text-sm  hover:bg-primary-base hover:text-white text-neutral-600';
//   return (
//     <div className="flex justify-normal w-full">
//       <aside
//         id="separator-sidebar"
//         className="fixed top-0 left-0 z-50 lg:sm:translate-x-0 w-[250px] h-screen transition-transform text-black bg-neutral-100"
//         aria-label="Sidebar"
//       >
//         <div className="h-screen px-3 py-4 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
//           <div>
//             <Image
//               src="/assets/ic-logo.svg"
//               alt="logo"
//               className="m-6"
//               width={100}
//               height={100}
//             />
//           </div>
//           <div className="py-4 font-medium w-full">
//             {dataSidebar?.map((x, i) => {
//               const isActive =
//                 pathname === x.path || pathname.startsWith(`${x.path}/`);
//               const handleClick = () => {
//                 if (x.path === '/user') {
//                   setOpenUser(!openUser);
//                   setOpenPengajuan(false);
//                   setOpenRencanaStudi(false);
//                   setOpenNilaiSertif(false);
//                   setOpenKonsulLayanan(false);
//                 } else if (x.path == '/pengajuan') {
//                   setOpenUser(false);
//                   setOpenPengajuan(!openPengajuan);
//                   setOpenRencanaStudi(false);
//                   setOpenNilaiSertif(false);
//                   setOpenKonsulLayanan(false);
//                 } else if (x.path === '/rencana-studi') {
//                   setOpenRencanaStudi(!openRencanaStudi);
//                   setOpenUser(false);
//                   setOpenPengajuan(false);
//                   setOpenNilaiSertif(false);
//                   setOpenKonsulLayanan(false);
//                 } else if (x.path === '/nilai-sertifikat') {
//                   setOpenNilaiSertif(!openNilaiSertif);
//                   setOpenRencanaStudi(false);
//                   setOpenUser(false);
//                   setOpenPengajuan(false);
//                   setOpenKonsulLayanan(false);
//                 } else if (x.path === '/konsultasi-layanan') {
//                   setOpenKonsulLayanan(!openKonsulLayanan);
//                   setOpenRencanaStudi(false);
//                   setOpenNilaiSertif(false);
//                   setOpenUser(false);
//                   setOpenPengajuan(false);
//                 }
//               };
//               return (
//                 <div key={i} className="relative my-1">
//                   {x.title?.includes('User') && (
//                     <>
//                       {openUser && (
//                         <Popover title="User" menus={menuUserPopover} />
//                       )}
//                     </>
//                   )}
//                   {x.title?.includes('Pengajuan') && (
//                     <>
//                       {openPengajuan && (
//                         <Popover
//                           title="Pengajuan"
//                           menus={menuPengajuanPopover}
//                         />
//                       )}
//                     </>
//                   )}
//                   {x.title?.includes('Rencana Studi') && (
//                     <>
//                       {openRencanaStudi && (
//                         <Popover
//                           title="Rencana Studi"
//                           menus={menuRencanaStudiPopover}
//                         />
//                       )}
//                     </>
//                   )}
//                   {x.title?.includes('Nilai dan Sertifikat') && (
//                     <>
//                       {openNilaiSertif && (
//                         <Popover
//                           title="Nilai & Sertifikat"
//                           menus={menuNilaiSertifPopover}
//                         />
//                       )}
//                     </>
//                   )}
//                   {x.title?.includes('Konsultasi & Layanan') && (
//                     <>
//                       {openKonsulLayanan && (
//                         <Popover
//                           title="Konsultasi & Layanan"
//                           menus={menuKonsulLayananPopover}
//                         />
//                       )}
//                     </>
//                   )}
//                   <Link
//                     className={isActive ? activeLink : normalLink}
//                     href={
//                       x.path === '/user' ||
//                       x.path === '/rencana-studi' ||
//                       x.path === '/nilai-sertifikat' ||
//                       x.path === '/konsultasi-layanan' ||
//                       x.path === '/pengajuan'
//                         ? pathname
//                         : x.path
//                     }
//                     onClick={handleClick}
//                   >
//                     <span className={`p-1 ${isActive ? '!text-white ' : ''}`}>
//                       {x.icon}
//                     </span>
//                     <span className="text-md">{x.title}</span>
//                   </Link>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </aside>
//       <div className="w-full bg-neutral-100">{children}</div>
//     </div>
//   );
// };

// export default Sidebar;
