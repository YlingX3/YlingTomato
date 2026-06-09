import { Coffee, MoonStar, Target } from "lucide-react";
import { cn } from "@/lib/utils";
import { type Translation } from "@/lib/i18n";
import { type TimerDurations, type TimerMode } from "@/lib/pomodoro-timer";

const modes = [
  {
    mode: "pomodoro",
    icon: Target,
    activeClassName: "bg-primary text-primary-foreground shadow-sm",
    inactiveClassName:
      "text-muted-foreground hover:bg-primary/10 hover:text-foreground",
  },
  {
    mode: "shortBreak",
    icon: Coffee,
    activeClassName: "bg-secondary text-secondary-foreground shadow-sm",
    inactiveClassName:
      "text-muted-foreground hover:bg-secondary/50 hover:text-foreground",
  },
  {
    mode: "longBreak",
    icon: MoonStar,
    activeClassName: "bg-accent text-accent-foreground shadow-sm",
    inactiveClassName:
      "text-muted-foreground hover:bg-accent/60 hover:text-foreground",
  },
] satisfies Array<{
  mode: TimerMode;
  icon: typeof Target;
  activeClassName: string;
  inactiveClassName: string;
}>;

type ModeTabsProps = {
  activeMode: TimerMode;
  copy: Translation;
  durations: TimerDurations;
  onSwitchMode: (mode: TimerMode) => void;
};

export function ModeTabs({
  activeMode,
  copy,
  durations,
  onSwitchMode,
}: ModeTabsProps) {
  return (
    <div
      aria-label="Timer modes"
      className="grid gap-2 rounded-lg border bg-card/50 p-1 sm:grid-cols-3"
      role="tablist"
    >
      {modes.map((mode) => {
        const Icon = mode.icon;
        const isActive = mode.mode === activeMode;

        return (
          <button
            aria-selected={isActive}
            className={cn(
              "flex h-12 items-center justify-center gap-2 rounded-md px-3 text-sm font-medium transition-colors",
              isActive ? mode.activeClassName : mode.inactiveClassName,
            )}
            key={mode.mode}
            onClick={() => onSwitchMode(mode.mode)}
            role="tab"
            type="button"
          >
            <Icon aria-hidden="true" className="h-4 w-4" />
            <span>{copy.timerModes[mode.mode]}</span>
            <span className="text-xs opacity-72">
              {Math.round(durations[mode.mode] / 60)}
              {copy.minuteShort}
            </span>
          </button>
        );
      })}
    </div>
  );
}
