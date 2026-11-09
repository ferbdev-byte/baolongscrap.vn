'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Truck, Search, Activity, User, MapPin } from 'lucide-react';
import { createClient } from '@/src/lib/supabase/client';

// Dynamically import Leaflet Map to avoid SSR window is not defined error
const LiveTrackingMap = dynamic(() => import('@/src/components/admin/LiveTrackingMap'), {
  ssr: false,
  loading: () => (
    <div className="h-[600px] w-full flex items-center justify-center bg-muted rounded-xl animate-pulse z-0">
      <div className="flex flex-col items-center text-muted-foreground">
        <MapPin size={48} className="mb-4 animate-bounce" />
        <p className="font-medium">Đang tải bản đồ...</p>
      </div>
    </div>
  ),
});

export default function DriverTrackingPage() {
  const [activeTrips, setActiveTrips] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    fetchUsers();
    fetchActiveTrips();

    // Subscribe to changes in trips table
    const channel = supabase
      .channel('public:trips')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'trips' }, payload => {
        fetchActiveTrips(); // Refresh on any change
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await fetch('/api/admin/users');
      const data = await res.json();
      if (data.success) {
        setUsers(data.users);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const fetchActiveTrips = async () => {
    try {
      const { data, error } = await supabase
        .from('trips')
        .select('*')
        .eq('status', 'in_progress')
        .order('started_at', { ascending: false });

      if (!error && data) {
        setActiveTrips(data);
      }
    } catch (error) {
      console.error('Error fetching trips:', error);
    } finally {
      setLoading(false);
    }
  };

  const getDriverName = driverId => {
    const user = users.find(u => u.id === driverId);
    if (!user) return driverId.substring(0, 8) + '...';
    return user.full_name || user.email.split('@')[0];
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Truck className="text-primary" />
            Live Tracking Tài Xế
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Theo dõi vị trí các xe đang đi công tác theo thời gian thực (Geofence Auto).
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Side: Map (Spans 3 cols on large screens) */}
        <div className="lg:col-span-3">
          <LiveTrackingMap users={users} />
        </div>

        {/* Right Side: Active Trips List */}
        <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden flex flex-col h-[600px]">
          <div className="p-4 border-b border-border bg-muted/60">
            <h2 className="font-semibold text-foreground flex items-center gap-2">
              <Activity size={18} className="text-blue-500" />
              Chuyến Đang Chạy ({activeTrips.length})
            </h2>
          </div>

          <div className="p-4 flex-1 overflow-y-auto space-y-4">
            {loading ? (
              <div className="text-center text-sm text-muted-foreground py-4">Đang tải...</div>
            ) : activeTrips.length === 0 ? (
              <div className="text-center text-sm text-muted-foreground py-8 flex flex-col items-center justify-center h-full">
                <Truck size={32} className="text-slate-300 mb-2" />
                <p>Không có xe nào đang chạy</p>
              </div>
            ) : (
              activeTrips.map(trip => (
                <div
                  key={trip.id}
                  className="p-3 rounded-lg border border-border bg-muted/60 hover:bg-blue-500/15 transition-colors"
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-medium px-2 py-1 bg-primary-soft text-primary rounded-full flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></span>
                      Đang chạy
                    </span>
                  </div>

                  <div className="space-y-2 mt-3">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <User size={14} />
                      <span className="truncate">
                        Tài xế:{' '}
                        <span className="font-medium text-foreground">
                          {getDriverName(trip.driver_id)}
                        </span>
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-xs text-muted-foreground pt-2 border-t border-border">
                      <span>Bắt đầu lúc:</span>
                      <span className="font-medium text-foreground/80">
                        {new Date(trip.started_at).toLocaleTimeString('vi-VN', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
