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
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { createClient } from '@/src/lib/supabase/client';

// Fix for default marker icons in Leaflet with Webpack/Next.js
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Company coordinates
const COMPANY_COORD = [9.9787181, 105.1032723];

export default function LiveTrackingMap() {
  const [trips, setTrips] = useState([]);
  const [locations, setLocations] = useState({}); // { tripId: [{lat, lng}, ...] }
  const supabase = createClient();
  const mapRef = useRef();

  useEffect(() => {
    // 1. Fetch active trips
    const fetchActiveTrips = async () => {
      const { data, error } = await supabase
        .from('trips')
        .select(
          `
          id,
          driver_id,
          started_at,
          status
        `
        )
        .eq('status', 'in_progress');

      if (!error && data) {
        setTrips(data);
        // Fetch existing locations for these trips
        data.forEach(trip => {
          fetchTripLocations(trip.id);
        });
      }
    };

    const fetchTripLocations = async tripId => {
      const { data, error } = await supabase
        .from('driver_locations')
        .select('latitude, longitude, recorded_at')
        .eq('trip_id', tripId)
        .order('recorded_at', { ascending: true });

      if (!error && data) {
        setLocations(prev => ({
          ...prev,
          [tripId]: data.map(d => [d.latitude, d.longitude]),
        }));
      }
    };

    fetchActiveTrips();

    // 2. Subscribe to new locations via Realtime
    const channel = supabase
      .channel('public:driver_locations')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'driver_locations',
        },
        payload => {
          const newLoc = payload.new;
          setLocations(prev => {
            const existingLocs = prev[newLoc.trip_id] || [];
            return {
              ...prev,
              [newLoc.trip_id]: [...existingLocs, [newLoc.latitude, newLoc.longitude]],
            };
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <div
      className="h-[600px] w-full rounded-xl overflow-hidden shadow-sm border border-slate-200"
      style={{ zIndex: 0 }}
    >
      <MapContainer
        center={COMPANY_COORD}
        zoom={14}
        style={{ height: '100%', width: '100%', zIndex: 0 }}
        ref={mapRef}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Company Marker & Geofence Circle */}
        <Marker position={COMPANY_COORD}>
          <Popup>Bảo Long Scrap (Điểm gốc)</Popup>
        </Marker>
        <Circle
          center={COMPANY_COORD}
          pathOptions={{ color: 'blue', fillColor: 'blue', fillOpacity: 0.1 }}
          radius={200} // 200m
        />

        {/* Render Drivers and their paths */}
        {trips.map(trip => {
          const tripLocs = locations[trip.id] || [];
          if (tripLocs.length === 0) return null;

          const currentLocation = tripLocs[tripLocs.length - 1];

          return (
            <FeatureGroup key={trip.id}>
              {/* Path Polyline */}
              <Polyline positions={tripLocs} pathOptions={{ color: 'red', weight: 3 }} />
              {/* Current Location Marker */}
              <Marker position={currentLocation}>
                <Popup>
                  Xe đang di chuyển (Tài xế ID: {trip.driver_id.substring(0, 8)})<br />
                  Bắt đầu: {new Date(trip.started_at).toLocaleTimeString('vi-VN')}
                </Popup>
              </Marker>
            </FeatureGroup>
          );
        })}
      </MapContainer>
    </div>
  );
}
