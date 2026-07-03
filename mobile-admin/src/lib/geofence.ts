/**
 * geofence.ts
 * Geofence utilities — replaces IP-based office detection.
 * Uses haversine distance to check proximity to company HQ.
 */
import * as Location from 'expo-location';
import haversine from 'haversine';

// ─── Company locations (add more if multi-site) ────────────────────
export const COMPANY_LOCATIONS = [
  {
    name: 'Kho Bảo Long',
    latitude: 9.9787181,
    longitude: 105.1032723,
    radiusMeters: 300,
  },
  // Add more locations here if needed
];

export type GeofenceStatus = 'at_company' | 'near_company' | 'remote';

export interface GeofenceResult {
  status: GeofenceStatus;
  distanceMeters: number;
  nearestSite: typeof COMPANY_LOCATIONS[0] | null;
  coords: { latitude: number; longitude: number } | null;
}

/**
 * Check if the device is within any company geofence.
 * Requests foreground location permission if not already granted.
 */
export const checkGeofence = async (): Promise<GeofenceResult> => {
  const nullResult: GeofenceResult = {
    status: 'remote',
    distanceMeters: Infinity,
    nearestSite: null,
    coords: null,
  };

  try {
    // Request location permission
    const { status: permStatus } = await Location.requestForegroundPermissionsAsync();
    if (permStatus !== 'granted') return nullResult;

    // Get current position (balanced accuracy = faster, less battery)
    const loc = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });

    const { latitude, longitude } = loc.coords;

    let minDistance = Infinity;
    let nearestSite = null;

    for (const site of COMPANY_LOCATIONS) {
      const distanceMeters = haversine(
        { latitude, longitude },
        { latitude: site.latitude, longitude: site.longitude },
        { unit: 'meter' }
      );

      if (distanceMeters < minDistance) {
        minDistance = distanceMeters;
        nearestSite = site;
      }
    }

    let status: GeofenceStatus;
    if (nearestSite && minDistance <= nearestSite.radiusMeters) {
      status = 'at_company';
    } else if (nearestSite && minDistance <= nearestSite.radiusMeters * 2) {
      status = 'near_company'; // Within 2x radius = "nearby"
    } else {
      status = 'remote';
    }

    return {
      status,
      distanceMeters: Math.round(minDistance),
      nearestSite,
      coords: { latitude, longitude },
    };
  } catch (err) {
    console.warn('[Geofence] Error checking position:', err);
    return nullResult;
  }
};

/**
 * Get human-readable location label for UI display.
 */
export const getLocationLabel = (result: GeofenceResult): string => {
  if (result.status === 'at_company') {
    return `📍 Tại ${result.nearestSite?.name ?? 'Công ty'}`;
  }
  if (result.status === 'near_company') {
    return `📍 Gần công ty (~${result.distanceMeters}m)`;
  }
  return `📍 Ngoài công ty`;
};

/**
 * Get attendance_type string for DB based on geofence status.
 */
export const getAttendanceType = (status: GeofenceStatus): 'office' | 'remote' => {
  return status === 'at_company' ? 'office' : 'remote';
};
