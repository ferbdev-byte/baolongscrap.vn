/**
 * __tests__/geofence.test.ts
 * Unit tests for pure geofence logic.
 * 
 * NOTE: We test the pure calculation logic directly by extracting
 * the distance/status logic from geofence.ts.
 * The expo-location calls are mocked.
 */

import * as Location from 'expo-location';
import { checkGeofence, getLocationLabel, getAttendanceType, COMPANY_LOCATIONS } from '../src/lib/geofence';

const mockLocation = Location as jest.Mocked<typeof Location>;

// ─── Constants ───────────────────────────────────────────────────────
const KHO_BAO_LONG = COMPANY_LOCATIONS[0]; // lat: 9.9787181, lon: 105.1032723, radius: 300m

// Helper: positions relative to Kho Bảo Long
const COORDS = {
  inside: { latitude: 9.9789, longitude: 105.1033 },       // ~30m → at_company
  near: { latitude: 9.9810, longitude: 105.1053 },          // ~350m → near_company (within 600m = 2x radius)
  remote: { latitude: 10.7769, longitude: 106.7009 },       // TPHCM → remote
};

// ─── Setup ───────────────────────────────────────────────────────────
beforeEach(() => {
  jest.clearAllMocks();
  mockLocation.requestForegroundPermissionsAsync.mockResolvedValue({
    status: 'granted' as any,
    granted: true,
    canAskAgain: true,
    expires: 'never',
  });
});

// ─── checkGeofence() ────────────────────────────────────────────────
describe('checkGeofence()', () => {
  it('returns at_company when user is inside radius (≤300m)', async () => {
    mockLocation.getCurrentPositionAsync.mockResolvedValue({
      coords: { ...COORDS.inside, altitude: null, accuracy: 5, altitudeAccuracy: null, heading: null, speed: null },
      timestamp: Date.now(),
    } as any);

    const result = await checkGeofence();

    expect(result.status).toBe('at_company');
    expect(result.distanceMeters).toBeLessThanOrEqual(KHO_BAO_LONG.radiusMeters);
    expect(result.nearestSite?.name).toBe('Kho Bảo Long');
    expect(result.coords).toBeTruthy();
  });

  it('returns near_company when user is between 300m-600m', async () => {
    mockLocation.getCurrentPositionAsync.mockResolvedValue({
      coords: { ...COORDS.near, altitude: null, accuracy: 5, altitudeAccuracy: null, heading: null, speed: null },
      timestamp: Date.now(),
    } as any);

    const result = await checkGeofence();

    expect(result.status).toBe('near_company');
    expect(result.distanceMeters).toBeGreaterThan(KHO_BAO_LONG.radiusMeters);
    expect(result.distanceMeters).toBeLessThanOrEqual(KHO_BAO_LONG.radiusMeters * 2);
  });

  it('returns remote when user is far away (TPHCM)', async () => {
    mockLocation.getCurrentPositionAsync.mockResolvedValue({
      coords: { ...COORDS.remote, altitude: null, accuracy: 10, altitudeAccuracy: null, heading: null, speed: null },
      timestamp: Date.now(),
    } as any);

    const result = await checkGeofence();

    expect(result.status).toBe('remote');
    expect(result.distanceMeters).toBeGreaterThan(100000); // >100km away
  });

  it('returns nullResult when location permission is DENIED', async () => {
    mockLocation.requestForegroundPermissionsAsync.mockResolvedValue({
      status: 'denied' as any,
      granted: false,
      canAskAgain: false,
      expires: 'never',
    });

    const result = await checkGeofence();

    expect(result.status).toBe('remote');
    expect(result.distanceMeters).toBe(Infinity);
    expect(result.nearestSite).toBeNull();
    expect(result.coords).toBeNull();
    // Should not call GPS if permission denied
    expect(mockLocation.getCurrentPositionAsync).not.toHaveBeenCalled();
  });

  it('returns nullResult when GPS throws an error', async () => {
    mockLocation.getCurrentPositionAsync.mockRejectedValue(new Error('GPS unavailable'));

    const result = await checkGeofence();

    expect(result.status).toBe('remote');
    expect(result.distanceMeters).toBe(Infinity);
  });
});

// ─── getLocationLabel() ──────────────────────────────────────────────
describe('getLocationLabel()', () => {
  it('shows "Tại {site name}" for at_company', () => {
    const label = getLocationLabel({
      status: 'at_company',
      distanceMeters: 50,
      nearestSite: KHO_BAO_LONG,
      coords: COORDS.inside,
    });
    expect(label).toContain('Kho Bảo Long');
    expect(label).toContain('Tại');
  });

  it('shows distance for near_company', () => {
    const label = getLocationLabel({
      status: 'near_company',
      distanceMeters: 420,
      nearestSite: KHO_BAO_LONG,
      coords: COORDS.near,
    });
    expect(label).toContain('420');
    expect(label).toContain('Gần công ty');
  });

  it('shows "Ngoài công ty" for remote', () => {
    const label = getLocationLabel({
      status: 'remote',
      distanceMeters: 200000,
      nearestSite: null,
      coords: COORDS.remote,
    });
    expect(label).toContain('Ngoài công ty');
  });

  it('uses "Công ty" as fallback name when nearestSite is null for at_company', () => {
    // Edge case: covers the ?? 'Công ty' nullish coalescing branch (line 95)
    const label = getLocationLabel({
      status: 'at_company',
      distanceMeters: 10,
      nearestSite: null, // null → triggers ?? fallback
      coords: COORDS.inside,
    });
    expect(label).toContain('Tại');
    expect(label).toContain('Công ty');
  });
});

// ─── getAttendanceType() ─────────────────────────────────────────────
describe('getAttendanceType()', () => {
  it('returns "office" for at_company', () => {
    expect(getAttendanceType('at_company')).toBe('office');
  });

  it('returns "remote" for near_company', () => {
    expect(getAttendanceType('near_company')).toBe('remote');
  });

  it('returns "remote" for remote', () => {
    expect(getAttendanceType('remote')).toBe('remote');
  });
});
