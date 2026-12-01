import { useCallback, useEffect, useRef, useState } from 'react'

export type SoundEffect = 'click' | 'hover' | 'power-up' | 'one-up' | 'meow' | 'whir' | 'fanfare'

const storageKey = 'system-disturber:sfx:v1'

function readSoundPreference() {
  try {
    return window.localStorage.getItem(storageKey) === 'on'
  } catch (error) {
    console.error('Unable to read the sound preference.', error)
    return false
  }
}

export function useAudio() {
  const [enabled, setEnabled] = useState(readSoundPreference)
  const contextRef = useRef<AudioContext | null>(null)

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, enabled ? 'on' : 'off')
    } catch (error) {
      console.error('Unable to save the sound preference.', error)
    }
  }, [enabled])

  useEffect(
    () => () => {
      if (contextRef.current) void contextRef.current.close()
    },
    [],
  )

  const playTone = useCallback(
    (frequency: number, duration: number, type: OscillatorType = 'square', volume = 0.045, slideTo?: number) => {
      if (!enabled || typeof window.AudioContext === 'undefined') return

      const context = (contextRef.current ??= new window.AudioContext())
      if (context.state === 'suspended') {
        void context.resume().catch((error: unknown) => {
          console.error('Unable to resume the audio context.', error)
        })
      }

      const oscillator = context.createOscillator()
      const gain = context.createGain()
      const now = context.currentTime
      oscillator.type = type
      oscillator.frequency.setValueAtTime(frequency, now)
      if (slideTo) oscillator.frequency.exponentialRampToValueAtTime(slideTo, now + duration)
      gain.gain.setValueAtTime(volume, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration)
      oscillator.connect(gain)
      gain.connect(context.destination)
      oscillator.start(now)
      oscillator.stop(now + duration)
    },
    [enabled],
  )

  const play = useCallback(
    (effect: SoundEffect) => {
      const sequence = (notes: number[], duration: number, gap: number, type: OscillatorType = 'square') => {
        notes.forEach((note, index) => {
          window.setTimeout(() => playTone(note, duration, type), gap * index)
        })
      }

      switch (effect) {
        case 'click':
          playTone(220, 0.07, 'square', 0.05, 440)
          break
        case 'hover':
          playTone(880, 0.05, 'sine', 0.025, 1320)
          break
        case 'power-up':
          sequence([440, 554, 659, 880], 0.09, 55)
          break
        case 'one-up':
          sequence([659, 784, 1318, 1046, 1174, 1567], 0.08, 65)
          break
        case 'meow':
          playTone(700, 0.14, 'triangle', 0.05, 1100)
          window.setTimeout(() => playTone(1100, 0.16, 'triangle', 0.05, 520), 120)
          break
        case 'whir':
          playTone(180, 0.35, 'sawtooth', 0.035, 520)
          break
        case 'fanfare':
          sequence([523, 659, 784, 1046, 784, 1046], 0.12, 90)
          break
      }
    },
    [playTone],
  )

  const toggle = useCallback(() => setEnabled((current) => !current), [])

  return { enabled, play, toggle }
}
