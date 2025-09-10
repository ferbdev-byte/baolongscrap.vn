'use client'
import { useEffect, useState } from 'react';

// Utility functions for analytics
export const generateVisitorId = () => {
  if (typeof window === 'undefined') return 'server_visitor';
  
  const existing = localStorage.getItem('visitor_id');
  if (existing) return existing;
  
  const newId = 'visitor_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  localStorage.setItem('visitor_id', newId);
  return newId;
};

export const generateSessionId = () => {
  if (typeof window === 'undefined') return 'server_session';
  
  const existing = sessionStorage.getItem('session_id');
  if (existing) return existing;
  
  const newId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  sessionStorage.setItem('session_id', newId);
  return newId;
};

export const trackPageView = async (pagePath, pageTitle) => {
  if (typeof window === 'undefined') return;
  
  const visitorId = generateVisitorId();
  const sessionId = generateSessionId();
  
  const data = {
    type: 'pageview',
    visitorId,
    sessionId,
    pagePath,
    pageTitle,
    timestamp: new Date().toISOString(),
    userAgent: navigator.userAgent,
    referrer: document.referrer,
    screenResolution: `${screen.width}x${screen.height}`,
    language: navigator.language,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
  };

  // Save to localStorage for immediate access
  try {
    const existingData = JSON.parse(localStorage.getItem('analytics_data') || '[]');
    existingData.push(data);
    
    // Keep only last 1000 records in localStorage
    if (existingData.length > 1000) {
      existingData.splice(0, existingData.length - 1000);
    }
    
    localStorage.setItem('analytics_data', JSON.stringify(existingData));
  } catch (error) {
    console.warn('Failed to save to localStorage:', error);
  }

  // Send to server API
  try {
    await fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
  } catch (error) {
    console.warn('Analytics tracking failed:', error);
  }
};

export const trackEvent = async (eventName, eventData = {}) => {
  if (typeof window === 'undefined') return;
  
  const visitorId = generateVisitorId();
  const sessionId = generateSessionId();
  
  const data = {
    type: 'event',
    visitorId,
    sessionId,
    eventName,
    eventData,
    timestamp: new Date().toISOString(),
    pagePath: window.location.pathname
  };

  // Save to localStorage
  try {
    const existingData = JSON.parse(localStorage.getItem('analytics_data') || '[]');
    existingData.push(data);
    localStorage.setItem('analytics_data', JSON.stringify(existingData));
  } catch (error) {
    console.warn('Failed to save event to localStorage:', error);
  }

  // Send to server
  try {
    await fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
  } catch (error) {
    console.warn('Event tracking failed:', error);
  }
};

export const getAnalyticsData = () => {
  if (typeof window === 'undefined') return [];
  return JSON.parse(localStorage.getItem('analytics_data') || '[]');
};

// Hook to track page views automatically
export const usePageTracking = () => {
  useEffect(() => {
    const trackCurrentPage = () => {
      trackPageView(window.location.pathname, document.title);
    };

    // Track initial page load
    trackCurrentPage();

    // Track page changes in SPA
    const originalPushState = history.pushState;
    const originalReplaceState = history.replaceState;

    history.pushState = function(...args) {
      originalPushState.apply(history, args);
      setTimeout(trackCurrentPage, 0);
    };

    history.replaceState = function(...args) {
      originalReplaceState.apply(history, args);
      setTimeout(trackCurrentPage, 0);
    };

    window.addEventListener('popstate', trackCurrentPage);

    return () => {
      history.pushState = originalPushState;
      history.replaceState = originalReplaceState;
      window.removeEventListener('popstate', trackCurrentPage);
    };
  }, []);
};

// Hook to track time on page
export const useTimeTracking = () => {
  useEffect(() => {
    const startTime = Date.now();
    
    const trackTimeOnPage = () => {
      const timeSpent = Date.now() - startTime;
      trackEvent('time_on_page', { 
        duration: timeSpent,
        page: window.location.pathname 
      });
    };

    // Track when user leaves page
    window.addEventListener('beforeunload', trackTimeOnPage);
    
    // Track periodically for long sessions
    const interval = setInterval(() => {
      trackEvent('session_ping', { 
        timeSpent: Date.now() - startTime,
        page: window.location.pathname 
      });
    }, 30000); // Every 30 seconds

    return () => {
      trackTimeOnPage();
      window.removeEventListener('beforeunload', trackTimeOnPage);
      clearInterval(interval);
    };
  }, []);
};
