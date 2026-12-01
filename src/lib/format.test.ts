// Review comment #2 (evlit69): verify every documented example, including the "< 1 h" branch.
import { describe, it, expect } from 'vitest';
import { formatDuration } from '@/lib/format';

describe('formatDuration', () => {
  it.each([
    [45, '45 min'],
    [60, '1 h'],
    [120, '2 h'],
    [121, '2 h 1 min'],
    [180, '3 h'],
  ])('%i minutes -> %s', (min, expected) => {
    expect(formatDuration(min)).toBe(expected);
  });
});
