// Sample appointment inventory for the visit-planning experience.
// Production availability must come from the clinic's scheduling system.
export const appointmentTimes = ["09:00", "10:30", "11:30", "13:00", "14:30", "16:00", "17:00", "17:30"] as const;

/** Stable, clinic-, specialty- and date-specific inventory for the prototype. */
export function availableTimes(location: string, practice: string, date: string): string[] {
  if (!location || !practice || !date) return [];
  const key = [location, practice, date].join(":");
  let seed = 0;
  for (const char of key) seed = (Math.imul(seed, 31) + char.charCodeAt(0)) >>> 0;
  const day = new Date(date + "T12:00:00Z").getUTCDay();
  const slots = day === 0 || day === 6 ? appointmentTimes.slice(0, 6) : appointmentTimes;
  // Occupied/unavailable times vary between appointments, with some choices remaining.
  const unavailable = new Set([seed % slots.length, (seed + 2 + seed % 3) % slots.length, (seed + 5) % slots.length]);
  return slots.filter((_, index) => !unavailable.has(index));
}
