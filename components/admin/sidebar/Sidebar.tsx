'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useState, useEffect } from 'react';
import { signOut, useSession } from 'next-auth/react';
import {
  ChevronDown,
  LogOut,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { cn } from '@/utils/cn';

interface SidebarItem {
  title: string;
  path: string;
  icon?: React.ReactNode;
  children?: SidebarItem[];
}

interface SidebarCategory {
  title: string;
  items: SidebarItem[];
}

const SidebarItem: React.FC<{
  item: SidebarItem;
  pathname: string;
  isOpen: boolean;
  toggleMenu: (path: string) => void;
  isCollapsed: boolean;
}> = ({ item, pathname, isOpen, toggleMenu, isCollapsed }) => {
  const handleClick = (e: React.MouseEvent) => {
    if (item.children && item.children.length > 0) {
      e.preventDefault();
      toggleMenu(item.path);
    }
  };

  const isActive =
    pathname === item.path ||
    (item.path !== '/admin' && pathname.startsWith(`${item.path}/`));
  const itemIsOpen = isActive || (item.children && isOpen);

  const content = (
    <div
      className={cn(
        'group flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 cursor-pointer text-sm font-medium mb-1',
        isActive
          ? 'bg-white/20 text-white shadow-lg shadow-red-900/20'
          : 'text-white/80 hover:bg-white/10 hover:text-white'
      )}
      onClick={handleClick}
      title={isCollapsed ? item.title : undefined}
    >
      <span
        className={cn(
          'flex items-center justify-center transition-colors shrink-0',
          isActive ? 'text-white' : 'text-white/60 group-hover:text-white'
        )}
      >
        {item.icon}
      </span>
      {!isCollapsed && <span className="flex-1 truncate">{item.title}</span>}
      {!isCollapsed && item.children && item.children.length > 0 && (
        <span
          className={cn(
            'transition-transform duration-200',
            itemIsOpen ? 'rotate-180' : ''
          )}
        >
          <ChevronDown size={14} />
        </span>
      )}
    </div>
  );

  return (
    <div className="mb-0.5">
      {item.children && item.children.length > 0 ? (
        content
      ) : (
        <Link href={item.path}>{content}</Link>
      )}

      {!isCollapsed &&
        itemIsOpen &&
        item.children &&
        item.children.length > 0 && (
          <div className="ml-4 mt-1 space-y-0.5 border-l border-slate-700 pl-2">
            {item.children.map((child) => (
              <SidebarItem
                key={child.title}
                item={child}
                pathname={pathname}
                isOpen={isOpen}
                toggleMenu={toggleMenu}
                isCollapsed={isCollapsed}
              />
            ))}
          </div>
        )}
    </div>
  );
};

const Sidebar: React.FC<{
  children: React.ReactNode;
  dataSidebar: SidebarCategory[];
}> = ({ children, dataSidebar }) => {
  const pathname = usePathname();
  const { data } = useSession();
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Close mobile sidebar on route change
  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  const toggleMenu = (path: string) => {
    setOpenMenus((prev) => ({
      ...prev,
      [path]: !prev[path],
    }));
  };

  const handleLogout = async () => {
    if (confirm('Apakah Anda yakin ingin keluar?')) {
      await signOut({ callbackUrl: '/auth/login' });
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-montserrat overflow-hidden">
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 bg-[#C13152] flex flex-col transition-all duration-300 border-r border-[#a82847]',
          isCollapsed ? 'w-20' : 'w-64',
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* Header/Logo */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-[#a82847]">
          <Link
            href="/admin/dashboard"
            className="flex items-center gap-2 overflow-hidden"
          >
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center text-white font-bold text-xl shrink-0">
              K
            </div>
            {!isCollapsed && (
              <span className="text-xl font-bold tracking-tight text-white whitespace-nowrap">
                Kerjadiluar.id
              </span>
            )}
          </Link>
          <button
            onClick={() => setIsMobileOpen(false)}
            className="lg:hidden text-slate-400 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto py-6 px-4 custom-scrollbar">
          <div className="space-y-8">
            {dataSidebar?.map((category) => (
              <div key={category.title}>
                {!isCollapsed && (
                  <h3 className="px-3 mb-3 text-[10px] font-bold text-white/50 uppercase tracking-[0.2em]">
                    {category.title}
                  </h3>
                )}
                <nav className="space-y-1">
                  {category.items.map((item) => (
                    <SidebarItem
                      key={item.title}
                      item={item}
                      pathname={pathname}
                      isOpen={openMenus[item.path] || false}
                      toggleMenu={toggleMenu}
                      isCollapsed={isCollapsed}
                    />
                  ))}
                </nav>
              </div>
            ))}
          </div>
        </div>

        {/* Footer actions */}
        <div className="p-4 border-t border-[#a82847] bg-[#C13152]/50">
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden lg:flex w-full items-center gap-3 px-3 py-2 text-sm font-medium text-slate-400 rounded-lg hover:bg-slate-800 hover:text-white transition-colors group mb-2"
          >
            {isCollapsed ? (
              <ChevronRight size={18} />
            ) : (
              <ChevronLeft size={18} />
            )}
            {!isCollapsed && <span>Ciutkan Menu</span>}
          </button>

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 px-3 py-2 text-sm font-medium text-slate-400 rounded-lg hover:bg-red-500/10 hover:text-red-400 transition-colors group"
          >
            <LogOut
              size={18}
              className="text-slate-400 group-hover:text-red-400"
            />
            {!isCollapsed && <span>Keluar Sistem</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div
        className={cn(
          'flex-1 flex flex-col min-h-screen transition-all duration-300',
          isCollapsed ? 'lg:ml-20' : 'lg:ml-64'
        )}
      >
        {/* Mobile Header Toggle */}
        <div className="sticky top-0 z-30 flex items-center h-16 px-4 bg-white border-b border-slate-200 lg:hidden">
          <button
            onClick={() => setIsMobileOpen(true)}
            className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
          >
            <Menu size={24} />
          </button>
          <div className="ml-4 font-bold text-slate-800">Kerjadiluar Admin</div>
        </div>

        {children}
      </div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #334155;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #475569;
        }
      `}</style>
    </div>
  );
};

export default Sidebar;
