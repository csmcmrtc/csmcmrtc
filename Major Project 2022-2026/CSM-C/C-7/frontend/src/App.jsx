import { useState, useCallback } from 'react'
import WebcamCapture from './components/WebcamCapture'
import ResultsPanel from './components/ResultsPanel'
import HistorySidebar from './components/HistorySidebar'
import './index.css'

const API_URL = 'http://localhost:8000'

function App() {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('scene-history') || '[]')
    } catch {
      return []
    }
  })

  const handleDescribe = useCallback(async (imageBlob) => {
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const formData = new FormData()
      formData.append('image', imageBlob, 'capture.jpg')

      const response = await fetch(`${API_URL}/api/describe`, {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`)
      }

      const data = await response.json()
      setResult(data)

      // Add to history
      const entry = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        caption: data.caption,
        description: data.description,
        audio: data.audio,
      }
      setHistory(prev => {
        const updated = [entry, ...prev].slice(0, 50) // keep last 50
        localStorage.setItem('scene-history', JSON.stringify(updated))
        return updated
      })
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [])

  const handleHistorySelect = useCallback((entry) => {
    setResult({
      caption: entry.caption,
      description: entry.description,
      audio: entry.audio,
    })
    setError(null)
  }, [])

  const handleClearHistory = useCallback(() => {
    setHistory([])
    localStorage.removeItem('scene-history')
  }, [])

  return (
    <div className="app">
      <div className="main-content">
        {/* Header */}
        <header className="header">
          <div className="header-brand">
            <div className="header-icon" aria-hidden="true">👁️</div>
            <div>
              <h1>AI Scene Describer</h1>
              <p>Assistive vision for the visually impaired</p>
            </div>
          </div>
          <div className="header-status" role="status">
            <span className="status-dot" aria-hidden="true"></span>
            {loading ? 'Analyzing…' : 'Ready'}
          </div>
        </header>

        {/* Main Area */}
        <div className="capture-area">
          <WebcamCapture onCapture={handleDescribe} loading={loading} />
          <ResultsPanel result={result} loading={loading} error={error} />
        </div>
      </div>

      {/* Sidebar */}
      <HistorySidebar
        history={history}
        onSelect={handleHistorySelect}
        onClear={handleClearHistory}
      />
    </div>
  )
}

export default App
