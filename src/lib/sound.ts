import { useSyncExternalStore } from 'react'

/**
 * Tiny interface sounds, synthesized with the Web Audio API: no audio files.
 * Off until the visitor turns them on; the choice is remembered on this device.
 */
type Sound = 'tick' | 'hover' | 'open' | 'close' | 'on'

const KEY = 'interface-sounds'
const listeners = new Set<() => void>()
let enabled = read()
let context: AudioContext | undefined
let lastHover = 0

function read(): boolean {
  try {
    return window.localStorage.getItem(KEY) === 'on'
  } catch {
    return false
  }
}

function audio(): AudioContext | undefined {
  if (!context && 'AudioContext' in window) context = new AudioContext()
  if (context?.state === 'suspended') void context.resume()
  return context
}

/** One short blip that slides from one pitch to another. */
function blip(from: number, to: number, seconds: number, volume: number, delay = 0) {
  const ctx = audio()
  if (!ctx) return
  const start = ctx.currentTime + delay
  const oscillator = ctx.createOscillator()
  const gain = ctx.createGain()
  oscillator.type = 'triangle'
  oscillator.frequency.setValueAtTime(from, start)
  oscillator.frequency.exponentialRampToValueAtTime(to, start + seconds)
  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.002)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + seconds)
  oscillator.connect(gain).connect(ctx.destination)
  oscillator.start(start)
  oscillator.stop(start + seconds + 0.02)
}

export function play(sound: Sound) {
  if (!enabled) return
  switch (sound) {
    case 'hover': {
      const now = performance.now()
      if (now - lastHover < 60) return
      lastHover = now
      return blip(3400, 2900, 0.014, 0.012)
    }
    case 'tick':
      return blip(1900, 900, 0.03, 0.05)
    case 'open':
      blip(700, 1050, 0.05, 0.035)
      return blip(1400, 1750, 0.04, 0.022, 0.045)
    case 'close':
      return blip(1050, 620, 0.06, 0.032)
    case 'on':
      blip(900, 1200, 0.05, 0.04)
      return blip(1500, 1900, 0.06, 0.03, 0.07)
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export const useSoundEnabled = () => useSyncExternalStore(subscribe, () => enabled)

export function toggleSound() {
  enabled = !enabled
  try {
    window.localStorage.setItem(KEY, enabled ? 'on' : 'off')
  } catch {
    // Private windows can refuse storage; the switch still works for this visit.
  }
  listeners.forEach((listener) => listener())
  play('on')
}

/** One pair of listeners for the whole page: links and buttons tick, and whisper on hover. */
export function connectSounds(): () => void {
  const control = (event: Event) => (event.target instanceof Element ? event.target.closest('a, button') : null)

  const onClick = (event: MouseEvent) => {
    const element = control(event)
    if (element && !element.hasAttribute('data-silent')) play('tick')
  }
  const onOver = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return
    const element = control(event)
    const from = event.relatedTarget
    if (element && !(from instanceof Node && element.contains(from))) play('hover')
  }

  document.addEventListener('click', onClick, true)
  document.addEventListener('pointerover', onOver)
  return () => {
    document.removeEventListener('click', onClick, true)
    document.removeEventListener('pointerover', onOver)
  }
}
