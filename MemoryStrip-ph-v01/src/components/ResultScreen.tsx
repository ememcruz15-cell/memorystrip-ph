import { Download, RotateCcw, Sparkles } from 'lucide-react'
import type { EventKind, LayoutCount } from '../types'
import { PrimaryButton } from './PrimaryButton'

export function ResultScreen({ photos, layout, theme, event, onRetake }: { photos: string[]; layout: LayoutCount; theme: string; event: EventKind; onRetake: () => void }) {
  const download = () => {
    const canvas = document.createElement('canvas'); const width = 1000; const photoHeight = layout === 3 ? 950 : 700
    canvas.width = width; canvas.height = 190 + photos.length * (photoHeight + 34) + 230
    const ctx = canvas.getContext('2d')!; ctx.fillStyle = '#fffdf9'; ctx.fillRect(0, 0, canvas.width, canvas.height); ctx.fillStyle = '#735950'; ctx.textAlign = 'center'; ctx.font = 'italic 58px Georgia'; ctx.fillText('MemoryStrip.ph', width / 2, 80); ctx.font = '28px Arial'; ctx.fillText(`${theme} - ${event} moment`, width / 2, 128)
    let loaded = 0
    photos.forEach((source, index) => { const image = new Image(); image.onload = () => { const y = 180 + index * (photoHeight + 34); const scale = Math.max((width - 90) / image.width, photoHeight / image.height); const sourceWidth = (width - 90) / scale; const sourceHeight = photoHeight / scale; ctx.drawImage(image, (image.width - sourceWidth) / 2, (image.height - sourceHeight) / 2, sourceWidth, sourceHeight, 45, y, width - 90, photoHeight); loaded += 1; if (loaded === photos.length) { const footerY = canvas.height - 96; ctx.font = 'italic 39px Georgia'; ctx.fillText('Another memory added.', width / 2, footerY); ctx.font = '23px Arial'; ctx.fillText('Every moment deserves a strip.', width / 2, footerY + 45); const link = document.createElement('a'); link.download = `memorystrip-${Date.now()}.jpg`; link.href = canvas.toDataURL('image/jpeg', .95); link.click() } }; image.src = source })
  }
  return <section className="screen-content result-screen"><p className="eyebrow">Another memory added</p><h2>Your MemoryStrip is ready.</h2><p className="subcopy">Keep this little chapter close.</p><div className={`final-strip final-${layout}`}><div className="strip-heading"><strong>MemoryStrip.ph</strong><span>{theme} - {event}</span></div>{photos.map((photo, index) => <img key={photo || index} src={photo} alt={`Captured memory ${index + 1}`} />)}<div className="strip-footer">Every moment deserves a strip.<br /><small>Made with love by MemoryStrip.ph</small></div></div><div className="result-actions"><PrimaryButton onClick={download}><Download size={18} /> Download strip</PrimaryButton><button className="secondary-button" onClick={onRetake}><RotateCcw size={17} /> Take another</button></div><p className="result-note"><Sparkles size={15} /> QR sharing and printing are coming in the next update.</p></section>
}
