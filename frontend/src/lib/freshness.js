// Turns the days left before the use-by date into a label and an urgency level.
export function freshness(daysLeft) {
  if (daysLeft < 0) return { label: 'Past its date', level: 'expired' };
  if (daysLeft === 0) return { label: 'Use today', level: 'today' };
  if (daysLeft === 1) return { label: 'Tomorrow', level: 'soon' };
  if (daysLeft < 7) return { label: `${daysLeft} days`, level: 'fine' };
  if (daysLeft < 14) return { label: '1 week', level: 'fine' };
  if (daysLeft < 60) return { label: `${Math.floor(daysLeft / 7)} weeks`, level: 'fine' };
  return { label: 'Months', level: 'fine' };
}

export const isExpired = (daysLeft) => daysLeft < 0;

// Urgent food must be eaten today or tomorrow.
export const isUrgent = (daysLeft) => daysLeft === 0 || daysLeft === 1;
