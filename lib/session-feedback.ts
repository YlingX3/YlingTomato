import { type TimerMode } from "@/lib/pomodoro-timer";
import { getTranslations, type Language } from "@/lib/i18n";

export type SessionFeedbackEvent = {
  completedMode: TimerMode;
  nextMode: TimerMode;
};

export function getSessionFeedbackMessage(
  event: SessionFeedbackEvent,
  language: Language,
) {
  const copy = getTranslations(language);
  const completedLabel = copy.timerModes[event.completedMode];
  const nextLabel = copy.timerModes[event.nextMode];

  return {
    title: copy.sessionCompleteTitle(completedLabel),
    description:
      event.nextMode === "pomodoro"
        ? copy.breakDoneDescription
        : copy.nextUpDescription(nextLabel),
  };
}

export function playCompletionTone() {
  if (typeof window === "undefined") {
    return;
  }

  const audioWindow = window as Window & {
    webkitAudioContext?: typeof AudioContext;
  };
  const AudioContextConstructor =
    globalThis.AudioContext ?? audioWindow.webkitAudioContext;

  if (!AudioContextConstructor) {
    return;
  }

  const audioContext = new AudioContextConstructor();
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(660, audioContext.currentTime);
  gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.08, audioContext.currentTime + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.5);

  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.55);

  window.setTimeout(() => {
    void audioContext.close();
  }, 650);
}

export function sendBrowserNotification(
  event: SessionFeedbackEvent,
  notificationsEnabled: boolean,
  language: Language,
) {
  if (
    !notificationsEnabled ||
    typeof window === "undefined" ||
    !("Notification" in window) ||
    Notification.permission !== "granted"
  ) {
    return;
  }

  const message = getSessionFeedbackMessage(event, language);

  new Notification(message.title, {
    body: message.description,
  });
}
