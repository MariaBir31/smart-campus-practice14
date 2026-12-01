// Regression tests for Issue #2: duration boundaries and the 121-minute feedback (Issue #1).
// Uses only the fictional fixtures from src/data.ts. Current time 08:00 (480).
import { describe, it, expect } from 'vitest';
import { checkAvailability } from '@/lib/availability';
import { sampleRooms, sampleBookings } from '@/data';

const NOW = 480; // 08:00
const lincoln = sampleRooms.find((r) => r.id === 'r1')!; // bookings 09-10, 13-14, 17-18
const curie = sampleRooms.find((r) => r.id === 'r3')!; // blocked
const at = (h: number, m = 0) => h * 60 + m;

describe('Issue #2: duration boundaries', () => {
  it('duration 0 (11:00-11:00) is rejected with understandable feedback', () => {
    const r = checkAvailability(at(11), at(11), NOW, lincoln, sampleBookings);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.reason).toBe('Invalid time interval');
  });

  it('duration 120 (10:00-12:00) is accepted', () => {
    expect(checkAvailability(at(10), at(12), NOW, lincoln, sampleBookings).ok).toBe(true);
  });

  it('duration 121 (11:00-13:01) is rejected as too long', () => {
    const r = checkAvailability(at(11), at(13, 1), NOW, lincoln, sampleBookings);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.reason).toBe('Booking too long');
  });
});

describe('Issue #1: feedback for durations over 120 minutes', () => {
  it('states the requested length, the limit and the latest allowed end time', () => {
    const r = checkAvailability(at(11), at(13, 1), NOW, lincoln, sampleBookings);
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.detail).toBe(
        'This booking is 121 minutes (2 h 1 min); the maximum is 120 minutes (2 h). ' +
          'Choose an end time no later than 13:00.'
      );
    }
  });

  it('works for whole hours too (11:00-14:00 = 3 h)', () => {
    const r = checkAvailability(at(11), at(14), NOW, lincoln, sampleBookings);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.detail).toContain('180 minutes (3 h)');
  });
});

describe('Booking decisions are unchanged (regression)', () => {
  it('overlap is still unavailable (09:30-10:30 vs 09:00-10:00)', () => {
    const r = checkAvailability(at(9, 30), at(10, 30), NOW, lincoln, sampleBookings);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.reason).toBe('Time slot already booked');
  });

  it('blocked room is still unavailable', () => {
    const r = checkAvailability(at(11), at(12), NOW, curie, sampleBookings);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.reason).toBe('Room is blocked');
  });

  it('adjacent interval is still available (10:00-11:00 touches 09:00-10:00)', () => {
    expect(checkAvailability(at(10), at(11), NOW, lincoln, sampleBookings).ok).toBe(true);
  });

  it('existing bookings stay unchanged after all checks', () => {
    const before = structuredClone(sampleBookings);
    checkAvailability(at(11), at(13, 1), NOW, lincoln, sampleBookings);
    checkAvailability(at(9, 30), at(10, 30), NOW, lincoln, sampleBookings);
    expect(sampleBookings).toEqual(before);
    expect(sampleBookings).toHaveLength(8);
  });
});
