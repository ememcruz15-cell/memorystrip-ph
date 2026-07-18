export type EventKind = 'friends' | 'student' | 'birthday' | 'wedding' | 'family'
export type LayoutCount = 3 | 4

export type Screen =
  | 'welcome'
  | 'event'
  | 'layout'
  | 'theme'
  | 'frame'
  | 'camera'
  | 'result'
export type DeviceMode = 'phone' | 'tablet' | 'booth'
export type AppMode = 'customer' | 'tester' | 'owner'

export type Session = {
  event?: EventKind;
  layout?: LayoutCount;
  theme?: string;
  frame?: FrameTheme;
}
export type FrameTheme =
  | "classic"
  | "campus"
  | "mori";

  export const frames = [
  {
    id: "classic",
    name: "Classic Memory",
    description: "A timeless MemoryStrip style",
  },
  {
    id: "campus",
    name: "Campus Days",
    description: "For friends, classmates, and everyday moments",
  },
  {
    id: "mori",
    name: "Mori Special",
    description: "A little surprise from Mori",
  },
];