'use client'
import { usePageTracking, useTimeTracking } from '@/src/utils/localAnalytics';
import ScrollTracker from './ScrollTracker';

const AnalyticsTracker = () => {
  usePageTracking();
  useTimeTracking();
  
  return <ScrollTracker />;
};

export default AnalyticsTracker;
