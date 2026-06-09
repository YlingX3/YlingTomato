"use client";

import { useCallback, useEffect, useState } from "react";
import { Header } from "@/components/header";
import { SessionHistory } from "@/components/session-history";
import { SettingsDialog } from "@/components/settings-dialog";
import { StatsPanel } from "@/components/stats-panel";
import { TaskList } from "@/components/task-list";
import { TimerCard } from "@/components/timer-card";
import { Toast, type ToastMessage } from "@/components/toast";
import { useSessions } from "@/hooks/useSessions";
import { useSettings } from "@/hooks/useSettings";
import { useTasks } from "@/hooks/useTasks";
import { getTranslations } from "@/lib/i18n";
import {
  getSessionFeedbackMessage,
  playCompletionTone,
  sendBrowserNotification,
} from "@/lib/session-feedback";
import { type CompletedSessionEvent } from "@/hooks/usePomodoroTimer";

export function AppShell() {
  const tasks = useTasks();
  const sessions = useSessions();
  const { settings, updateSettings } = useSettings();
  const copy = getTranslations(settings.language);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    document.documentElement.lang =
      settings.language === "zh" ? "zh-CN" : "en";
  }, [settings.language]);

  const handleSessionComplete = useCallback(
    (event: CompletedSessionEvent) => {
      const message = getSessionFeedbackMessage(event, settings.language);

      setToast({
        id: `${Date.now()}`,
        ...message,
      });

      if (settings.soundEnabled) {
        playCompletionTone();
      }

      sendBrowserNotification(
        event,
        settings.notificationsEnabled,
        settings.language,
      );
    },
    [settings.language, settings.notificationsEnabled, settings.soundEnabled],
  );

  const handlePomodoroComplete = useCallback(() => {
    const activeTask = tasks.activeTask;

    sessions.recordPomodoroSession({
      taskId: activeTask?.id ?? null,
      taskTitleSnapshot: activeTask?.title ?? copy.untitledFocus,
      durationSeconds: settings.durations.pomodoro,
    });
    tasks.incrementActiveTask();
  }, [
    sessions,
    copy.untitledFocus,
    settings.durations.pomodoro,
    tasks,
  ]);

  return (
    <div className="app-canvas min-h-screen">
      <Header copy={copy} onOpenSettings={() => setSettingsOpen(true)} />
      <main className="mx-auto grid w-full max-w-7xl gap-6 px-4 pb-10 pt-4 sm:px-6 sm:pb-12 lg:grid-cols-[minmax(0,1fr)_360px] lg:px-8">
        <section aria-label="Timer" className="min-w-0">
          <TimerCard
            activeTask={tasks.activeTask}
            copy={copy}
            settings={settings}
            onPomodoroComplete={handlePomodoroComplete}
            onSessionComplete={handleSessionComplete}
          />
        </section>
        <aside className="grid gap-6 md:grid-cols-2 lg:grid-cols-1">
          <TaskList
            activeTaskId={tasks.activeTaskId}
            copy={copy}
            hydrated={tasks.hydrated}
            onCreateTask={tasks.createTask}
            onDeleteTask={tasks.removeTask}
            onEditTask={tasks.editTask}
            onSelectTask={tasks.selectTask}
            onToggleTaskComplete={tasks.toggleComplete}
            tasks={tasks.tasks}
          />
          <StatsPanel
            copy={copy}
            hydrated={sessions.hydrated}
            stats={sessions.todayStats}
          />
          <SessionHistory
            copy={copy}
            hydrated={sessions.hydrated}
            sessions={sessions.recentSessions}
          />
        </aside>
      </main>
      {settingsOpen ? (
        <SettingsDialog
          onClose={() => setSettingsOpen(false)}
          onSave={updateSettings}
          settings={settings}
          copy={copy}
        />
      ) : null}
      <Toast
        dismissLabel={copy.dismissNotification}
        message={toast}
        onDismiss={() => setToast(null)}
      />
    </div>
  );
}
