import { History, Timer } from "lucide-react";
import { type Translation } from "@/lib/i18n";
import {
  formatSessionCompletedAt,
  formatSessionDuration,
  type Session,
} from "@/lib/sessions";

type SessionHistoryProps = {
  sessions: Session[];
  copy: Translation;
  hydrated: boolean;
};

export function SessionHistory({
  copy,
  hydrated,
  sessions,
}: SessionHistoryProps) {
  return (
    <section className="glass-panel p-5">
      <div>
        <h2 className="text-base font-semibold">{copy.recentSessions}</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {copy.recentSessionsDescription}
        </p>
      </div>

      {!hydrated ? (
        <div className="mt-5 rounded-lg border border-border/70 bg-card/40 px-4 py-6 text-sm text-muted-foreground">
          {copy.loadingSessions}
        </div>
      ) : sessions.length === 0 ? (
        <div className="mt-5 rounded-lg border border-dashed border-border/80 bg-card/30 px-4 py-8 text-center">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-muted-foreground">
            <History aria-hidden="true" className="h-5 w-5" />
          </div>
          <h3 className="mt-3 text-sm font-medium">{copy.noSessions}</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {copy.noSessionsDescription}
          </p>
        </div>
      ) : (
        <ul className="mt-5 grid gap-3">
          {sessions.map((session) => (
            <li
              className="flex items-center justify-between gap-4 rounded-lg border border-border/70 bg-card/40 px-3 py-3"
              key={session.id}
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                  <Timer aria-hidden="true" className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">
                    {session.taskTitleSnapshot}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {formatSessionCompletedAt(session.completedAt)}
                  </p>
                </div>
              </div>
              <p className="shrink-0 text-sm font-semibold tabular-nums">
                {formatSessionDuration(session.durationSeconds)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
