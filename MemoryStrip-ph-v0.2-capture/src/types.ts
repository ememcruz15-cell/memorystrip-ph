export type EventKind = 'friends' | 'student' | 'birthday' | 'wedding' | 'family'
export type LayoutCount = 3 | 4
export type Screen = 'welcome' | 'event' | 'layout' | 'theme' | 'camera' | 'result'

export type DeviceMode = 'phone' | 'tablet' | 'booth'
export type AppMode = 'customer' | 'tester' | 'owner'

export type Session = {
  event?: EventKind
  layout?: LayoutCount
  theme?: string
}
