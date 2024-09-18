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
  const screenTimeIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const updateActivity = useCallback(() => {
    if (isTabActiveRef.current) {
      lastActivityRef.current = Date.now();
      if (!isActiveRef.current) {
        isActiveRef.current = true;
        // console.log('Activity detected: User is now active');
        sendHeartbeat();
      }
      
      if (activityTimeoutRef.current) {
        clearTimeout(activityTimeoutRef.current);
      }
      
      activityTimeoutRef.current = setTimeout(() => {
        isActiveRef.current = false;
        // console.log('Inactivity timeout: User is now inactive');
        sendHeartbeat();
      }, ACTIVITY_TIMEOUT);
    }
  }, []);

  const sendHeartbeat = useCallback(() => {
    const currentTime = Date.now();
    const timeSinceLastHeartbeat = currentTime - lastHeartbeatRef.current;
    const timeSinceSessionStart = currentTime - sessionStartTimeRef.current;
    lastHeartbeatRef.current = currentTime;
  
    const isActive = isActiveRef.current && isTabActiveRef.current;
    
    if (!userId || !accessToken || !isTabActiveRef.current) {
      // console.log('Skipping normal heartbeat: User ID or access token missing, or tab inactive');
      // console.log('Sending inactive heartbeat instead');
      
      const inactiveHeartbeatData = {
        userId: userId || 'unknown',
        timestamp: currentTime,
        timeSinceLastHeartbeat,
        timeSinceSessionStart,
        isActive: false,
      };
      
      try {
        // console.log("Sending inactive heartbeat:", inactiveHeartbeatData);
        socketService.emit('screen_time_heartbeat', inactiveHeartbeatData, 'inbox');
      } catch (error) {
        console.error("Error sending inactive heartbeat:", error);
      }
      
      return;
    }
  
    // console.log(`Sending heartbeat - Active: ${isActive}, Tab Active: ${isTabActiveRef.current}`);
  
    const heartbeatData = {
      userId,
      timestamp: currentTime,
      timeSinceLastHeartbeat,
      timeSinceSessionStart,
      isActive,
    };
  
    try {
      // console.log("Sending heartbeat:", heartbeatData);
      socketService.emit('screen_time_heartbeat', heartbeatData, 'inbox');
    } catch (error) {
      console.error("Error sending heartbeat:", error);
    }
  }, [userId, accessToken]);

  useEffect(() => {
    if (!userId || !accessToken) {
      console.log('Screen time tracker not initialized: User ID or access token missing');
      return;
    }

    console.log('Initializing screen time tracker');
    sessionStartTimeRef.current = Date.now();
    lastActivityRef.current = Date.now();

    let heartbeatInterval: NodeJS.Timeout | undefined;

    const handleVisibilityChange = () => {
      isTabActiveRef.current = !document.hidden;
      // console.log(`Tab visibility changed: ${isTabActiveRef.current ? 'Visible' : 'Hidden'}`);
      if (document.hidden) {
        isActiveRef.current = false;
        // console.log('Tab hidden: User is now inactive');
      } else {
        // console.log('Tab visible: Updating activity');
        updateActivity();
      }
      sendHeartbeat();
    };

    const handleUserActivity = () => {
      // console.log('User activity detected');
      updateActivity();
    };

    const handleScreenTimeUpdate = (data: { sessionTime: number; connectedAt: string }) => {
      // console.log('Received screen time update:', data);
      setScreenTime(data.sessionTime);
      connectedAtRef.current = new Date(data.connectedAt).getTime();
    };

    const updateLocalScreenTime = () => {
      if (isActiveRef.current && isTabActiveRef.current) {
        setScreenTime(prevTime => prevTime + 1);
      }
    };

    try {
      if (!socketService.isConnected('inbox')) {
        // console.log('Connecting to socket service');
        socketService.connect(accessToken, 'inbox');
      }

      document.addEventListener('visibilitychange', handleVisibilityChange);
      ['mousemove', 'keydown', 'click', 'scroll', 'touchstart'].forEach(eventType => {
        window.addEventListener(eventType, handleUserActivity);
      });

      heartbeatInterval = setInterval(() => {
        if (isTabActiveRef.current) {
          // console.log('Heartbeat interval triggered');
          sendHeartbeat();
        } else {
          // console.log('Tab inactive: Sending inactive heartbeat');
          sendHeartbeat();
        }
      }, 10000);
      
      socketService.on('screen_time_update', handleScreenTimeUpdate, 'inbox');

      activityTimeoutRef.current = setTimeout(() => {
        isActiveRef.current = false;
        // console.log('Initial inactivity timeout: User is now inactive');
        sendHeartbeat();
      }, ACTIVITY_TIMEOUT);

      screenTimeIntervalRef.current = setInterval(updateLocalScreenTime, 1000);

      // console.log('Sending initial heartbeat');
      sendHeartbeat();
    } catch (error) {
      console.error("Error setting up screen time tracker:", error);
      if (heartbeatInterval) clearInterval(heartbeatInterval);
    }

    return () => {
      // console.log('Cleaning up screen time tracker');
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      ['mousemove', 'keydown', 'click', 'scroll', 'touchstart'].forEach(eventType => {
        window.removeEventListener(eventType, handleUserActivity);
      });
      if (heartbeatInterval) clearInterval(heartbeatInterval);
      if (activityTimeoutRef.current) clearTimeout(activityTimeoutRef.current);
      if (screenTimeIntervalRef.current) clearInterval(screenTimeIntervalRef.current);
      socketService.off('screen_time_update', handleScreenTimeUpdate, 'inbox');
    };
  }, [userId, accessToken, sendHeartbeat, updateActivity]);

  return screenTime;
};

export default useScreenTimeTracker;