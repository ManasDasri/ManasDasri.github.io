const CODING_SINCE = '2025-07-01';

export const daysUp = () => Math.floor((Date.now() - Date.parse(`${CODING_SINCE}T00:00:00+05:30`)) / 864e5);
