import { useEffect, useRef, useState } from 'react'
import { AlertCircle, Camera, RefreshCcw } from 'lucide-react'
import { PrimaryButton } from './PrimaryButton'

export function CameraPreview({ photoCount, onFinished }: { photoCount: number; onFinished: (photos: string[]) => void }) {
  const video = useRef<HTMLVideoElement>(null)
  const [state, setState] = useState<'idle' | 'ready' | 'error' | 'countdown'>('idle')
  const [message, setMessage] = useState('')
  const [seconds, setSeconds] = useState(10)
  const [shot, setShot] = useState(1)

  const connect = async () => {
    setState('idle'); setMessage('')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false })
      if (video.current) video.current.srcObject = stream
      setState('ready')
    } catch {
      setState('error'); setMessage('Allow camera access to test the live preview. On iPad, open the app through HTTPS.')
    }
  }

  useEffect(() => () => {
    const stream = video.current?.srcObject as MediaStream | null
    stream?.getTracks().forEach(track => track.stop())
  }, [])

  const takePhoto = () => {
    const element = video.current
    if (!element) return ''
    const canvas = document.createElement('canvas')
    canvas.width = element.videoWidth; canvas.height = element.videoHeight
    const context = canvas.getContext('2d')
    context?.translate(canvas.width, 0); context?.scale(-1, 1)
    context?.drawImage(element, 0, 0, canvas.width, canvas.height)
    return canvas.toDataURL('image/jpeg', .92)
  }

  const begin = async () => {
    const photos: string[] = []
    for (let currentShot = 1; currentShot <= photoCount; currentShot += 1) {
      setShot(currentShot); setState('countdown')
      for (let number = 10; number > 0; number -= 1) {
        setSeconds(number)
        await new Promise(resolve => window.setTimeout(resolve, 1000))
      }
      await new Promise(resolve => window.setTimeout(resolve, 500))

photos.push(takePhoto())

await new Promise(resolve => window.setTimeout(resolve, 700))
      await new Promise(resolve => window.setTimeout(resolve, 700))
    }
    setState('ready'); onFinished(photos)
  }

  return <div className="camera-preview">
    <video ref={video} autoPlay playsInline muted className={state === 'ready' || state === 'countdown' ? 'visible' : ''} />
    {state !== 'ready' && state !== 'countdown' && <div className="camera-placeholder">
      {state === 'error' ? <AlertCircle size={32} /> : <Camera size={36} />}
      <strong>{state === 'error' ? 'Camera needs permission' : 'Ready when you are'}</strong>
      <p>{message || 'Connect the webcam before starting the session.'}</p>
      <PrimaryButton onClick={connect}>{state === 'error' ? <><RefreshCcw size={18} /> Try again</> : <><Camera size={18} /> Connect camera</>}</PrimaryButton>
    </div>}
    {state === 'countdown' && (
  <div className="countdown-overlay">
    <small>PHOTO {shot} OF {photoCount}</small>
    <strong>{seconds}</strong>
    <span>
      {seconds > 3 
        ? "Get ready..."
        : seconds === 3
        ? "Find your smile."
        : seconds === 2
        ? "Almost there."
        : "Hold this memory."}
    </span>
  </div>
)}
    <button className="camera-start" onClick={begin}>
  Start the memory ✨
</button>
</div>
}
