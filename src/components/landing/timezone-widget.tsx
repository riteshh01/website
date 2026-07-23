"use client";

import { useEffect, useState } from "react";
import { heroConfig } from "@/config/hero";
import { cn } from "@/lib/utils";

function formatTime(timeZone: string) {
  return new Intl.DateTimeFormat("en", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit", // Seconds yahan add kiye gaye hain
    hour12: true,
    timeZone,
  }).format(new Date());
}

// Sirf Date nikalne ke liye (e.g., July 23, 2026)
function formatJustDate(timeZone: string) {
  return new Intl.DateTimeFormat("en", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone,
  }).format(new Date());
}

// Sirf Day nikalne ke liye (e.g., Thursday)
function formatDay(timeZone: string) {
  return new Intl.DateTimeFormat("en", {
    weekday: "long",
    timeZone,
  }).format(new Date());
}

function getOffsetMinutes(timeZone: string, date = new Date()) {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone,
    timeZoneName: "shortOffset",
  }).formatToParts(date);

  const offset = parts.find((p) => p.type === "timeZoneName")?.value ?? "GMT";
  const match = offset.match(/GMT([+-])(\d+)(?::(\d+))?/);
  if (!match) return 0;

  const sign = match[1] === "-" ? -1 : 1;
  const hours = Number(match[2]);
  const minutes = Number(match[3] ?? 0);
  return sign * (hours * 60 + minutes);
}

export function TimezoneWidget({ className }: { className?: string }) {
  const [visitorTz, setVisitorTz] = useState<string | null>(null);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    setVisitorTz(Intl.DateTimeFormat().resolvedOptions().timeZone);

    // Interval ko 1000ms kar diya taaki seconds har second update ho
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  if (!visitorTz) return null;

  const myTz = heroConfig.timezone;
  const sameTime =
    visitorTz === myTz ||
    getOffsetMinutes(visitorTz, now) === getOffsetMinutes(myTz, now);

  const myTime = formatTime(myTz);
  const yourTime = formatTime(visitorTz);

  return (
    <div
      className={cn(
        "flex shrink-0 flex-col justify-center rounded-xl border border-border bg-card/80 px-4 py-3 shadow-sm backdrop-blur-sm transition-all",
        className,
      )}
    >
      {sameTime ? (
        <div className="flex flex-col items-center">
          <p className="mb-1 text-[10px] uppercase tracking-widest text-secondary">
            Local Time
          </p>
          {/* Time */}
          <p className="text-sm font-mono tabular-nums font-bold text-foreground">
            {myTime}
          </p>
          {/* Date */}
          <p className="text-sm font-mono tabular-nums font-bold text-foreground">
            {formatJustDate(myTz)}
          </p>
          {/* Day */}
          <p className="text-sm font-mono tabular-nums font-bold text-foreground">
            {formatDay(myTz)}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-6">
            <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-widest text-secondary">
              Your
            </span>
            <div className="flex flex-col items-end text-right">
              {/* Time */}
              <span className="text-sm font-mono tabular-nums font-medium text-foreground">
                {yourTime}
              </span>
              {/* Date */}
              <span className="mt-0.5 text-[10px] text-secondary">
                {formatJustDate(visitorTz)}
              </span>
              {/* Day */}
              <span className="text-[10px] text-secondary/70">
                {formatDay(visitorTz)}
              </span>
            </div>
          </div>
          
          {/* Ek subtle divider dono times ke beech */}
          <div className="h-[1px] w-full bg-border/50" />
          
          <div className="flex items-start justify-between gap-6">
            <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-widest text-secondary">
              My
            </span>
            <div className="flex flex-col items-end text-right">
              {/* Time */}
              <span className="text-sm font-mono tabular-nums font-medium text-foreground">
                {myTime}
              </span>
              {/* Date */}
              <span className="mt-0.5 text-[10px] text-secondary">
                {formatJustDate(myTz)}
              </span>
              {/* Day */}
              <span className="text-[10px] text-secondary/70">
                {formatDay(myTz)}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}