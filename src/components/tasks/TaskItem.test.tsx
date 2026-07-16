// @vitest-environment jsdom

import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { ThemeProvider as EmotionThemeProvider } from "@emotion/react";
import { ThemeProvider as MuiThemeProvider, createTheme } from "@mui/material/styles";
import { EmojiStyle } from "emoji-picker-react";
import type { Task, User, UUID } from "../../types/user";
import { UserContext } from "../../contexts/UserContext";
import { TaskContext } from "../../contexts/TaskContext";

// jsdom does not implement `window.matchMedia`. `src/components/Sidebar.tsx`
// touches it at module-load via `CategoryBadge`'s barrel re-export. The polyfill
// runs inside `vi.hoisted` so it executes before the mocked modules and the
// `TaskItem` import are evaluated.
vi.hoisted(() => {
  if (typeof window === "undefined") return;
  if (typeof window.matchMedia === "function") return;
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: () => ({
      matches: false,
      media: "",
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
});

// Heavy child modules: keep the rendered tree focused on the pin button.
// `Emoji` lazily loads images from a CDN — irrelevant to pin-button logic.
// `EmojiStyle` is an enum imported transitively via `defaultUser.ts`.
// `useSortable` from @dnd-kit requires a DndContext parent, which the test does not need to exercise.
vi.mock("emoji-picker-react", () => ({
  Emoji: () => null,
  EmojiStyle: {
    APPLE: "apple",
    NATIVE: "native",
    TWITTER: "twitter",
    GOOGLE: "google",
    FACEBOOK: "facebook",
  },
}));
vi.mock("@dnd-kit/sortable", () => ({
  useSortable: () => ({
    attributes: {},
    listeners: {},
    setNodeRef: () => {},
    transform: null,
    transition: null,
    isDragging: false,
  }),
}));

import { TaskItem } from "./TaskItem";

const TEST_TASK_ID = "11111111-2222-3333-4444-555555555555" as UUID;

const baseTask: Task = {
  id: TEST_TASK_ID,
  name: "Buy milk",
  color: "#ffffff",
  done: false,
  pinned: false,
  sharedBy: undefined,
  category: [],
  emoji: undefined,
  date: new Date(),
  lastSave: new Date(),
};

const baseUser: User = {
  name: "tester",
  createdAt: new Date(),
  profilePicture: null,
  emojisStyle: EmojiStyle.NATIVE,
  deletedTasks: [],
  deletedCategories: [],
  favoriteCategories: [],
  colorList: [],
  categories: [],
  theme: "system",
  darkmode: "system",
  settings: {
    enableCategories: false,
    doneToBottom: false,
    enableGlow: false,
    simpleEmojiPicker: false,
    enableReadAloud: false,
    appBadge: false,
    showProgressBar: false,
    voice: "Microsoft Mark - English (United States)::en-US",
    voiceVolume: 0.6,
    sortOption: "dateCreated",
    reduceMotion: "system",
  },
  tasks: [{ ...baseTask }],
};

// Minimal theme used by every styled component reached from TaskItem. The styled components
// call `getFontColor(theme.primary | theme.secondary)` to compute contrast; without this
// provider those calls would log "Invalid hex color: undefined" warnings.
const muiTheme = createTheme({
  palette: { primary: { main: "#000000" }, secondary: { main: "#ffffff" } },
});

const testTheme = {
  primary: "#000000",
  secondary: "#ffffff",
  darkmode: false,
  reduceMotion: "system" as const,
};

function renderTask(overrides: Partial<Task> = {}, userOverride: Partial<User> = {}) {
  const task: Task = { ...baseTask, ...overrides };
  const user: User = {
    ...baseUser,
    tasks: [task],
    ...userOverride,
  };
  const setUser = vi.fn();
  const utils = render(
    <MuiThemeProvider theme={muiTheme}>
      <EmotionThemeProvider theme={testTheme}>
        <UserContext.Provider value={{ user, setUser } as never}>
          <TaskContext.Provider value={{ moveMode: false } as never}>
            <TaskItem task={task} />
          </TaskContext.Provider>
        </UserContext.Provider>
      </EmotionThemeProvider>
    </MuiThemeProvider>,
  );
  return { ...utils, task, setUser };
}

describe("TaskItem — pin button", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders the pin button with aria-label='Pin task' when task is not pinned", () => {
    renderTask({ pinned: false });
    const button = screen.getByRole("button", { name: /pin task/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute("aria-label", "Pin task");
  });

  it("renders the pin button with aria-label='Unpin task' when task is pinned", () => {
    renderTask({ pinned: true });
    const button = screen.getByRole("button", { name: /unpin task/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute("aria-label", "Unpin task");
  });

  it("calls setUser with the toggled pin state and a new lastSave when clicked", () => {
    const { setUser, task } = renderTask({ pinned: false });
    const button = screen.getByRole("button", { name: /pin task/i });
    fireEvent.click(button);
    expect(setUser).toHaveBeenCalledTimes(1);
    const updater = setUser.mock.calls[0][0];
    const nextUser = updater(baseUser);
    expect(nextUser.tasks).toHaveLength(1);
    const nextTask = nextUser.tasks[0];
    expect(nextTask.id).toBe(task.id);
    expect(nextTask.pinned).toBe(true);
    expect(nextTask.lastSave).toBeInstanceOf(Date);
    expect(nextTask.name).toBe(task.name);
  });

  it("flips the aria-label after a UserContext-driven re-render when state changes", () => {
    const task: Task = { ...baseTask, pinned: false };
    const setUser = vi.fn();
    const user: User = { ...baseUser, tasks: [task] };
    const { rerender } = render(
      <MuiThemeProvider theme={muiTheme}>
        <EmotionThemeProvider theme={testTheme}>
          <UserContext.Provider value={{ user, setUser } as never}>
            <TaskContext.Provider value={{ moveMode: false } as never}>
              <TaskItem task={task} />
            </TaskContext.Provider>
          </UserContext.Provider>
        </EmotionThemeProvider>
      </MuiThemeProvider>,
    );
    expect(screen.getByRole("button", { name: /pin task/i })).toHaveAttribute(
      "aria-label",
      "Pin task",
    );

    const updatedTask = { ...task, pinned: true };
    rerender(
      <MuiThemeProvider theme={muiTheme}>
        <EmotionThemeProvider theme={testTheme}>
          <UserContext.Provider
            value={
              {
                user: { ...user, tasks: [updatedTask] },
                setUser,
              } as never
            }
          >
            <TaskContext.Provider value={{ moveMode: false } as never}>
              <TaskItem task={updatedTask} />
            </TaskContext.Provider>
          </UserContext.Provider>
        </EmotionThemeProvider>
      </MuiThemeProvider>,
    );

    expect(screen.getByRole("button", { name: /unpin task/i })).toHaveAttribute(
      "aria-label",
      "Unpin task",
    );
  });
});
