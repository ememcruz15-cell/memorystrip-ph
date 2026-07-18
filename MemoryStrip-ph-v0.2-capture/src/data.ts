import type { EventKind } from './types'
import { Cake, Heart, PartyPopper, School, Users } from 'lucide-react'

export const events: { id: EventKind; label: string; caption: string; icon: typeof Users }[] = [
  { id: 'friends', label: 'Friends', caption: 'For the people who make you laugh.', icon: Users },
  { id: 'student', label: 'Student', caption: 'For every campus chapter.', icon: School },
  { id: 'birthday', label: 'Celebration', caption: 'For another story worth keeping.', icon: PartyPopper },
  { id: 'wedding', label: 'Love', caption: 'For forever beginning here.', icon: Heart },
  { id: 'family', label: 'Family', caption: 'For the ones who feel like home.', icon: Cake },
]

export const themes = [
  { name: 'Blossom', description: 'Soft, sweet, and a little magical.', colors: 'from-[#f6d8dc] via-[#f8ebe6] to-[#fffaf6]' },
  { name: 'Cozy Café', description: 'Warm coffee tones and quiet afternoons.', colors: 'from-[#d7c0ac] via-[#f2e5d9] to-[#f9f3ee]' },
  { name: 'Vintage Film', description: 'Muted color and old-photo charm.', colors: 'from-[#d1c8ab] via-[#b8b29e] to-[#eee6d2]' },
  { name: 'Campus', description: 'Clean, playful, and made for friends.', colors: 'from-[#cddbc7] via-[#e5efdd] to-[#fcfbf5]' },
]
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