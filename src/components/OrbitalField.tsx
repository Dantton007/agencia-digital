import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { mountOrbitalField } from './orbitalScene'
import { mountHomeOrbit } from './homeOrbit'

/** Pointer tracking is attached to the whole hero, not a separate interaction box. */
export function OrbitalField({ passive = false }: { passive?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const scene = useRef<ReturnType<typeof mountOrbitalField> | null>(null)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    const el = canvas.current
    if (!el || !el.parentElement?.parentElement) return
    const engine = passive ? mountOrbitalField(el, el.parentElement.parentElement, true) : mountHomeOrbit(el, el.parentElement.parentElement)
    scene.current = engine
    return () => { engine.destroy(); scene.current = null }
  }, [passive])
  return <div className={'orbital-field'+(passive?' orbital-passive':'')}>
    <canvas ref={canvas} aria-hidden='true'/>
    {!passive && <button type='button' className='motion-toggle' aria-pressed={paused}
      onClick={() => { scene.current?.setPaused(!paused); setPaused(!paused) }}>
      {paused ? <Play size={15}/> : <Pause size={15}/>} {paused?'Retomar movimento':'Pausar movimento'}
    </button>}
  </div>
}
