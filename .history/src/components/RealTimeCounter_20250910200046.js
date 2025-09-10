'use client'
import { useState, useEffect } from 'react';
import { getAnalyticsData } from '@/src/utils/localAnalytics';

const RealTimeCounter = () => {
  const [stats, setStats] = useState({
    todayViews: 0,
    todayVisitors: 0,
    currentSession: 0
  });

  useEffect(() => {
    const updateStats = () => {
      const data = getAnalyticsData();
      const today = new Date().toDateString();
      
      // Filter today's data
      const todayData = data.filter(item => 
        new Date(item.timestamp).toDateString() === today
      );

      const pageviews = todayData.filter(item => item.type === 'pageview');
      const uniqueVisitors = new Set(todayData.map(item => item.visitorId)).size;
      
      // Session time (rough estimate)
      const sessionStart = sessionStorage.getItem('session_start') || Date.now();
      const sessionTime = Math.floor((Date.now() - parseInt(sessionStart)) / 1000);

      setStats({
        todayViews: pageviews.length,
        todayVisitors: uniqueVisitors,
        currentSession: sessionTime
      });
    };

    // Set session start time
    if (!sessionStorage.getItem('session_start')) {
      sessionStorage.setItem('session_start', Date.now().toString());
    }

    updateStats();
    
    // Update every 10 seconds
    const interval = setInterval(updateStats, 10000);
    
    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return mins > 0 ? `${mins}:${secs.toString().padStart(2, '0')}` : `${secs}s`;
  };

  return (
    <div className="fixed top-20 right-4 z-30 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm p-3 rounded-lg shadow-lg border text-xs">
      <div className="flex items-center gap-2 mb-1">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
        <span className="font-semibold text-slate-700 dark:text-slate-300">Live Stats</span>
      </div>
      <div className="space-y-1 text-slate-600 dark:text-slate-400">
        <div>👁️ Hôm nay: {stats.todayViews}</div>
        <div>👥 Visitors: {stats.todayVisitors}</div>
        <div>⏱️ Session: {formatTime(stats.currentSession)}</div>
      </div>
    </div>
  );
};

export default RealTimeCounter;
