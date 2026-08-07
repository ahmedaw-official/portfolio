import { useEffect, useState } from 'react';

function formatAbuDhabi(): { full: string; short: string } {
  const now = new Date();
  // Format in Asia/Dubai timezone
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Dubai',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const hh = parts.find((p) => p.type === 'hour')?.value ?? '00';
  const mm = parts.find((p) => p.type === 'minute')?.value ?? '00';
  const ss = parts.find((p) => p.type === 'second')?.value ?? '00';

  return {
    full: `${hh}:${mm}:${ss} (GMT+4:00) Abu Dhabi, UAE`,
    short: `${hh}:${mm}:${ss} GMT+4`,
  };
}

export function useClock() {
  const [time, setTime] = useState(() => formatAbuDhabi());

  useEffect(() => {
    const id = setInterval(() => {
      setTime(formatAbuDhabi());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return time;
}
