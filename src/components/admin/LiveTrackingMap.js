'use client';

import React, { useEffect, useState, useRef } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  Circle,
  FeatureGroup,
} from 'react-leaflet';
import ReactLeafletDriftMarker from 'react-leaflet-drift-marker';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { createClient } from '@/src/lib/supabase/client';
import { renderToStaticMarkup } from 'react-dom/server';
import { Factory, Truck } from 'lucide-react';

// Lucide icons as SVG strings for Leaflet divIcon markers
const markerSvg = (Icon, color) =>
  renderToStaticMarkup(<Icon size={18} color={color} strokeWidth={2} aria-hidden="true" />);

// Fix Leaflet default icon in Next.js
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Truck icon (animated pulse for active driver)
const createTruckIcon = (isMoving = false) =>
  L.divIcon({
    className: '',
    html: `
      <div style="
        position: relative;
        width: 44px; height: 44px;
        display: flex; align-items: center; justify-content: center;
      ">
        ${
          isMoving
            ? `
          <div style="
            position: absolute; inset: 0;
            background: #10b981; border-radius: 50%; opacity: 0.25;
            animation: ping 1.5s cubic-bezier(0,0,0.2,1) infinite;
          "></div>
        `
            : ''
        }
        <div style="
          width: 36px; height: 36px; border-radius: 50%;
          background: ${isMoving ? '#3dff8f' : '#64748b'};
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        ">${markerSvg(Truck, isMoving ? '#05110c' : '#ffffff')}</div>
      </div>
      <style>
        @keyframes ping {
          75%, 100% { transform: scale(2); opacity: 0; }
        }
      </style>
    `,
    iconSize: [44, 44],
    iconAnchor: [22, 22],
    popupAnchor: [0, -24],
  });

// Company HQ marker
const companyIcon = L.divIcon({
  className: '',
  html: `
    <div style="
      width: 40px; height: 40px; border-radius: 50%;
      background: #05110c; border: 2px solid #3dff8f;
      display: flex; align-items: center; justify-content: center;
      box-shadow: 0 2px 8px rgba(0,0,0,0.4);
    ">${markerSvg(Factory, '#3dff8f')}</div>
  `,
  iconSize: [40, 40],
  iconAnchor: [20, 20],
  popupAnchor: [0, -22],
});

// Company coordinates (Bao Long Scrap HQ)
const COMPANY_COORD = [9.9787181, 105.1032723];
const GEOFENCE_RADIUS_M = 300; // 300m geofence

// Color palette for multiple drivers
const DRIVER_COLORS = ['#e11d48', '#7c3aed', '#0891b2', '#ea580c', '#059669'];

export default function LiveTrackingMap({ users = [] }) {
  const [trips, setTrips] = useState([]);
  // { tripId: { points: [[lat,lng]], latestSpeed: 0, isMoving: false, driverEmail: '' } }
  const [tripData, setTripData] = useState({});
  const supabase = createClient();
  const mapRef = useRef();

  useEffect(() => {
    const fetchActiveTrips = async () => {
      const { data: tripsData, error } = await supabase
        .from('trips')
        .select('id, driver_id, started_at, status, total_km')
        .eq('status', 'in_progress');

      if (!error && tripsData) {
        setTrips(tripsData);

        // Fetch locations for each active trip
        for (const trip of tripsData) {
          fetchTripLocations(trip.id);
        }
      }
    };

    const fetchTripLocations = async tripId => {
      const { data, error } = await supabase
        .from('driver_locations')
        .select('latitude, longitude, speed_kmh, is_moving, recorded_at')
        .eq('trip_id', tripId)
        .order('recorded_at', { ascending: true });

      if (!error && data && data.length > 0) {
        const latest = data[data.length - 1];
        setTripData(prev => ({
          ...prev,
          [tripId]: {
            points: data.map(d => [d.latitude, d.longitude]),
            latestSpeed: latest.speed_kmh ?? 0,
            isMoving: latest.is_moving ?? false,
            lastSeen: latest.recorded_at,
          },
        }));
      }
    };

    fetchActiveTrips();

    // Real-time: subscribe to new location inserts
    const locChannel = supabase
      .channel('live:driver_locations')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'driver_locations' },
        payload => {
          const newLoc = payload.new;
          setTripData(prev => {
            const existing = prev[newLoc.trip_id] || {
              points: [],
              latestSpeed: 0,
              isMoving: false,
              lastSeen: null,
            };
            return {
              ...prev,
              [newLoc.trip_id]: {
                points: [...existing.points, [newLoc.latitude, newLoc.longitude]],
                latestSpeed: newLoc.speed_kmh ?? existing.latestSpeed,
                isMoving: newLoc.is_moving ?? existing.isMoving,
                lastSeen: newLoc.recorded_at,
              },
            };
          });
        }
      )
      .subscribe();

    // Real-time: subscribe to trip status changes (completed → remove from map)
    const tripChannel = supabase
      .channel('live:trips')
      // New trips started after the page loaded must appear too
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'trips' }, payload => {
        const trip = payload.new;
        if (trip.status !== 'in_progress') return;
        setTrips(prev =>
          prev.some(t => t.id === trip.id)
            ? prev
            : [
                ...prev,
                {
                  id: trip.id,
                  driver_id: trip.driver_id,
                  started_at: trip.started_at,
                  status: trip.status,
                  total_km: trip.total_km,
                },
              ]
        );
      })
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'trips' }, payload => {
        if (payload.new.status === 'completed') {
          setTrips(prev => prev.filter(t => t.id !== payload.new.id));
          setTripData(prev => {
            const updated = { ...prev };
            delete updated[payload.new.id];
            return updated;
          });
        }
      })
      .subscribe();

    return () => {
      supabase.removeChannel(locChannel);
      supabase.removeChannel(tripChannel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const formatLastSeen = iso => {
    if (!iso) return 'N/A';
    const d = new Date(iso);
    return d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  return (
    <div
      className="h-[600px] w-full rounded-xl overflow-hidden shadow-sm border border-border"
      style={{ zIndex: 0 }}
    >
      <MapContainer
        center={COMPANY_COORD}
        zoom={13}
        style={{ height: '100%', width: '100%', zIndex: 0 }}
        ref={mapRef}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Company HQ Marker + Geofence */}
        <Marker position={COMPANY_COORD} icon={companyIcon}>
          <Popup>
            <strong>Bảo Long Scrap</strong>
            <br />
            Khu vực kho chính (300m)
          </Popup>
        </Marker>
        <Circle
          center={COMPANY_COORD}
          pathOptions={{
            color: '#1e40af',
            fillColor: '#3b82f6',
            fillOpacity: 0.08,
            dashArray: '6 4',
          }}
          radius={GEOFENCE_RADIUS_M}
        />

        {/* Active Drivers */}
        {trips.map((trip, idx) => {
          const data = tripData[trip.id];
          if (!data || data.points.length === 0) return null;

          const color = DRIVER_COLORS[idx % DRIVER_COLORS.length];
          const currentPos = data.points[data.points.length - 1];
          const totalKm = parseFloat(trip.total_km || 0).toFixed(1);

          const driverUser = users.find(u => u.id === trip.driver_id);
          const driverName = driverUser
            ? driverUser.full_name || driverUser.email.split('@')[0]
            : `Xe #${idx + 1}`;

          return (
            <FeatureGroup key={trip.id}>
              {/* Route Polyline */}
              {data.points.length > 1 && (
                <Polyline
                  positions={data.points}
                  pathOptions={{
                    color,
                    weight: 3,
                    opacity: 0.8,
                    dashArray: data.isMoving ? undefined : '8 6',
                  }}
                />
              )}

              {/* Current Driver Marker */}
              <ReactLeafletDriftMarker
                position={currentPos}
                duration={3000}
                icon={createTruckIcon(data.isMoving)}
              >
                <Popup>
                  <div style={{ minWidth: 180 }}>
                    <div
                      style={{ fontWeight: 700, marginBottom: 6, fontSize: 14, display: 'flex', alignItems: 'center', gap: 6 }}
                    >
                      <Truck size={16} strokeWidth={1.75} aria-hidden="true" /> {driverName}
                    </div>
                    <table style={{ width: '100%', fontSize: 12, borderCollapse: 'collapse' }}>
                      <tbody>
                        <tr>
                          <td style={{ color: '#64748b', paddingBottom: 3 }}>Trạng thái</td>
                          <td
                            style={{
                              fontWeight: 600,
                              color: data.isMoving ? '#10b981' : '#64748b',
                            }}
                          >
                            {data.isMoving ? '● Đang chạy' : '○ Đứng yên'}
                          </td>
                        </tr>
                        <tr>
                          <td style={{ color: '#64748b', paddingBottom: 3 }}>Tốc độ</td>
                          <td style={{ fontWeight: 600 }}>{data.latestSpeed.toFixed(1)} km/h</td>
                        </tr>
                        <tr>
                          <td style={{ color: '#64748b', paddingBottom: 3 }}>Km đã đi</td>
                          <td style={{ fontWeight: 600 }}>{totalKm} km</td>
                        </tr>
                        <tr>
                          <td style={{ color: '#64748b', paddingBottom: 3 }}>Cập nhật</td>
                          <td style={{ fontWeight: 600 }}>{formatLastSeen(data.lastSeen)}</td>
                        </tr>
                        <tr>
                          <td style={{ color: '#64748b' }}>Bắt đầu</td>
                          <td style={{ fontWeight: 600 }}>
                            {new Date(trip.started_at).toLocaleTimeString('vi-VN', {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </Popup>
              </ReactLeafletDriftMarker>
            </FeatureGroup>
          );
        })}
      </MapContainer>
    </div>
  );
}
