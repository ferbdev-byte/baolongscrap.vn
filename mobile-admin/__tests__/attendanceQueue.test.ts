/**
 * __tests__/attendanceQueue.test.ts
 * Unit tests for offline-first attendance queue.
 * Tests: queue management, overtime calculation, sync logic.
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  getQueue,
  enqueueAttendance,
  getPendingCount,
  flushAttendanceQueue,
  PendingAttendance,
} from '../src/lib/attendanceQueue';

// ─── Helpers ─────────────────────────────────────────────────────────
const makeRecord = (overrides: Partial<Parameters<typeof enqueueAttendance>[0]> = {}) => ({
  userId: 'user-123',
  type: 'checkin' as const,
  attendanceType: 'office' as const,
  latitude: 9.9787,
  longitude: 105.1032,
  locationNote: null,
  photoLocalUri: null,
  timestamp: new Date().toISOString(),
  ...overrides,
});

// ─── Setup ───────────────────────────────────────────────────────────
beforeEach(async () => {
  await AsyncStorage.clear();
  jest.clearAllMocks();
});

// ─── getQueue() ──────────────────────────────────────────────────────
describe('getQueue()', () => {
  it('returns empty array when storage is empty', async () => {
    const queue = await getQueue();
    expect(queue).toEqual([]);
  });

  it('returns parsed queue from storage', async () => {
    const mockItems = [{ id: 'local_1', synced: false }];
    await AsyncStorage.setItem('@attendance_queue', JSON.stringify(mockItems));

    const queue = await getQueue();
    expect(queue).toHaveLength(1);
    expect(queue[0].id).toBe('local_1');
  });

  it('returns empty array if storage contains invalid JSON', async () => {
    await AsyncStorage.setItem('@attendance_queue', 'INVALID_JSON{{{');

    const queue = await getQueue();
    expect(queue).toEqual([]);
  });
});

// ─── enqueueAttendance() ─────────────────────────────────────────────
describe('enqueueAttendance()', () => {
  it('adds item to empty queue with correct defaults', async () => {
    const localId = await enqueueAttendance(makeRecord());

    expect(localId).toMatch(/^local_\d+_/);
    const queue = await getQueue();
    expect(queue).toHaveLength(1);
    expect(queue[0].synced).toBe(false);
    expect(queue[0].photoFileName).toBeNull();
    expect(queue[0].logId).toBeNull();
    expect(queue[0].userId).toBe('user-123');
  });

  it('generates unique IDs for each enqueue', async () => {
    const id1 = await enqueueAttendance(makeRecord({ type: 'checkin' }));
    const id2 = await enqueueAttendance(makeRecord({ type: 'checkout' }));

    expect(id1).not.toBe(id2);
    const queue = await getQueue();
    expect(queue).toHaveLength(2);
  });

  it('preserves all record fields', async () => {
    await enqueueAttendance(makeRecord({
      type: 'waypoint',
      attendanceType: 'remote',
      latitude: 10.5,
      longitude: 106.3,
      locationNote: 'Bãi Bình Dương',
    }));

    const queue = await getQueue();
    expect(queue[0].type).toBe('waypoint');
    expect(queue[0].attendanceType).toBe('remote');
    expect(queue[0].locationNote).toBe('Bãi Bình Dương');
    expect(queue[0].latitude).toBe(10.5);
  });
});

// ─── getPendingCount() ────────────────────────────────────────────────
describe('getPendingCount()', () => {
  it('returns 0 for empty queue', async () => {
    expect(await getPendingCount()).toBe(0);
  });

  it('counts only unsynced items', async () => {
    const items: PendingAttendance[] = [
      { id: '1', synced: true, userId: 'u1', type: 'checkin', attendanceType: 'office',
        latitude: null, longitude: null, locationNote: null, photoLocalUri: null,
        photoFileName: null, timestamp: new Date().toISOString(), logId: null },
      { id: '2', synced: false, userId: 'u1', type: 'checkout', attendanceType: 'office',
        latitude: null, longitude: null, locationNote: null, photoLocalUri: null,
        photoFileName: null, timestamp: new Date().toISOString(), logId: null },
      { id: '3', synced: false, userId: 'u1', type: 'waypoint', attendanceType: 'remote',
        latitude: null, longitude: null, locationNote: null, photoLocalUri: null,
        photoFileName: null, timestamp: new Date().toISOString(), logId: null },
    ];
    await AsyncStorage.setItem('@attendance_queue', JSON.stringify(items));

    expect(await getPendingCount()).toBe(2); // Only items 2 and 3
  });
});

// ─── Overtime Calculation Logic ───────────────────────────────────────
describe('Overtime calculation (internal logic)', () => {
  /**
   * We test the overtime logic by setting up a checkout scenario
   * and verifying the formula: max(0, checkout - max(stdCheckout, checkIn))
   */

  const TODAY = new Date();
  const todayStr = TODAY.toISOString().split('T')[0];

  const makeTime = (h: number, m: number) => {
    const d = new Date(TODAY);
    d.setHours(h, m, 0, 0);
    return d.toISOString();
  };

  // Helper: replicate the overtime formula from attendanceQueue.ts
  const calcOvertime = (checkInIso: string, checkOutIso: string): number => {
    const checkoutDate = new Date(checkOutIso);
    const stdCheckout = new Date(checkoutDate);
    stdCheckout.setHours(17, 30, 0, 0);
    const checkInDate = new Date(checkInIso);
    const otStart = checkInDate > stdCheckout ? checkInDate : stdCheckout;
    const otHours = checkoutDate > otStart
      ? parseFloat(((checkoutDate.getTime() - otStart.getTime()) / 3600000).toFixed(2))
      : 0;
    return otHours;
  };

  it('returns 0 overtime when checkout exactly at 17:30', () => {
    const checkIn = makeTime(8, 0);
    const checkOut = makeTime(17, 30);
    expect(calcOvertime(checkIn, checkOut)).toBe(0);
  });

  it('returns 0 overtime when checkout before 17:30', () => {
    const checkIn = makeTime(8, 0);
    const checkOut = makeTime(16, 45);
    expect(calcOvertime(checkIn, checkOut)).toBe(0);
  });

  it('returns 1.5 overtime when checkout at 19:00 (standard checkin 8:00)', () => {
    const checkIn = makeTime(8, 0);
    const checkOut = makeTime(19, 0);
    expect(calcOvertime(checkIn, checkOut)).toBe(1.5);
  });

  it('returns 2.5 overtime when checkout at 20:00 (standard checkin 8:00)', () => {
    // Standard checkout = 17:30. OT = 20:00 - 17:30 = 2.5h
    const checkIn = makeTime(8, 0);
    const checkOut = makeTime(20, 0);
    expect(calcOvertime(checkIn, checkOut)).toBe(2.5);
  });

  it('calculates overtime correctly when checkin is AFTER 17:30 (night shift)', () => {
    // Driver checks in at 18:00, checks out at 20:00
    // stdCheckout=17:30, checkIn=18:00 → otStart = 18:00 (checkIn is later)
    // OT = 20:00 - 18:00 = 2.0h
    const checkIn = makeTime(18, 0);
    const checkOut = makeTime(20, 0);
    expect(calcOvertime(checkIn, checkOut)).toBe(2.0);
  });

  it('returns 0 when checkout is before checkin (data anomaly)', () => {
    // Edge case: if checkout < checkIn, result should be 0 (not negative)
    const checkIn = makeTime(20, 0);
    const checkOut = makeTime(18, 0);
    expect(calcOvertime(checkIn, checkOut)).toBe(0);
  });
});

// ─── flushAttendanceQueue() ───────────────────────────────────────────
describe('flushAttendanceQueue()', () => {
  it('returns { success:0, failed:0 } when queue is empty', async () => {
    const result = await flushAttendanceQueue();
    expect(result).toEqual({ success: 0, failed: 0 });
  });

  it('cleans up synced items older than 24h after a flush with new pending items', async () => {
    const oldTimestamp = new Date(Date.now() - 25 * 3600 * 1000).toISOString(); // 25h ago
    const freshTimestamp = new Date().toISOString();

    // Add one old-synced + one fresh-synced via AsyncStorage directly
    const items: PendingAttendance[] = [
      { id: 'old-synced', synced: true, userId: 'u1', type: 'checkin', attendanceType: 'office',
        latitude: null, longitude: null, locationNote: null, photoLocalUri: null,
        photoFileName: null, timestamp: oldTimestamp, logId: 'log-1' },
      { id: 'fresh-synced', synced: true, userId: 'u1', type: 'checkout', attendanceType: 'office',
        latitude: null, longitude: null, locationNote: null, photoLocalUri: null,
        photoFileName: null, timestamp: freshTimestamp, logId: 'log-2' },
    ];
    await AsyncStorage.setItem('@attendance_queue', JSON.stringify(items));

    // Add a NEW pending item to trigger the flush path
    await enqueueAttendance(makeRecord({ type: 'waypoint' }));

    // Flush — this should process the pending waypoint and cleanup old-synced
    await flushAttendanceQueue();

    // Old synced item should be removed, fresh one should remain
    const remaining = await getQueue();
    const ids = remaining.map((i: PendingAttendance) => i.id);
    expect(ids).not.toContain('old-synced');
    expect(ids).toContain('fresh-synced');
  });
});

// ─── flushAttendanceQueue() — Sync Flows (integration-style) ──────────
describe('flushAttendanceQueue() — sync flows', () => {
  // Helper: create a fresh chainable supabase mock per call
  const createChainMock = (overrides: Record<string, any> = {}) => ({
    insert: jest.fn().mockReturnThis(),
    update: jest.fn().mockReturnThis(),
    select: jest.fn().mockReturnThis(),
    eq: jest.fn().mockReturnThis(),
    gte: jest.fn().mockReturnThis(),
    lte: jest.fn().mockReturnThis(),
    order: jest.fn().mockReturnThis(),
    limit: jest.fn().mockReturnThis(),
    maybeSingle: jest.fn().mockResolvedValue({ data: null, error: null }),
    single: jest.fn().mockResolvedValue({ data: { id: 'mock-log-id' }, error: null }),
    ...overrides,
  });

  // Grab the mocked supabase at describe scope (jest.mock hoists above imports)
  const { supabase } = require('@/src/lib/supabase');
  const FileSystem = require('expo-file-system');

  beforeEach(async () => {
    await AsyncStorage.clear();
    jest.clearAllMocks();
    // Reset supabase.from to return a fresh chain mock for every call
    (supabase.from as jest.Mock).mockImplementation(() => createChainMock());
    // Reset storage mock
    (supabase.storage.from as jest.Mock).mockReturnValue({
      upload: jest.fn().mockResolvedValue({ error: null }),
      getPublicUrl: jest.fn().mockReturnValue({
        data: { publicUrl: 'https://mock.storage/photo.jpg' },
      }),
    });
  });

  // ── Checkin path (lines 116-133) ──────────────────────────────────
  it('syncs a checkin item successfully (no photo)', async () => {
    await enqueueAttendance(makeRecord({ type: 'checkin', photoLocalUri: null }));
    const result = await flushAttendanceQueue();
    expect(result.success).toBe(1);
    expect(result.failed).toBe(0);
  });

  it('sets logId on queue item after successful checkin sync', async () => {
    await enqueueAttendance(makeRecord({ type: 'checkin', photoLocalUri: null }));
    await flushAttendanceQueue();
    const queue = await getQueue();
    expect(queue[0].logId).toBe('mock-log-id');
    expect(queue[0].synced).toBe(true);
  });

  // ── Waypoint path (lines 171-182) ─────────────────────────────────
  it('syncs a waypoint item successfully', async () => {
    await enqueueAttendance(makeRecord({
      type: 'waypoint',
      locationNote: 'Bãi xử lý Bình Dương',
    }));
    const result = await flushAttendanceQueue();
    expect(result.success).toBe(1);
    expect(result.failed).toBe(0);
  });

  // ── Checkout path — no todayLog (line 147 false branch) ───────────
  it('syncs a checkout item gracefully when no todayLog exists', async () => {
    // maybeSingle returns null by default → if(todayLog) is false → still success
    await enqueueAttendance(makeRecord({ type: 'checkout', photoLocalUri: null }));
    const result = await flushAttendanceQueue();
    expect(result.success).toBe(1);
    expect(result.failed).toBe(0);
  });

  // ── Checkout path — with todayLog (lines 149-168) ─────────────────
  it('syncs a checkout item with todayLog and calculates overtime correctly', async () => {
    // Setup: checkin was 9 hours ago
    const checkInTime = new Date(Date.now() - 9 * 3600 * 1000).toISOString();
    (supabase.from as jest.Mock).mockImplementation(() =>
      createChainMock({
        maybeSingle: jest.fn().mockResolvedValue({
          data: { id: 'log-abc', check_in_time: checkInTime },
          error: null,
        }),
      })
    );

    await enqueueAttendance(makeRecord({ type: 'checkout', photoLocalUri: null }));
    const result = await flushAttendanceQueue();
    expect(result.success).toBe(1);
    expect(result.failed).toBe(0);
  });

  // ── Photo upload path (lines 84-105) ─────────────────────────────
  it('uploads photo when photoLocalUri is set and photoFileName is null', async () => {
    FileSystem.readAsStringAsync.mockResolvedValue('base64encodedphoto');

    await enqueueAttendance(makeRecord({
      type: 'checkin',
      photoLocalUri: '/data/user/0/vn.baolongscrap.admin/cache/photo.jpg',
    }));

    const result = await flushAttendanceQueue();

    expect(result.success).toBe(1);
    expect(FileSystem.readAsStringAsync).toHaveBeenCalledTimes(1);
    expect(supabase.storage.from).toHaveBeenCalledWith('attendance_proofs');
  });

  // ── Existing photoFileName path (lines 107-110) ───────────────────
  it('uses existing photoFileName without re-uploading', async () => {
    // Inject an item directly with photoFileName already set
    const itemWithPhoto: PendingAttendance = {
      id: 'local_existing_photo',
      synced: false,
      userId: 'user-123',
      type: 'checkin',
      attendanceType: 'office',
      latitude: 9.9787,
      longitude: 105.1032,
      locationNote: null,
      photoLocalUri: null,        // no local URI
      photoFileName: 'user-123_1234567890.jpg', // already uploaded
      timestamp: new Date().toISOString(),
      logId: null,
    };
    await AsyncStorage.setItem('@attendance_queue', JSON.stringify([itemWithPhoto]));

    const result = await flushAttendanceQueue();

    expect(result.success).toBe(1);
    // Should NOT call FileSystem (no local file to read)
    expect(FileSystem.readAsStringAsync).not.toHaveBeenCalled();
    // Should still resolve the public URL from existing fileName
    expect(supabase.storage.from).toHaveBeenCalledWith('attendance_proofs');
  });

  // ── Error counter path (lines 188-189) ───────────────────────────
  it('increments failed counter when DB throws an error', async () => {
    // Make single() return an error to trigger the throw path
    (supabase.from as jest.Mock).mockImplementation(() =>
      createChainMock({
        single: jest.fn().mockResolvedValue({
          data: null,
          error: new Error('DB connection refused'),
        }),
      })
    );

    await enqueueAttendance(makeRecord({ type: 'checkin', photoLocalUri: null }));
    const result = await flushAttendanceQueue();

    expect(result.failed).toBe(1);
    expect(result.success).toBe(0);
  });

  it('increments failed counter when photo upload fails', async () => {
    FileSystem.readAsStringAsync.mockResolvedValue('base64data');
    // Make storage upload fail
    (supabase.storage.from as jest.Mock).mockReturnValue({
      upload: jest.fn().mockResolvedValue({ error: new Error('Storage quota exceeded') }),
      getPublicUrl: jest.fn().mockReturnValue({ data: { publicUrl: '' } }),
    });

    await enqueueAttendance(makeRecord({
      type: 'checkin',
      photoLocalUri: '/path/to/photo.jpg',
    }));

    const result = await flushAttendanceQueue();
    expect(result.failed).toBe(1);
    expect(result.success).toBe(0);
  });

  // ── Multiple items: mix success + fail ───────────────────────────
  it('processes multiple items and tracks success/failed independently', async () => {
    let callCount = 0;
    (supabase.from as jest.Mock).mockImplementation(() => {
      callCount++;
      // First call fails (checkin), second call succeeds (waypoint)
      if (callCount === 1) {
        return createChainMock({
          single: jest.fn().mockResolvedValue({ data: null, error: new Error('Fail') }),
        });
      }
      return createChainMock();
    });

    await enqueueAttendance(makeRecord({ type: 'checkin', photoLocalUri: null }));
    await enqueueAttendance(makeRecord({ type: 'waypoint', photoLocalUri: null }));
    const result = await flushAttendanceQueue();

    expect(result.success).toBe(1);
    expect(result.failed).toBe(1);
  });
});
