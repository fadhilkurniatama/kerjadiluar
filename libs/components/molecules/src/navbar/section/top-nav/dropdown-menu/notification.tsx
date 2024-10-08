import { Menu } from '@headlessui/react';
import React, { useState } from 'react';
import { AiOutlineBell, AiOutlineMessage, AiOutlineUser } from 'react-icons/ai';

export const NavbarNotification = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'New Message',
      description: 'You have a new message from John',
      icon: AiOutlineMessage,
      timestamp: new Date(Date.now() - 3600000),
      seen: false,
    },
    {
      id: 2,
      title: 'Friend Request',
      description: 'Sarah sent you a friend request',
      icon: AiOutlineUser,
      timestamp: new Date(Date.now() - 86400000),
      seen: false,
    },
    {
      id: 3,
      title: 'Weekly Update',
      description: "Check out this week's summary",
      icon: AiOutlineBell,
      timestamp: new Date(Date.now() - 259200000),
      seen: true,
    },
  ]);

  const unseenCount = notifications.filter((n) => !n.seen).length;

  const formatTimestamp = (timestamp: Date) => {
    const diff = (new Date().getTime() - timestamp.getTime()) / 1000;
    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)} minutes ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`;
    return `${Math.floor(diff / 86400)} days ago`;
  };

  const markAsSeen = (id: number) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, seen: true } : n))
    );
  };

  return (
    <Menu as="div" className="relative inline-block text-left">
      <div className="relative">
        <Menu.Button
          className="flex items-center justify-center bg-blue-500 hover:bg-blue-600 transition-colors duration-200 h-10 w-10 p-2 rounded-lg"
          aria-label="notifications"
        >
          <AiOutlineBell className="text-xl text-white" />
          {unseenCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
              {unseenCount}
            </span>
          )}
        </Menu.Button>
      </div>

      <Menu.Items className="absolute right-0 mt-2 w-80 origin-top-right bg-white divide-y divide-gray-100 rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
        <div className="py-2">
          {notifications.map((notification, index) => (
            <React.Fragment key={notification.id}>
              <Menu.Item>
                {({ active }) => (
                  <button
                    className={`${
                      active ? 'bg-blue-50' : 'bg-white'
                    } group flex rounded-md items-center w-full px-4 py-3 text-sm ${
                      !notification.seen ? 'bg-blue-50' : ''
                    }`}
                    onClick={() => markAsSeen(notification.id)}
                  >
                    <div className="flex-shrink-0 mr-3">
                      <notification.icon
                        className={`h-6 w-6 ${
                          notification.seen ? 'text-gray-400' : 'text-blue-500'
                        }`}
                      />
                    </div>
                    <div className="flex flex-col items-start flex-grow">
                      <span
                        className={`font-medium ${
                          notification.seen ? 'text-gray-700' : 'text-gray-900'
                        }`}
                      >
                        {notification.title}
                      </span>
                      <span className="text-gray-500">
                        {notification.description}
                      </span>
                      <span className="text-xs text-gray-400 mt-1">
                        {formatTimestamp(notification.timestamp)}
                      </span>
                    </div>
                  </button>
                )}
              </Menu.Item>
              {index < notifications.length - 1 && (
                <div className="my-1 border-t border-gray-100"></div>
              )}
            </React.Fragment>
          ))}
        </div>
      </Menu.Items>
    </Menu>
  );
};
