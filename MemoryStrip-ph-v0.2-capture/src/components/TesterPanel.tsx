import { Smartphone, Tablet, Sparkles } from 'lucide-react'
import type { DeviceMode } from '../types'

type TesterPanelProps = {
  deviceMode: DeviceMode
  setDeviceMode: (mode: DeviceMode) => void
  onStart: () => void
}

export function TesterPanel({
  deviceMode,
  setDeviceMode,
  onStart,
}: TesterPanelProps) {
  return (
    <section className="screen-content">
      <p className="eyebrow">Beta Access</p>

      <h2>
        MemoryStrip
        <br />
        Tester Mode
      </h2>

      <p className="subcopy">
        Test the customer experience before launch.
      </p>

      <div className="selection-list">

        <button
          className={`selection-card ${
            deviceMode === 'phone' ? 'selected' : ''
          }`}
          onClick={() => setDeviceMode('phone')}
        >
          <span className="selection-icon">
            <Smartphone size={20} />
          </span>

          <div>
            <strong>Phone Test</strong>
            <small>Mobile tester experience</small>
          </div>
        </button>


        <button
          className={`selection-card ${
            deviceMode === 'tablet' ? 'selected' : ''
          }`}
          onClick={() => setDeviceMode('tablet')}
        >
          <span className="selection-icon">
            <Tablet size={20} />
          </span>

          <div>
            <strong>Tablet Test</strong>
            <small>Tablet booth preview</small>
          </div>
        </button>

      </div>

      <button className="primary-button" onClick={onStart}>
        <Sparkles size={18}/>
        Start Testing
      </button>

    </section>
  )
}