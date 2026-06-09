# Tomato Flow

Tomato Flow is a calm, premium Pomodoro web app for deep work. It is built with Next.js App Router, TypeScript, Tailwind CSS, shadcn-style primitives, lucide-react, and localStorage persistence.

## Features

- Pomodoro, short break, and long break modes.
- Timestamp-based timer accuracy, including after browser tab switching.
- Configurable durations, long break interval, auto-start behavior, sound, and browser notifications.
- Task list with add, edit, delete, complete, active task selection, estimates, and completed Pomodoro progress.
- Session history with today completed Pomodoros and total focus time.
- Light and dark themes persisted locally.
- Chinese / English interface language switch, defaulting to Chinese.
- Responsive layout for mobile, tablet, laptop, and desktop.

## Getting Started

```powershell
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality Commands

```powershell
npm run lint
npm test
npm run build
```

## Persistence

Tomato Flow stores app data locally in the browser:

- `tomato-flow.tasks`
- `tomato-flow.settings`
- `tomato-flow.sessions`
- `tomato-flow.theme`

No login or backend service is required.

## Project Notes

- Timer logic lives in pure functions under `lib/` and is covered by unit tests.
- Reusable state is organized in hooks under `hooks/`.
- UI components are intentionally small and focused.
