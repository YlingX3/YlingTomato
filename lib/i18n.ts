import { type TimerMode } from "@/lib/pomodoro-timer";

export type Language = "zh" | "en";

export type Translation = {
  appSubtitle: string;
  settings: string;
  switchToLight: string;
  switchToDark: string;
  timerModes: Record<TimerMode, string>;
  minuteShort: string;
  completed: string;
  freeFocusPrompt: string;
  pomodoros: string;
  start: string;
  pause: string;
  resume: string;
  resetTimer: string;
  tasks: string;
  activeFocusQueue: string;
  task: string;
  taskPlaceholder: string;
  estimate: string;
  add: string;
  loadingTasks: string;
  noTasks: string;
  noTasksDescription: string;
  estimatedPomodoros: string;
  cancel: string;
  save: string;
  markTaskComplete: string;
  markTaskIncomplete: string;
  active: string;
  focus: string;
  editTask: string;
  deleteTask: string;
  today: string;
  lightweightFocusStats: string;
  completedStat: string;
  pomodorosToday: string;
  focusTime: string;
  recentSessions: string;
  recentSessionsDescription: string;
  loadingSessions: string;
  noSessions: string;
  noSessionsDescription: string;
  settingsDescription: string;
  closeSettings: string;
  durations: string;
  pomodoro: string;
  shortBreak: string;
  longBreak: string;
  flow: string;
  longBreakInterval: string;
  autoStartBreaks: string;
  autoStartBreaksDescription: string;
  autoStartPomodoros: string;
  autoStartPomodorosDescription: string;
  feedback: string;
  sound: string;
  soundDescription: string;
  browserNotifications: string;
  browserNotificationsDescription: string;
  notificationsUnsupported: string;
  notificationsBlocked: string;
  notificationsNotEnabled: string;
  validationPositiveNumbers: string;
  language: string;
  languageDescription: string;
  chinese: string;
  english: string;
  dismissNotification: string;
  sessionCompleteTitle: (mode: string) => string;
  breakDoneDescription: string;
  nextUpDescription: (mode: string) => string;
  untitledFocus: string;
};

const translations: Record<Language, Translation> = {
  zh: {
    appSubtitle: "深度工作计时器",
    settings: "设置",
    switchToLight: "切换到浅色模式",
    switchToDark: "切换到深色模式",
    timerModes: {
      pomodoro: "番茄钟",
      shortBreak: "短休息",
      longBreak: "长休息",
    },
    minuteShort: "分",
    completed: "已完成",
    freeFocusPrompt: "选择一个任务，或开始一次自由专注。",
    pomodoros: "个番茄",
    start: "开始",
    pause: "暂停",
    resume: "继续",
    resetTimer: "重置计时器",
    tasks: "任务",
    activeFocusQueue: "当前专注队列",
    task: "任务",
    taskPlaceholder: "现在要专注什么？",
    estimate: "预估",
    add: "添加",
    loadingTasks: "正在加载任务...",
    noTasks: "还没有任务",
    noTasksDescription: "添加一个专注目标，让番茄钟和进度关联起来。",
    estimatedPomodoros: "预估番茄数",
    cancel: "取消",
    save: "保存",
    markTaskComplete: "标记任务完成",
    markTaskIncomplete: "标记任务未完成",
    active: "当前",
    focus: "专注",
    editTask: "编辑任务",
    deleteTask: "删除任务",
    today: "今日",
    lightweightFocusStats: "轻量专注统计",
    completedStat: "已完成",
    pomodorosToday: "今日番茄",
    focusTime: "专注时长",
    recentSessions: "最近记录",
    recentSessionsDescription: "最近完成的专注块",
    loadingSessions: "正在加载记录...",
    noSessions: "还没有记录",
    noSessionsDescription: "完成番茄钟后会显示在这里。",
    settingsDescription: "调整你的专注节奏和完成反馈。",
    closeSettings: "关闭设置",
    durations: "时长",
    pomodoro: "番茄钟",
    shortBreak: "短休息",
    longBreak: "长休息",
    flow: "流程",
    longBreakInterval: "长休息间隔",
    autoStartBreaks: "自动开始休息",
    autoStartBreaksDescription: "专注结束后自动进入短休息或长休息。",
    autoStartPomodoros: "自动开始下一个番茄",
    autoStartPomodorosDescription: "休息结束后自动开始下一段专注。",
    feedback: "反馈",
    sound: "声音",
    soundDescription: "完成时播放轻提示音。",
    browserNotifications: "浏览器通知",
    browserNotificationsDescription: "每次 session 完成时显示浏览器通知。",
    notificationsUnsupported: "当前浏览器不支持通知。",
    notificationsBlocked: "通知已被浏览器阻止。",
    notificationsNotEnabled: "通知未开启。",
    validationPositiveNumbers: "时长和长休息间隔必须大于 0。",
    language: "语言",
    languageDescription: "切换界面显示语言。",
    chinese: "中文",
    english: "English",
    dismissNotification: "关闭通知",
    sessionCompleteTitle: (mode) => `${mode}完成`,
    breakDoneDescription: "休息结束了，下一段专注已准备好。",
    nextUpDescription: (mode) => `做得好。接下来：${mode}。`,
    untitledFocus: "自由专注",
  },
  en: {
    appSubtitle: "Deep work timer",
    settings: "Settings",
    switchToLight: "Switch to light mode",
    switchToDark: "Switch to dark mode",
    timerModes: {
      pomodoro: "Pomodoro",
      shortBreak: "Short Break",
      longBreak: "Long Break",
    },
    minuteShort: "m",
    completed: "completed",
    freeFocusPrompt: "Pick a task or start a free focus session.",
    pomodoros: "pomodoros",
    start: "Start",
    pause: "Pause",
    resume: "Resume",
    resetTimer: "Reset timer",
    tasks: "Tasks",
    activeFocusQueue: "Active focus queue",
    task: "Task",
    taskPlaceholder: "What needs focus?",
    estimate: "Estimate",
    add: "Add",
    loadingTasks: "Loading tasks...",
    noTasks: "No tasks yet",
    noTasksDescription: "Add one focus target to connect Pomodoros with progress.",
    estimatedPomodoros: "Estimated pomodoros",
    cancel: "Cancel",
    save: "Save",
    markTaskComplete: "Mark task complete",
    markTaskIncomplete: "Mark task incomplete",
    active: "Active",
    focus: "Focus",
    editTask: "Edit task",
    deleteTask: "Delete task",
    today: "Today",
    lightweightFocusStats: "Lightweight focus stats",
    completedStat: "Completed",
    pomodorosToday: "pomodoros today",
    focusTime: "Focus time",
    recentSessions: "Recent sessions",
    recentSessionsDescription: "Last completed focus blocks",
    loadingSessions: "Loading sessions...",
    noSessions: "No sessions yet",
    noSessionsDescription: "Completed Pomodoros will appear here.",
    settingsDescription: "Tune your focus rhythm and completion feedback.",
    closeSettings: "Close settings",
    durations: "Durations",
    pomodoro: "Pomodoro",
    shortBreak: "Short break",
    longBreak: "Long break",
    flow: "Flow",
    longBreakInterval: "Long break interval",
    autoStartBreaks: "Auto-start breaks",
    autoStartBreaksDescription: "Begin short or long breaks as soon as focus ends.",
    autoStartPomodoros: "Auto-start Pomodoros",
    autoStartPomodorosDescription: "Begin the next Pomodoro when a break ends.",
    feedback: "Feedback",
    sound: "Sound",
    soundDescription: "Play a soft completion tone.",
    browserNotifications: "Browser notifications",
    browserNotificationsDescription:
      "Show a browser notification when a session completes.",
    notificationsUnsupported: "Browser notifications are not supported here.",
    notificationsBlocked: "Notifications are blocked in this browser.",
    notificationsNotEnabled: "Notifications were not enabled.",
    validationPositiveNumbers:
      "Durations and long break interval must be greater than 0.",
    language: "Language",
    languageDescription: "Switch the interface language.",
    chinese: "中文",
    english: "English",
    dismissNotification: "Dismiss notification",
    sessionCompleteTitle: (mode) => `${mode} complete`,
    breakDoneDescription: "Break is done. Your next focus block is ready.",
    nextUpDescription: (mode) => `Nice work. Next up: ${mode}.`,
    untitledFocus: "Untitled focus",
  },
};

export function getTranslations(language: Language) {
  return translations[language];
}

export function normalizeLanguage(language: unknown): Language {
  return language === "en" ? "en" : "zh";
}
