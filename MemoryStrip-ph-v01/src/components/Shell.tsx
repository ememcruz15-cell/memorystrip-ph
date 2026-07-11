import type { ReactNode } from 'react'
import { ArrowLeft, Settings2 } from 'lucide-react'
import { BrandMark } from './BrandMark'

export function Shell({ children, onBack, step }: { children: ReactNode; onBack?: () => void; step?: string }) {
  return <main className="app-shell">
    <header className="topbar">
      {onBack ? <button className="icon-button" onClick={onBack} aria-label="Go back"><ArrowLeft size={20} /></button> : <span className="topbar-space" />}
      <BrandMark compact />
      <button className="icon-button" aria-label="Operator settings" title="Operator dashboard (coming soon)"><Settings2 size={19} /></button>
    </header>
    {step && <div className="step-label">{step}</div>}
    {children}
  </main>
}
