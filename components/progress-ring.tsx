"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { type TimerMode } from "@/lib/pomodoro-timer";

type ProgressRingProps = {
  progress: number;
  formattedTime: string;
  mode: TimerMode;
  modeLabel: string;
};

const modeStrokeClassNames: Record<TimerMode, string> = {
  pomodoro: "stroke-primary",
  shortBreak: "stroke-leaf",
  longBreak: "stroke-indigo",
};

export function ProgressRing({
  progress,
  formattedTime,
  mode,
  modeLabel,
}: ProgressRingProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const timeRef = useRef<HTMLSpanElement>(null);
  const [timeScale, setTimeScale] = useState(1);
  const radius = 128;
  const stroke = 9;
  const normalizedRadius = radius - stroke / 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const clampedProgress = Math.min(Math.max(progress, 0), 1);
  const strokeDashoffset = circumference - clampedProgress * circumference;

  useEffect(() => {
    const frame = frameRef.current;
    const time = timeRef.current;

    if (!frame || !time) {
      return;
    }

    const resizeObserver = new ResizeObserver(() => {
      const availableWidth = frame.clientWidth * 0.72;
      const naturalWidth = time.scrollWidth;

      setTimeScale(Math.min(1, availableWidth / naturalWidth));
    });

    resizeObserver.observe(frame);
    resizeObserver.observe(time);

    return () => resizeObserver.disconnect();
  }, [formattedTime]);

  return (
    <div
      className="relative mx-auto flex aspect-square w-full max-w-[340px] items-center justify-center sm:max-w-[420px]"
      ref={frameRef}
    >
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full -rotate-90"
        viewBox={`0 0 ${radius * 2} ${radius * 2}`}
      >
        <circle
          cx={radius}
          cy={radius}
          fill="transparent"
          r={normalizedRadius}
          stroke="hsl(var(--border))"
          strokeWidth={stroke}
        />
        <circle
          className={cn(
            "transition-all duration-500 ease-out",
            modeStrokeClassNames[mode],
          )}
          cx={radius}
          cy={radius}
          fill="transparent"
          r={normalizedRadius}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          strokeWidth={stroke}
        />
      </svg>
      <div className="flex w-[82%] flex-col items-center text-center">
        <span className="block h-[5.75rem] w-full text-center font-semibold leading-none text-foreground">
          <span
            className="inline-block origin-center text-[5.75rem] tabular-nums"
            ref={timeRef}
            style={{ transform: `scale(${timeScale})` }}
          >
            {formattedTime}
          </span>
        </span>
        <span className="mt-3 text-xs font-medium uppercase text-muted-foreground sm:text-sm">
          {modeLabel}
        </span>
      </div>
    </div>
  );
}
