import { Pause, Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type Translation } from "@/lib/i18n";
import { type TimerStatus } from "@/lib/pomodoro-timer";

type TimerControlsProps = {
  status: TimerStatus;
  copy: Translation;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onReset: () => void;
};

export function TimerControls({
  status,
  copy,
  onStart,
  onPause,
  onResume,
  onReset,
}: TimerControlsProps) {
  const primaryAction =
    status === "running"
      ? {
          label: copy.pause,
          icon: Pause,
          onClick: onPause,
        }
      : status === "paused"
        ? {
            label: copy.resume,
            icon: Play,
            onClick: onResume,
          }
        : {
            label: copy.start,
            icon: Play,
            onClick: onStart,
          };
  const PrimaryIcon = primaryAction.icon;

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button
        className="min-w-32"
        onClick={primaryAction.onClick}
        size="lg"
        type="button"
      >
        <PrimaryIcon aria-hidden="true" className="h-5 w-5" />
        {primaryAction.label}
      </Button>
      <Button
        aria-label={copy.resetTimer}
        title={copy.resetTimer}
        onClick={onReset}
        size="icon"
        type="button"
        variant="ghost"
      >
        <RotateCcw aria-hidden="true" className="h-5 w-5" />
      </Button>
    </div>
  );
}
