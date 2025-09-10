import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const ANALYTICS_FILE = path.join(process.cwd(), 'analytics-data.json');

// Ensure analytics file exists
function ensureAnalyticsFile() {
  if (!fs.existsSync(ANALYTICS_FILE)) {
    fs.writeFileSync(ANALYTICS_FILE, JSON.stringify([]));
  }
}

export async function POST(request) {
  try {
    const data = await request.json();
    
    // Validate required fields
    if (!data.type || !data.visitorId || !data.timestamp) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    ensureAnalyticsFile();
    
    // Read existing data
    const existingData = JSON.parse(fs.readFileSync(ANALYTICS_FILE, 'utf8'));
    
    // Add new data
    existingData.push({
      ...data,
      serverTimestamp: new Date().toISOString(),
      ip: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown'
    });

    // Keep only last 10000 records to prevent file from growing too large
    if (existingData.length > 10000) {
      existingData.splice(0, existingData.length - 10000);
    }

    // Write back to file
    fs.writeFileSync(ANALYTICS_FILE, JSON.stringify(existingData, null, 2));

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Analytics API error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function GET(request) {
  try {
    ensureAnalyticsFile();
    
    const data = JSON.parse(fs.readFileSync(ANALYTICS_FILE, 'utf8'));
    
    // Parse URL params for filtering
    const url = new URL(request.url);
    const days = parseInt(url.searchParams.get('days') || '7');
    const type = url.searchParams.get('type');
    
    // Filter by date
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    
    let filteredData = data.filter(item => 
      new Date(item.timestamp) >= cutoffDate
    );

    // Filter by type if specified
    if (type) {
      filteredData = filteredData.filter(item => item.type === type);
    }

    // Calculate basic stats
    const stats = {
      totalEvents: filteredData.length,
      uniqueVisitors: new Set(filteredData.map(item => item.visitorId)).size,
      uniqueSessions: new Set(filteredData.map(item => item.sessionId)).size,
      pageviews: filteredData.filter(item => item.type === 'pageview').length,
      events: filteredData.filter(item => item.type === 'event').length,
      topPages: {},
      topEvents: {},
      dailyStats: {}
    };

    // Calculate top pages
    filteredData.filter(item => item.type === 'pageview').forEach(item => {
      stats.topPages[item.pagePath] = (stats.topPages[item.pagePath] || 0) + 1;
    });

    // Calculate top events
    filteredData.filter(item => item.type === 'event').forEach(item => {
      stats.topEvents[item.eventName] = (stats.topEvents[item.eventName] || 0) + 1;
    });

    // Calculate daily stats
    filteredData.forEach(item => {
      const date = item.timestamp.split('T')[0];
      if (!stats.dailyStats[date]) {
        stats.dailyStats[date] = { pageviews: 0, events: 0, visitors: new Set() };
      }
      
      if (item.type === 'pageview') stats.dailyStats[date].pageviews++;
      if (item.type === 'event') stats.dailyStats[date].events++;
      stats.dailyStats[date].visitors.add(item.visitorId);
    });

    // Convert visitor sets to counts
    Object.keys(stats.dailyStats).forEach(date => {
      stats.dailyStats[date].visitors = stats.dailyStats[date].visitors.size;
    });

    return NextResponse.json({
      stats,
      rawData: filteredData
    });
  } catch (error) {
    console.error('Analytics GET error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
