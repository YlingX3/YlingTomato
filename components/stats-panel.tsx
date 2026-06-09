import { BarChart3, Clock3 } from "lucide-react";
import { type Translation } from "@/lib/i18n";
import { formatFocusDuration, type TodaySessionStats } from "@/lib/sessions";

type StatsPanelProps = {
  stats: TodaySessionStats;
  copy: Translation;
  hydrated: boolean;
};

export function StatsPanel({ copy, hydrated, stats }: StatsPanelProps) {
  const displayStats = [
    {
      label: copy.completedStat,
      value: hydrated ? `${stats.completedPomodoros}` : "0",
      detail: copy.pomodorosToday,
      icon: BarChart3,
    },
    {
      label: copy.focusTime,
      value: hydrated ? formatFocusDuration(stats.focusSeconds) : "0m",
      detail: copy.today,
      icon: Clock3,
    },
  ];

  return (
    <section className="glass-panel p-5">
      <div>
        <h2 className="text-base font-semibold">{copy.today}</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {copy.lightweightFocusStats}
        </p>
      </div>

      <div className="mt-5 grid gap-3">
        {displayStats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              className="flex items-center justify-between gap-4 rounded-lg border border-border/70 bg-card/40 px-3 py-3"
              key={stat.label}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                  <Icon aria-hidden="true" className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-medium">{stat.label}</p>
                  <p className="text-xs text-muted-foreground">{stat.detail}</p>
                </div>
              </div>
              <p className="text-lg font-semibold tabular-nums">{stat.value}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
