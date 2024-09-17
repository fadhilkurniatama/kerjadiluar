import { useEffect, useRef, useCallback, useState } from 'react';
import { socketService } from '@kampus-gratis/apps/kg/config/socket.service';

const ACTIVITY_TIMEOUT = 180000; // 3 minutes

const useScreenTimeTracker = (userId: string | undefined, accessToken: string | null) => {
  const [screenTime, setScreenTime] = useState<number>(0);
  const sessionStartTimeRef = useRef<number>(Date.now());
  const lastHeartbeatRef = useRef<number>(Date.now());
  const lastActivityRef = useRef<number>(Date.now());
  const connectedAtRef = useRef<number>(Date.now());
  const isActiveRef = useRef<boolean>(true);
  const isTabActiveRef = useRef<boolean>(true);
  const activityTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const updateActivity = useCallback(() => {
    if (isTabActiveRef.current) {
      lastActivityRef.current = Date.now();
      if (!isActiveRef.current) {
        isActiveRef.current = true;
        sendHeartbeat();
      }
      
      if (activityTimeoutRef.current) {
        clearTimeout(activityTimeoutRef.current);
      }
      
      activityTimeoutRef.current = setTimeout(() => {
        isActiveRef.current = false;
        sendHeartbeat();
      }, ACTIVITY_TIMEOUT);
    }
  }, []);

  const sendHeartbeat = useCallback(() => {
    if (!userId || !accessToken || !isTabActiveRef.current) {
      return;
    }

    const currentTime = Date.now();
    const timeSinceLastHeartbeat = currentTime - lastHeartbeatRef.current;
    const timeSinceSessionStart = currentTime - sessionStartTimeRef.current;
    lastHeartbeatRef.current = currentTime;

    const heartbeatData = {
      userId,
      timestamp: currentTime,
      timeSinceLastHeartbeat,
      timeSinceSessionStart,
      isActive: isActiveRef.current && isTabActiveRef.current,
    };

    try {
      console.log("Sending heartbeat:", heartbeatData);
      socketService.emit('screen_time_heartbeat', heartbeatData, 'inbox');
    } catch (error) {
      console.error("Error sending heartbeat:", error);
    }
  }, [userId, accessToken]);

  useEffect(() => {
    if (!userId || !accessToken) {
      return;
    }

    sessionStartTimeRef.current = Date.now();
    lastActivityRef.current = Date.now();

    let heartbeatInterval: NodeJS.Timeout | undefined;

    const handleVisibilityChange = () => {
      isTabActiveRef.current = !document.hidden;
      if (document.hidden) {
        isActiveRef.current = false;
      } else {
        updateActivity();
      }
      sendHeartbeat();
    };

    const handleUserActivity = () => {
      updateActivity();
    };

    const handleScreenTimeUpdate = (data: { sessionTime: number; connectedAt: string }) => {
      setScreenTime(data.sessionTime);
      connectedAtRef.current = new Date(data.connectedAt).getTime();
    };

    try {
      if (!socketService.isConnected('inbox')) {
        socketService.connect(accessToken, 'inbox');
      }

      document.addEventListener('visibilitychange', handleVisibilityChange);
      ['mousemove', 'keydown', 'click', 'scroll', 'touchstart'].forEach(eventType => {
        window.addEventListener(eventType, handleUserActivity);
      });

      heartbeatInterval = setInterval(() => {
        if (isTabActiveRef.current) {
          sendHeartbeat();
        }
      }, 10000);
      
      socketService.on('screen_time_update', handleScreenTimeUpdate, 'inbox');

      activityTimeoutRef.current = setTimeout(() => {
        isActiveRef.current = false;
        sendHeartbeat();
      }, ACTIVITY_TIMEOUT);

      sendHeartbeat();
    } catch (error) {
      console.error("Error setting up screen time tracker:", error);
      if (heartbeatInterval) clearInterval(heartbeatInterval);
    }

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      ['mousemove', 'keydown', 'click', 'scroll', 'touchstart'].forEach(eventType => {
        window.removeEventListener(eventType, handleUserActivity);
      });
      if (heartbeatInterval) clearInterval(heartbeatInterval);
      if (activityTimeoutRef.current) clearTimeout(activityTimeoutRef.current);
      socketService.off('screen_time_update', handleScreenTimeUpdate, 'inbox');
    };
  }, [userId, accessToken, sendHeartbeat, updateActivity]);

  return screenTime;
};

export default useScreenTimeTracker;