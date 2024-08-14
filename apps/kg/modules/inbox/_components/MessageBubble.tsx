import React, { useState } from 'react';
import Image from 'next/image';
import { formatTime } from '../utils/chatUtils';
import Avatar from 'react-avatar';

interface MessageBubbleProps {
  fullName: string;
  content: string;
  timestamp: string;
  is_current_user: boolean;
  avatar: string;
  seen: boolean;
  showAvatar: boolean;
}

const DoubleTickIcon = ({ seen }: { seen: boolean }) => (
  <svg viewBox="0 0 16 15" width="16" height="15" className={`fill-current ${seen ? 'text-green-300' : 'text-white'}`}>
    <path d="M15.01 3.316l-.478-.372a.365.365 0 0 0-.51.063L8.666 9.879a.32.32 0 0 1-.484.033l-.358-.325a.319.319 0 0 0-.484.032l-.378.483a.418.418 0 0 0 .036.541l1.32 1.266c.143.14.361.125.484-.033l6.272-8.048a.366.366 0 0 0-.064-.512zm-4.1 0l-.478-.372a.365.365 0 0 0-.51.063L4.566 9.879a.32.32 0 0 1-.484.033L1.891 7.769a.366.366 0 0 0-.515.006l-.423.433a.364.364 0 0 0 .006.514l3.258 3.185c.143.14.361.125.484-.033l6.272-8.048a.365.365 0 0 0-.063-.51z"></path>
  </svg>
);

const MessageBubble: React.FC<MessageBubbleProps> = ({ fullName, content, timestamp, is_current_user, avatar, seen, showAvatar }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const maxLength = 150; // Maximum number of characters to show initially

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const displayContent = isExpanded ? content : content.slice(0, maxLength);

  return (
    <div className={`flex ${is_current_user ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`flex ${is_current_user ? 'flex-row-reverse' : 'flex-row'} items-start`}>
        {!is_current_user && showAvatar && (
          <div className="bg-neutral-100 flex items-center justify-center overflow-hidden rounded-md h-9 w-9 cursor-pointer group mr-3">
            {avatar ? (
              <Image
                src={avatar}
                alt={fullName}
                width={40}
                height={40}
                className="bg-white h-9 w-9 flex text-neutral-600 items-center justify-center font-[700] bg-center"
              />
            ) : (
              <Avatar
                name={fullName}
                size="40"
                round={false}
              />
            )}
          </div>
        )}
        <div className={`relative px-3 py-2 rounded-lg ${is_current_user ? 'bg-blue-500 text-white' : 'bg-white text-gray-800 border border-gray-200'} ${!is_current_user && !showAvatar ? 'ml-12' : ''} max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg`}>
          <p className="break-words">{displayContent}</p>
          {content.length > maxLength && (
            <button
              onClick={toggleExpand}
              className={`text-xs mt-1 ${is_current_user ? 'text-blue-200' : 'text-blue-500'}`}
            >
              {isExpanded ? 'Show less' : 'Show more'}
            </button>
          )}
          <div className={`flex items-center justify-end text-xs ${is_current_user ? 'text-blue-100' : 'text-gray-500'} mt-1`}>
            <span className="mr-1">{formatTime(timestamp)}</span>
            {is_current_user && <DoubleTickIcon seen={seen} />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;