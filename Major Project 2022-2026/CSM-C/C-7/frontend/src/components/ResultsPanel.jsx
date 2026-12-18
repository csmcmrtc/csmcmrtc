import { useRef, useState, useEffect } from 'react'

export default function ResultsPanel({ result, loading, error }) {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  // Reset playing state when result changes
  useEffect(() => {
    if (result?.audio && audioRef.current) {
      audioRef.current.play()
      setPlaying(true)
    } else {
      setPlaying(false)
    }
  }, [result])

  const toggleAudio = () => {
    if (!audioRef.current) return
    if (playing) {
      audioRef.current.pause()
      setPlaying(false)
    } else {
      audioRef.current.play()
      setPlaying(true)
    }
  }

  // Loading state
  if (loading) {
    return (
      <section className="results-section" aria-label="Analysis results">
        <div className="glass-card loading-container" role="status" aria-live="polite">
          <div className="loading-spinner" aria-hidden="true"></div>
          <p className="loading-text">Analyzing your image…</p>
          <div className="loading-steps">
            <LoadingStep label="Generating caption (BLIP)" status="active" />
            <LoadingStep label="Enhancing with AI (Gemini)" status="pending" />
            <LoadingStep label="Generating audio (TTS)" status="pending" />
          </div>
        </div>
      </section>
    )
  }

  // Error state
  if (error) {
    return (
      <section className="results-section" aria-label="Analysis results">
        <div className="glass-card">
          <div className="error-banner" role="alert">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
            </svg>
            <span>{error}</span>
          </div>
        </div>
      </section>
    )
  }

  // No result yet
  if (!result) {
    return (
      <section className="results-section" aria-label="Analysis results">
        <div className="glass-card results-placeholder">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
          </svg>
          <h3>Ready to Describe</h3>
          <p>Capture an image or upload a photo to get an AI-powered scene description with audio</p>
        </div>
      </section>
    )
  }

  // Results
  return (
    <section className="results-section" aria-label="Analysis results">
      <div className="glass-card" aria-live="polite">
        {/* Caption */}
        <div className="result-item result-caption">
          <div className="result-label">
            <span className="dot blue" aria-hidden="true"></span>
            BLIP Caption
          </div>
          <p className="result-text">"{result.caption}"</p>
        </div>

        <div className="result-divider" aria-hidden="true"></div>

        {/* Enhanced Description */}
        <div className="result-item">
          <div className="result-label">
            <span className="dot purple" aria-hidden="true"></span>
            AI Enhanced Description
          </div>
          <p className="result-text">{result.description}</p>
        </div>

        <div className="result-divider" aria-hidden="true"></div>

        {/* Audio Player */}
        <div className="result-item">
          <div className="result-label">
            <span className="dot cyan" aria-hidden="true"></span>
            Audio Narration
          </div>
          <div className="audio-player">
            <button
              className="btn-play"
              onClick={toggleAudio}
              aria-label={playing ? 'Pause audio' : 'Play audio'}
            >
              {playing ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M6.75 5.25a.75.75 0 0 1 .75-.75H9a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H7.5a.75.75 0 0 1-.75-.75V5.25Zm7.5 0A.75.75 0 0 1 15 4.5h1.5a.75.75 0 0 1 .75.75v13.5a.75.75 0 0 1-.75.75H15a.75.75 0 0 1-.75-.75V5.25Z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clipRule="evenodd" />
                </svg>
              )}
            </button>
            <div className="audio-info">
              <div className="audio-label">{playing ? 'Playing…' : 'Listen to description'}</div>
              <div className="audio-sub">AI-generated narration</div>
            </div>
          </div>
          {result.audio && (
            <audio
              ref={audioRef}
              src={`data:audio/mp3;base64,${result.audio}`}
              onEnded={() => setPlaying(false)}
            />
          )}
        </div>
      </div>
    </section>
  )
}

function LoadingStep({ label, status }) {
  return (
    <div className={`loading-step ${status}`}>
      <div className="loading-step-icon">
        {status === 'done' ? '✓' : status === 'active' ? '…' : '·'}
      </div>
      <span>{label}</span>
    </div>
  )
}
