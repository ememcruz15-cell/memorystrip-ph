import { Camera } from 'lucide-react'

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return <div className="brand-mark">
    <span className="brand-icon"><Camera size={compact ? 17 : 22} strokeWidth={1.8} /></span>
    <span>MemoryStrip<span className="brand-dot">.ph</span></span>
  </div>
}
