import { useState } from 'react'
import { ArrowRight, Camera, Check, Images, Sparkles } from 'lucide-react'
import type { AppMode, DeviceMode, LayoutCount, Screen, Session } from './types'
import { events, themes } from './data'
import { BrandMark } from './components/BrandMark'
import { Shell } from './components/Shell'
import { PrimaryButton } from './components/PrimaryButton'
import type { FrameTheme } from "./types";
import FrameSelector from "./components/FrameSelector";
import { SelectionCard } from './components/SelectionCard'
import { CameraPreview } from './components/CameraPreview'
import { ResultScreen } from './components/ResultScreen'
import { TesterPanel } from './components/TesterPanel'

function App() {
  const [screen, setScreen] = useState<Screen>('welcome')
  const [deviceMode, setDeviceMode] = useState<DeviceMode>('phone')
  const [appMode, setAppMode] = useState<AppMode>('customer')
  const [logoTaps, setLogoTaps] = useState(0)
  const [session, setSession] = useState<Session>({})
  const selectFrame = (frame: FrameTheme) => {
  setSession((prev) => ({
    ...prev,
    frame,
  }));
};
  const [photos, setPhotos] = useState<string[]>([])
  const go = (next: Screen) => setScreen(next)
  const handleLogoTap = () => {
    const taps = logoTaps + 1
    setLogoTaps(taps)

    if (taps >= 5) {
      setAppMode('tester')
      setLogoTaps(0)
    }
  }
  const back = () => {
    const order: Screen[] = ['welcome', 'event', 'layout', 'theme', 'frame', 'camera', 'result']
  go(order[Math.max(0, order.indexOf(screen) - 1)])
}

if (appMode === 'tester') {
  return (
    <Shell onBack={() => setAppMode('customer')} step="TESTER MODE">
      <TesterPanel
        deviceMode={deviceMode}
        setDeviceMode={setDeviceMode}
        onStart={() => {
          setAppMode('customer')
          go('welcome')
        }}
      />
    </Shell>
  )
}
if (screen === 'welcome') return <main className={`welcome-screen ${deviceMode}-mode`}><div className="grain" /><div className="welcome-content"><div onClick={handleLogoTap}><BrandMark /></div><div className="floating-strip" aria-hidden="true"><span>:)</span><span>*</span><span>o</span></div><p className="eyebrow">A cozy corner for every kind of moment</p><h1>Every moment<br />deserves a strip.</h1><p className="intro">Take a breath, gather your favorite people, and keep the little things.</p><PrimaryButton onClick={() => go('event')}>Create a memory <ArrowRight size={19} /></PrimaryButton><p className="welcome-note">No perfect poses required. Just be you.</p></div></main>

if (screen === 'event') return <Shell onBack={back} step="01 - YOUR MOMENT"><section className="screen-content"><p className="eyebrow">Lets make it yours</p><h2>What memory are we creating today?</h2><p className="subcopy">Choose the feeling for this little chapter.</p><div className="selection-list">{events.map(event => <SelectionCard key={event.id} label={event.label} caption={event.caption} Icon={event.icon} selected={session.event === event.id} onClick={() => setSession({ ...session, event: event.id })} />)}</div><PrimaryButton disabled={!session.event} onClick={() => go('layout')}>Continue <ArrowRight size={19} /></PrimaryButton></section></Shell>

if (screen === 'layout') return <Shell onBack={back} step="02 - YOUR STRIP"><section className="screen-content"><p className="eyebrow">Your keepsake</p><h2>Choose your strip.</h2><p className="subcopy">Both are timeless. Pick the story you want to tell.</p><div className="layout-grid">{([3, 4] as LayoutCount[]).map(count => <button key={count} className={`layout-card ${session.layout === count ? 'selected' : ''}`} onClick={() => setSession({ ...session, layout: count })}><div className={`mini-strip photos-${count}`}>{Array.from({ length: count }).map((_, i) => <span key={i} />)}</div><strong>{count === 3 ? 'Classic' : 'Full Story'}</strong><small>{count} photos</small>{session.layout === count && <span className="selected-check"><Check size={14} /></span>}</button>)}</div><PrimaryButton disabled={!session.layout} onClick={() => go('theme')}>Choose a style <ArrowRight size={19} /></PrimaryButton></section></Shell>

if (screen === 'theme') return <Shell onBack={back} step="03 - YOUR VIBE"><section className="screen-content"><p className="eyebrow">A little personality</p><h2>Pick your vibe.</h2><p className="subcopy">Well use it to make your final strip feel special.</p><div className="theme-grid">{themes.map(theme => <button key={theme.name} className={`theme-card ${session.theme === theme.name ? 'selected' : ''}`} onClick={() => setSession({ ...session, theme: theme.name })}><div className={`theme-swatch bg-gradient-to-br ${theme.colors}`}><Images size={20} /><span className="sample-photo" /></div><strong>{theme.name}</strong><small>{theme.description}</small></button>)}</div><PrimaryButton disabled={!session.theme} onClick={() => go('frame')}><Camera size={18} /> Open camera</PrimaryButton></section></Shell>

if (screen === 'frame')
  return (
    <Shell onBack={back} step="04 - YOUR FRAME">
      <section className="screen-content">
        <p className="eyebrow">Make it yours</p>

        <h2>Choose how your memory is kept.</h2>

        <p className="subcopy">
          Add the final touch to your little memory.
        </p>

        <FrameSelector
          selected={session.frame}
          onSelect={selectFrame}
        />

        <PrimaryButton
          disabled={!session.frame}
          onClick={() => go('camera')}
        >
          <Camera size={18} />
          Open camera
        </PrimaryButton>
      </section>
    </Shell>
  )
if (screen === 'result' && session.event && session.layout && session.theme) return <Shell onBack={() => go('camera')} step="YOUR MEMORY"><ResultScreen photos={photos} layout={session.layout} theme={session.theme} event={session.event} onRetake={() => { setPhotos([]); go('camera') }} /></Shell>

return <Shell onBack={back} step="05 - CAMERA CHECK"><section className="screen-content camera-screen"><p className="eyebrow">Almost there</p><h2>Practice your best smile.</h2><p className="subcopy">Your 10-second countdown begins after you tap start.</p><CameraPreview photoCount={session.layout ?? 3} onFinished={(newPhotos) => { setPhotos(newPhotos); go('result') }} /><div className="session-summary"><Sparkles size={17} /><span>{session.layout}-photo {session.theme} strip - {events.find(event => event.id === session.event)?.label} moment</span></div></section></Shell>
}

export default App
