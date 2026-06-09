"use client";

import { Flame, Sparkles } from "lucide-react";
import { ModeTabs } from "@/components/mode-tabs";
import { ProgressRing } from "@/components/progress-ring";
import { TimerControls } from "@/components/timer-controls";
import {
  usePomodoroTimer,
  type CompletedSessionEvent,
} from "@/hooks/usePomodoroTimer";
import { type Translation } from "@/lib/i18n";
import { type AppSettings } from "@/lib/settings";
import { type Task } from "@/lib/tasks";

type TimerCardProps = {
  activeTask: Task | null;
  copy: Translation;
  settings: AppSettings;
  onPomodoroComplete: () => void;
  onSessionComplete: (event: CompletedSessionEvent) => void;
};

export function TimerCard({
  activeTask,
  copy,
  settings,
  onPomodoroComplete,
  onSessionComplete,
}: TimerCardProps) {
  const timer = usePomodoroTimer({
    durations: settings.durations,
    modeLabels: copy.timerModes,
    longBreakInterval: settings.longBreakInterval,
    autoStartBreaks: settings.autoStartBreaks,
    autoStartPomodoros: settings.autoStartPomodoros,
    onPomodoroComplete,
    onSessionComplete,
  });

  return (
    <section className="glass-panel overflow-hidden px-5 py-5 sm:px-8 sm:py-7 lg:min-h-[680px]">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <ModeTabs
          activeMode={timer.mode}
          copy={copy}
          durations={timer.durations}
          onSwitchMode={timer.switchMode}
        />
        <div className="flex items-center gap-2 rounded-lg border bg-card/60 px-3 py-2 text-sm text-muted-foreground">
          <Flame aria-hidden="true" className="h-4 w-4 text-primary" />
          <span>
            {timer.completedPomodoros} {copy.completed}
          </span>
        </div>
      </div>

      <div className="flex min-h-[460px] flex-col items-center justify-center gap-7 py-8 sm:py-10 lg:min-h-[520px]">
        <div className="w-full">
          <ProgressRing
            formattedTime={timer.formattedTime}
            mode={timer.mode}
            modeLabel={timer.modeLabel}
            progress={timer.progress}
          />
        </div>

        <div className="flex max-w-xl items-center gap-3 rounded-lg border bg-card/60 px-4 py-3 text-center shadow-sm">
          <Sparkles aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" />
          <p className="text-sm text-muted-foreground">
            {activeTask
              ? `${activeTask.title} · ${activeTask.completedPomodoros}/${activeTask.estimatedPomodoros} ${copy.pomodoros}`
              : copy.freeFocusPrompt}
          </p>
        </div>

        <TimerControls
          onPause={timer.pause}
          onReset={timer.reset}
          onResume={timer.resume}
          onStart={timer.start}
          copy={copy}
          status={timer.status}
        />
      </div>
    </section>
  );
}
