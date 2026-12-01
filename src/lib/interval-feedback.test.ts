import { describe, it, expect } from 'vitest';
import { checkAvailability } from '@/lib/availability';
import { sampleRooms, sampleBookings } from '@/data';

const NOW = 480; // 08:00
const lincoln = sampleRooms.find((r) => r.id === 'r1')!;
const at = (h: number, m = 0) => h * 60 + m;

describe('Issue #4: invalid interval feedback', () => {
  it('end equal to start names the problem', () => {
    const r = checkAvailability(at(11), at(11), NOW, lincoln, sampleBookings);
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.reason).toBe('Invalid time interval');
      expect(r.detail).toContain('End time must be later than start time');
    }
  });

  it('end before start names the problem', () => {
    const r = checkAvailability(at(12), at(10), NOW, lincoln, sampleBookings);
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.reason).toBe('Invalid time interval');
      expect(r.detail).toContain('End time must be later than start time');
    }
  });

  it('end after 24:00 mentions the day bounds', () => {
    const r = checkAvailability(at(23), at(25), NOW, lincoln, sampleBookings);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.detail).toContain('00:00–24:00');
  });
});

  it('start before 00:00 mentions the day bounds', () => {
    const r = checkAvailability(-30, at(1), NOW, lincoln, sampleBookings);
    expect(r.ok).toBe(false);
    if (!r.ok) {
      expect(r.reason).toBe('Invalid time interval');
      expect(r.detail).toContain('00:00–24:00');
    }
  });

describe('Issue #5: adjacent intervals and unchanged data', () => {
  it('touching the end of a booking is allowed (10:00-11:00 after 09-10)', () => {
    expect(checkAvailability(at(10), at(11), NOW, lincoln, sampleBookings).ok).toBe(true);
  });

  it('touching the start of a booking is allowed (12:00-13:00 before 13-14)', () => {
    expect(checkAvailability(at(12), at(13), NOW, lincoln, sampleBookings).ok).toBe(true);
  });

  it('checks do not mutate bookings', () => {
    const before = structuredClone(sampleBookings);
    checkAvailability(at(11), at(11), NOW, lincoln, sampleBookings);
    checkAvailability(at(10), at(11), NOW, lincoln, sampleBookings);
    expect(sampleBookings).toEqual(before);
  });
});
