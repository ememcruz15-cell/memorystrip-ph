import type { LucideIcon } from 'lucide-react'

export function SelectionCard({ label, caption, Icon, selected, onClick }: { label: string; caption: string; Icon: LucideIcon; selected?: boolean; onClick: () => void }) {
  return <button className={`selection-card ${selected ? 'selected' : ''}`} onClick={onClick}>
    <span className="selection-icon"><Icon size={25} strokeWidth={1.6} /></span>
    <span><strong>{label}</strong><small>{caption}</small></span>
    <span className="radio-dot" />
  </button>
}
