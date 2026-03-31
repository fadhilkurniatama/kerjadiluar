'use client';

import { useProfile } from '@/hooks/admin/profile/hook';
import Image from 'next/image';
import React from 'react';
import Avatar from 'react-avatar';
import { Bell, Search, ChevronRight } from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const Navbar = () => {
  const { data } = useProfile();
  const userData = data?.data?.user;
  const pathname = usePathname();

  // Generate breadcrumbs from pathname
  const pathSegments = pathname.split('/').filter(Boolean);
  const breadcrumbs = pathSegments.map((segment, index) => {
    const href = `/${pathSegments.slice(0, index + 1).join('/')}`;
    const label = segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ');
    return { label, href, isLast: index === pathSegments.length - 1 };
  });
  
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200 h-16 flex items-center justify-between px-6">
      {/* Breadcrumbs & Search */}
      <div className="flex items-center gap-8 flex-1">
        <nav className="hidden md:flex items-center gap-2 text-sm font-medium">
          {breadcrumbs.map((bc, i) => (
            <React.Fragment key={bc.href}>
              {bc.isLast ? (
                <span className="text-slate-800 font-bold">{bc.label}</span>
              ) : (
                <Link href={bc.href} className="text-slate-400 hover:text-blue-600 transition-colors">
                  {bc.label}
                </Link>
              )}
              {i < breadcrumbs.length - 1 && <ChevronRight size={14} className="text-slate-300" />}
            </React.Fragment>
          ))}
        </nav>

        <div className="relative max-w-xs group hidden lg:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={16} />
          <input 
            type="text" 
            placeholder="Cari fitur..." 
            className="w-full pl-10 pr-4 py-1.5 bg-slate-100 border-none rounded-full text-xs focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Notifications */}
        <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors">
          <Bell size={20} />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 border-2 border-white rounded-full"></span>
        </button>
        
        <div className="h-8 w-[1px] bg-slate-200 mx-1"></div>

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-2 cursor-pointer group hover:bg-slate-50 py-1.5 px-2 rounded-lg transition-colors">
          <div className="flex flex-col items-end text-right hidden sm:flex">
            <p className="text-sm font-bold text-slate-800 leading-none">{userData?.full_name || 'Admin User'}</p>
            <p className="text-[10px] font-bold text-blue-600 uppercase tracking-wider mt-1.5 bg-blue-50 px-1.5 py-0.5 rounded">
              {userData?.role || 'Admin'}
            </p>
          </div>

          <div className="relative shrink-0">
            {userData?.avatar ? (
              <div className="w-9 h-9 rounded-full border border-slate-200 overflow-hidden ring-2 ring-transparent group-hover:ring-blue-100 transition-all">
                <Image
                  src={userData?.avatar as string}
                  width={36}
                  height={36}
                  alt="avatar"
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <Avatar
                name={userData?.full_name || 'A'}
                color="#2563eb"
                round
                size="36"
                className="group-hover:ring-2 group-hover:ring-blue-100 transition-all"
              />
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
