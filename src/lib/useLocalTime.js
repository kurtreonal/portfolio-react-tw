import { useEffect, useState } from "react";

const format = (timeZone) =>
  new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date());

/** Ticking clock string (HH:MM:SS) for a time zone. */
export function useLocalTime(timeZone = "Asia/Manila") {
  const [time, setTime] = useState(() => format(timeZone));
  useEffect(() => {
    const id = setInterval(() => setTime(format(timeZone)), 1000);
    return () => clearInterval(id);
  }, [timeZone]);
  return time;
}
