"use client";

import { useEffect, useState } from "react";

const localTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Singapore",
  hourCycle: "h23",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

export function LocalTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => setTime(localTime.format(new Date()));
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <span className="font-mono tabular-nums">
      <span className="sr-only">Local time in Singapore </span>
      {time ? <time dateTime={time}>{time} SGT</time> : "UTC+08:00"}
    </span>
  );
}
