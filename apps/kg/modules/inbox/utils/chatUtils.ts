export const indonesianMonths = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

export const formatDate = (date: Date): string => {
  if (!(date instanceof Date) || isNaN(date.getTime())) {
    console.error('Invalid date:', date);
    return 'Invalid Date';
  }

  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (date.toDateString() === today.toDateString()) {
    return 'Hari Ini';
  } else if (date.toDateString() === yesterday.toDateString()) {
    return 'Kemarin';
  } else {
    const day = date.getDate().toString().padStart(2, '0');
    const month = indonesianMonths[date.getMonth()];
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  }
};

export const sortAndGroupMessagesByDate = (messages: any[]): { date: Date; messages: any[] }[] => {
  const sortedMessages = [...messages].sort((a, b) => {
    const dateA = new Date(a?.created_at || a?.timestamp || 0);
    const dateB = new Date(b?.created_at || b?.timestamp || 0);
    return dateA.getTime() - dateB.getTime();
  });

  const groups: { [key: string]: any[] } = {};
  sortedMessages.forEach(message => {
    if (!message) return; // Skip if message is undefined
    
    const date = new Date(message.created_at || message.timestamp);
    if (!(date instanceof Date) || isNaN(date.getTime())) {
      console.error('Invalid date for message:', message);
      return;
    }
    const dateString = date.toDateString();
    if (!groups[dateString]) {
      groups[dateString] = [];
    }
    groups[dateString].push(message);
  });

  return Object.entries(groups).map(([dateString, messages]) => ({
    date: new Date(dateString),
    messages
  }));
};

export const formatTime = (dateString: string): string => {
  const date = new Date(dateString);
  if (!(date instanceof Date) || isNaN(date.getTime())) {
    console.error('Invalid date string:', dateString);
    return 'Invalid Time';
  }
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

export const safeToISOString = (date: Date): string => {
  if (!(date instanceof Date) || isNaN(date.getTime())) {
    console.error('Invalid date:', date);
    return 'Invalid Date';
  }
  return date.toISOString();
};