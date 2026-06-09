"use client";

import {
  Bell,
  BellOff,
  Save,
  Volume2,
  VolumeX,
  X,
  type LucideIcon,
} from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { type Language, type Translation } from "@/lib/i18n";
import {
  minutesToSeconds,
  secondsToMinutes,
  type AppSettings,
} from "@/lib/settings";

type SettingsDialogProps = {
  settings: AppSettings;
  copy: Translation;
  onClose: () => void;
  onSave: (settings: AppSettings) => void;
};

export function SettingsDialog({
  settings,
  copy,
  onClose,
  onSave,
}: SettingsDialogProps) {
  const [pomodoroMinutes, setPomodoroMinutes] = useState(
    secondsToMinutes(settings.durations.pomodoro).toString(),
  );
  const [shortBreakMinutes, setShortBreakMinutes] = useState(
    secondsToMinutes(settings.durations.shortBreak).toString(),
  );
  const [longBreakMinutes, setLongBreakMinutes] = useState(
    secondsToMinutes(settings.durations.longBreak).toString(),
  );
  const [longBreakInterval, setLongBreakInterval] = useState(
    settings.longBreakInterval.toString(),
  );
  const [autoStartBreaks, setAutoStartBreaks] = useState(
    settings.autoStartBreaks,
  );
  const [autoStartPomodoros, setAutoStartPomodoros] = useState(
    settings.autoStartPomodoros,
  );
  const [soundEnabled, setSoundEnabled] = useState(settings.soundEnabled);
  const [notificationsEnabled, setNotificationsEnabled] = useState(
    settings.notificationsEnabled,
  );
  const [language, setLanguage] = useState<Language>(settings.language);
  const [notificationMessage, setNotificationMessage] = useState("");

  const validationMessage = useMemo(() => {
    const values = [
      pomodoroMinutes,
      shortBreakMinutes,
      longBreakMinutes,
      longBreakInterval,
    ].map(Number);
    const hasInvalidValue = values.some(
      (value) => !Number.isFinite(value) || value <= 0,
    );

    return hasInvalidValue
      ? copy.validationPositiveNumbers
      : "";
  }, [
    copy.validationPositiveNumbers,
    longBreakInterval,
    longBreakMinutes,
    pomodoroMinutes,
    shortBreakMinutes,
  ]);

  async function handleNotificationsChange(checked: boolean) {
    setNotificationMessage("");

    if (!checked) {
      setNotificationsEnabled(false);
      return;
    }

    if (!("Notification" in window)) {
      setNotificationMessage(copy.notificationsUnsupported);
      setNotificationsEnabled(false);
      return;
    }

    if (Notification.permission === "granted") {
      setNotificationsEnabled(true);
      return;
    }

    if (Notification.permission === "denied") {
      setNotificationMessage(copy.notificationsBlocked);
      setNotificationsEnabled(false);
      return;
    }

    const permission = await Notification.requestPermission();
    const granted = permission === "granted";

    setNotificationsEnabled(granted);
    if (!granted) {
      setNotificationMessage(copy.notificationsNotEnabled);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (validationMessage) {
      return;
    }

    onSave({
      durations: {
        pomodoro: minutesToSeconds(Number(pomodoroMinutes)),
        shortBreak: minutesToSeconds(Number(shortBreakMinutes)),
        longBreak: minutesToSeconds(Number(longBreakMinutes)),
      },
      longBreakInterval: Math.max(1, Math.round(Number(longBreakInterval))),
      autoStartBreaks,
      autoStartPomodoros,
      soundEnabled,
      notificationsEnabled,
      language,
    });
    onClose();
  }

  return (
    <div
      aria-labelledby="settings-title"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/70 px-4 py-6 backdrop-blur-md"
      role="dialog"
    >
      <div className="glass-panel max-h-[92vh] w-full max-w-xl overflow-y-auto p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold" id="settings-title">
              {copy.settings}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {copy.settingsDescription}
            </p>
          </div>
          <Button
            aria-label={copy.closeSettings}
            onClick={onClose}
            size="icon"
            type="button"
            variant="ghost"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </Button>
        </div>

        <form className="mt-6 grid gap-6" onSubmit={handleSubmit}>
          <fieldset className="grid gap-3">
            <legend className="text-sm font-medium">{copy.language}</legend>
            <label className="grid gap-1 text-xs font-medium text-muted-foreground">
              {copy.languageDescription}
              <select
                className="h-10 rounded-lg border bg-background/80 px-3 text-sm text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
                onChange={(event) =>
                  setLanguage(event.target.value as Language)
                }
                value={language}
              >
                <option value="zh">{copy.chinese}</option>
                <option value="en">{copy.english}</option>
              </select>
            </label>
          </fieldset>

          <fieldset className="grid gap-3">
            <legend className="text-sm font-medium">{copy.durations}</legend>
            <div className="grid gap-3 sm:grid-cols-3">
              <NumberField
                label={copy.pomodoro}
                onChange={setPomodoroMinutes}
                value={pomodoroMinutes}
              />
              <NumberField
                label={copy.shortBreak}
                onChange={setShortBreakMinutes}
                value={shortBreakMinutes}
              />
              <NumberField
                label={copy.longBreak}
                onChange={setLongBreakMinutes}
                value={longBreakMinutes}
              />
            </div>
          </fieldset>

          <fieldset className="grid gap-3">
            <legend className="text-sm font-medium">{copy.flow}</legend>
            <NumberField
              label={copy.longBreakInterval}
              onChange={setLongBreakInterval}
              value={longBreakInterval}
            />
            <ToggleRow
              checked={autoStartBreaks}
              description={copy.autoStartBreaksDescription}
              label={copy.autoStartBreaks}
              onChange={setAutoStartBreaks}
            />
            <ToggleRow
              checked={autoStartPomodoros}
              description={copy.autoStartPomodorosDescription}
              label={copy.autoStartPomodoros}
              onChange={setAutoStartPomodoros}
            />
          </fieldset>

          <fieldset className="grid gap-3">
            <legend className="text-sm font-medium">{copy.feedback}</legend>
            <ToggleRow
              checked={soundEnabled}
              description={copy.soundDescription}
              iconOff={VolumeX}
              iconOn={Volume2}
              label={copy.sound}
              onChange={setSoundEnabled}
            />
            <ToggleRow
              checked={notificationsEnabled}
              description={copy.browserNotificationsDescription}
              iconOff={BellOff}
              iconOn={Bell}
              label={copy.browserNotifications}
              onChange={handleNotificationsChange}
            />
            {notificationMessage ? (
              <p className="rounded-lg border border-border/70 bg-muted/50 px-3 py-2 text-xs text-muted-foreground">
                {notificationMessage}
              </p>
            ) : null}
          </fieldset>

          {validationMessage ? (
            <p className="rounded-lg border border-primary/40 bg-primary/10 px-3 py-2 text-sm text-primary">
              {validationMessage}
            </p>
          ) : null}

          <p className="border-t border-border/60 pt-4 text-center text-xs font-medium text-muted-foreground">
            Made by Yling
          </p>

          <div className="flex justify-end gap-2">
            <Button onClick={onClose} type="button" variant="ghost">
              {copy.cancel}
            </Button>
            <Button disabled={Boolean(validationMessage)} type="submit">
              <Save aria-hidden="true" className="h-4 w-4" />
              {copy.save}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

type NumberFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
};

function NumberField({ label, onChange, value }: NumberFieldProps) {
  return (
    <label className="grid gap-1 text-xs font-medium text-muted-foreground">
      {label}
      <input
        className="h-10 rounded-lg border bg-background/80 px-3 text-sm text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
        min={1}
        onChange={(event) => onChange(event.target.value)}
        type="number"
        value={value}
      />
    </label>
  );
}

type ToggleRowProps = {
  checked: boolean;
  description: string;
  label: string;
  onChange: (checked: boolean) => void | Promise<void>;
  iconOff?: LucideIcon;
  iconOn?: LucideIcon;
};

function ToggleRow({
  checked,
  description,
  iconOff: IconOff,
  iconOn: IconOn,
  label,
  onChange,
}: ToggleRowProps) {
  const Icon = checked ? IconOn : IconOff;

  return (
    <label className="flex items-center justify-between gap-4 rounded-lg border border-border/70 bg-card/40 px-3 py-3">
      <span className="flex min-w-0 items-center gap-3">
        {Icon ? (
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
            <Icon aria-hidden="true" className="h-4 w-4" />
          </span>
        ) : null}
        <span className="min-w-0">
          <span className="block text-sm font-medium">{label}</span>
          <span className="block text-xs text-muted-foreground">
            {description}
          </span>
        </span>
      </span>
      <input
        checked={checked}
        className="h-5 w-5 accent-primary"
        onChange={(event) => void onChange(event.target.checked)}
        type="checkbox"
      />
    </label>
  );
}
