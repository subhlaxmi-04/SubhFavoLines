import { useState, useRef, useEffect } from 'react'
import { Play, Pause, Volume2, Music } from 'lucide-react'

export default function AmbientPlayer() {
  const [selectedSound, setSelectedSound] = useState('calmpiano')
  const [isPlaying, setIsPlaying] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [volume, setVolume] = useState(0.3)
  const audioRef = useRef(null)

  const soundscapes = {
    calmpiano: '/audio/calmpiano.mp3',
    mysteryunfold: '/audio/mysteryunfold.mp3',
    rain: '/audio/rain.mp3',
    'rain-thunder': '/audio/rain-thunder.mp3',
    wind: '/audio/wind.mp3'
  }

  // Sync audio source when sound changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.src = soundscapes[selectedSound]
      
      if (isPlaying) {
        audioRef.current.play().catch(err => {
          console.error('Error playing audio:', err)
          setIsPlaying(false)
        })
      } else {
        audioRef.current.pause()
      }
    }
  }, [selectedSound])

  // Update volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
  }, [volume])

  const togglePlay = async () => {
    if (!audioRef.current) return

    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(false)
    } else {
      try {
        await audioRef.current.play()
        setIsPlaying(true)
      } catch (err) {
        console.error('Audio playback error:', err)
        setIsPlaying(false)
      }
    }
  }

  const handleSoundChange = (e) => {
    const newSound = e.target.value
    setSelectedSound(newSound)
  }

  const handleVolumeChange = (e) => {
    setVolume(parseFloat(e.target.value))
  }

  return (
    <>
      <audio ref={audioRef} loop crossOrigin="anonymous" />
      
      <div className="fixed top-4 right-6 z-[9999] flex flex-col items-end gap-2">
        {/* Music Icon Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`flex items-center justify-center w-12 h-12 bg-slate-900/80 backdrop-blur-xl border border-white/20 text-white p-3 rounded-full shadow-2xl hover:bg-slate-800 transition-all ${
            isPlaying ? 'ring-2 ring-purple-400/50 animate-pulse' : ''
          }`}
          title={isOpen ? 'Hide player' : 'Show player'}
        >
          <Music className="w-5 h-5" />
        </button>

        {/* Collapsible Player Panel */}
        {isOpen && (
          <div className="bg-slate-900/95 backdrop-blur-2xl border border-white/20 p-4 rounded-2xl shadow-2xl flex flex-col gap-3 text-white w-64">
            {/* Play/Pause Button */}
            <button
              onClick={togglePlay}
              className="flex items-center justify-center w-full gap-2 bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 rounded-lg transition"
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-4 h-4" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  Play
                </>
              )}
            </button>

            {/* Sound Selector */}
            <select
              value={selectedSound}
              onChange={handleSoundChange}
              className="w-full bg-slate-800 text-white border border-white/20 rounded-lg px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-purple-500 cursor-pointer"
            >
              <option value="calmpiano" style={{ backgroundColor: '#1f2937', color: 'white' }}>Calm Piano 🎹</option>
              <option value="mysteryunfold" style={{ backgroundColor: '#1f2937', color: 'white' }}>Mystery Unfold 🔍</option>
              <option value="rain" style={{ backgroundColor: '#1f2937', color: 'white' }}>Soft Rain 🌧️</option>
              <option value="rain-thunder" style={{ backgroundColor: '#1f2937', color: 'white' }}>Rain & Thunder 🌩️</option>
              <option value="wind" style={{ backgroundColor: '#1f2937', color: 'white' }}>Whistling Wind 🌬️</option>
            </select>

            {/* Volume Control */}
            <div className="flex items-center gap-2">
              <Volume2 className="w-4 h-4 text-white/70 flex-shrink-0" />
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={handleVolumeChange}
                className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
            </div>

            {/* Volume Display */}
            <p className="text-xs text-white/70 text-center">{Math.round(volume * 100)}% Volume</p>
          </div>
        )}
      </div>
    </>
  )
}
