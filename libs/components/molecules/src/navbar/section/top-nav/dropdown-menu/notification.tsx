import { Menu, Transition } from '@headlessui/react';
import { useGetNotification } from '@kampus-gratis/apps/kg/hooks/notification/hook';
import React, { Fragment } from 'react';
import {
  AiOutlineBell,
  AiOutlineCheckCircle,
  AiOutlineWarning,
} from 'react-icons/ai';
import { FiBook } from 'react-icons/fi';
import { IoSchoolOutline } from 'react-icons/io5';
import { RxCross2 } from 'react-icons/rx';

export const NavbarNotification = () => {
  const { data, isLoading } = useGetNotification();
  const notifications = data?.data?.notifications ?? [];
  const unseenCount = notifications.filter((n) => !n.seen_at).length;

  const getNotificationStyles = (type: string) => {
    const styles = {
      icon: '',
      bg: '',
      component: AiOutlineBell,
    };

    switch (type) {
      case 'STUDENT_SUBJECT':
        return {
          icon: 'text-green-500',
          bg: 'bg-green-50',
          component: FiBook,
        };
      case 'CERTIFICATE':
        return {
          icon: 'text-blue-500',
          bg: 'bg-blue-50',
          component: IoSchoolOutline,
        };
      case 'WARNING':
        return {
          icon: 'text-yellow-500',
          bg: 'bg-yellow-50',
          component: AiOutlineWarning,
        };
      case 'SUCCESS':
        return {
          icon: 'text-emerald-500',
          bg: 'bg-emerald-50',
          component: AiOutlineCheckCircle,
        };
      default:
        return {
          icon: 'text-blue-500',
          bg: 'bg-blue-50',
          component: AiOutlineBell,
        };
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const diff = (new Date().getTime() - date.getTime()) / 1000;
    if (diff < 60) return 'Baru saja';
    if (diff < 3600) return `${Math.floor(diff / 60)} menit yang lalu`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} jam yang lalu`;
    return `${Math.floor(diff / 86400)} hari yang lalu`;
  };

  if (isLoading) return;

  // Mobile Notification Panel
  const MobileNotificationPanel = ({
    isOpen,
    close,
  }: {
    isOpen: boolean;
    close: () => void;
  }) => (
    <Transition
      show={isOpen}
      as={Fragment}
      enter="transition ease-out duration-200"
      enterFrom="opacity-0 translate-y-1"
      enterTo="opacity-100 translate-y-0"
      leave="transition ease-in duration-150"
      leaveFrom="opacity-100 translate-y-0"
      leaveTo="opacity-0 translate-y-1"
    >
      <div className="fixed inset-0 z-50 bg-white">
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Notifikasi</h3>
            <p className="text-sm text-gray-500">
              {unseenCount} notifikasi belum dibaca
            </p>
          </div>
          <button
            onClick={close}
            className="p-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-100"
          >
            <RxCross2 className="w-6 h-6" />
          </button>
        </div>
        <div className="overflow-y-auto h-[calc(100vh-64px)]">
          {notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full px-4 py-8">
              <AiOutlineBell className="w-12 h-12 text-gray-400 mb-3" />
              <p className="text-gray-500">Tidak ada notifikasi</p>
            </div>
          ) : (
            notifications.map((notification, index) => {
              const style = getNotificationStyles(notification.type);
              const IconComponent = style.component;

              return (
                <div key={notification.id}>
                  <button className="w-full px-4 py-3 flex items-start text-left">
                    <div
                      className={`flex-shrink-0 mr-3 p-2 rounded-lg ${style.bg}`}
                    >
                      <IconComponent className={`h-5 w-5 ${style.icon}`} />
                    </div>
                    <div className="flex-grow min-w-0">
                      <div className="flex justify-between items-start">
                        <span
                          className={`font-medium text-gray-900 ${
                            !notification.seen_at ? 'font-semibold' : ''
                          }`}
                        >
                          {notification.title}
                        </span>
                        <span className="text-xs text-gray-400 ml-2 flex-shrink-0">
                          {formatTimestamp(notification.created_at)}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">
                        {notification.message}
                      </p>
                      {/* {!notification.seen_at && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-50 text-blue-600 mt-2">
                          Belum dibaca
                        </span>
                      )} */}
                    </div>
                  </button>
                  {index < notifications.length - 1 && (
                    <div className="border-b border-gray-100" />
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </Transition>
  );

  return (
    <Menu as="div" className="relative inline-block text-left">
      {({ open, close }) => (
        <>
          <div className="relative">
            <Menu.Button
              className="flex items-center justify-center bg-white hover:bg-gray-50 border border-gray-200 transition-colors duration-200 h-10 w-10 p-2 rounded-lg"
              aria-label="notifications"
            >
              <AiOutlineBell className="text-xl text-gray-600" />
              {unseenCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {unseenCount}
                </span>
              )}
            </Menu.Button>
          </div>

          {/* Desktop Dropdown */}
          <div className="hidden md:block">
            <Transition
              as={Fragment}
              enter="transition ease-out duration-200"
              enterFrom="opacity-0 translate-y-1"
              enterTo="opacity-100 translate-y-0"
              leave="transition ease-in duration-150"
              leaveFrom="opacity-100 translate-y-0"
              leaveTo="opacity-0 translate-y-1"
            >
              <Menu.Items className="absolute right-0 mt-2 w-[420px] origin-top-right bg-white rounded-xl shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none max-h-[80vh] divide-y divide-gray-100">
                <div className="px-4 py-3 bg-primary-500 text-white rounded-t-xl">
                  <h3 className="text-md font-semibold">Notifikasi</h3>
                  <p className="text-xs mt-1">
                    {unseenCount} notifikasi belum dibaca
                  </p>
                </div>
                <div className="py-2 overflow-y-auto max-h-[70vh]">
                  {notifications.length === 0 ? (
                    <div className="px-4 py-8 text-sm text-gray-500 text-center">
                      <AiOutlineBell className="mx-auto h-8 w-8 text-gray-400 mb-2" />
                      <p>Tidak ada notifikasi</p>
                    </div>
                  ) : (
                    notifications.map((notification, index) => {
                      const style = getNotificationStyles(notification.type);
                      const IconComponent = style.component;

                      return (
                        <React.Fragment key={notification.id}>
                          <Menu.Item>
                            {({ active }) => (
                              <button
                                className={`${
                                  active ? 'bg-gray-50' : 'bg-white'
                                } group flex items-start w-full px-4 py-3 text-sm transition-colors duration-150`}
                              >
                                <div
                                  className={`flex-shrink-0 mr-3 p-2 rounded-lg ${style.bg}`}
                                >
                                  <IconComponent
                                    className={`h-5 w-5 ${style.icon}`}
                                  />
                                </div>
                                <div className="flex flex-col items-start flex-grow min-w-0">
                                  <div className="flex items-center justify-between w-full">
                                    <span
                                      className={`font-medium text-gray-900 text-start ${
                                        !notification.seen_at
                                          ? 'font-semibold'
                                          : ''
                                      }`}
                                    >
                                      {notification.title}
                                    </span>
                                  </div>
                                  <p className="text-gray-500 mt-1 text-start">
                                    {notification.message}
                                  </p>
                                  <div className="flex justify-between w-full items-center">
                                    {/* {!notification.seen_at && (
                                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-50 text-blue-600 mt-2">
                                        Belum dibaca
                                      </span>
                                    )} */}
                                    <span className="text-xs text-gray-400 flex-shrink-0">
                                      {formatTimestamp(notification.created_at)}
                                    </span>
                                  </div>
                                </div>
                              </button>
                            )}
                          </Menu.Item>
                          {index < notifications.length - 1 && (
                            <div className="border-t border-gray-100"></div>
                          )}
                        </React.Fragment>
                      );
                    })
                  )}
                </div>
              </Menu.Items>
            </Transition>
          </div>

          {/* Mobile Panel */}
          <div className="md:hidden">
            <MobileNotificationPanel isOpen={open} close={close} />
          </div>
        </>
      )}
    </Menu>
  );
};

export default NavbarNotification;
