'use client'
import { usePageTracking, useTimeTracking } from '@/src/utils/localAnalytics';

const AnalyticsTracker = () => {
  usePageTracking();
  useTimeTracking();
  
  return null; // This component doesn't render anything
};

export default AnalyticsTracker;
