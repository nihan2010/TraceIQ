import React, { useState, useEffect } from 'react'
import { Header } from './components/Header'
import { InputSection } from './components/InputSection'
import { LoadingState } from './components/LoadingState'
import { OutputCard } from './components/OutputCard'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export default function App() {
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [history, setHistory] = useState([])

  // Load history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('traceiq_history')
    if (saved) {
      try {
        setHistory(JSON.parse(saved))
      } catch {
        console.error('Failed to load history')
      }
    }
  }, [])

  // Save history to localStorage
  useEffect(() => {
    if (history.length > 0) {
      localStorage.setItem('traceiq_history', JSON.stringify(history.slice(0, 50)))
    }
  }, [history])

  const handleAnalyze = async () => {
    if (!input.trim()) return

    setIsLoading(true)
    setError(null)
    setResult(null)

    try {
      const response = await fetch(`${API_URL}/analyze`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ error: input }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to analyze error')
      }

      const data = await response.json()
      setResult(data.data)

      // Add to history
      setHistory([
        {
          input: input.slice(0, 100),
          result: data.data,
          timestamp: new Date().toISOString(),
        },
        ...history,
      ])
    } catch (err) {
      console.error('Error:', err)
      setError(err.message || 'An error occurred during analysis')
    } finally {
      setIsLoading(false)
    }
  }

  const handleHistoryItem = (item) => {
    setInput(item.input)
    setResult(item.result)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <InputSection
          value={input}
          onChange={setInput}
          onSubmit={handleAnalyze}
          isLoading={isLoading}
        />

        {isLoading && <LoadingState />}

        {error && (
          <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="glass p-6 rounded-2xl border-l-4 border-red-500 bg-red-500/10">
              <p className="text-red-300 font-medium">Error</p>
              <p className="text-red-200 text-sm mt-2">{error}</p>
            </div>
          </div>
        )}

        {result && !isLoading && (
          <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="space-y-6 mb-12">
              <OutputCard
                title="Simple Explanation"
                content={result.explanation}
                type="explanation"
              />
              <OutputCard
                title="Root Cause"
                content={result.rootCause}
                type="cause"
              />
              <OutputCard
                title="Step-by-step Fix"
                content={result.fixSteps}
                type="fix"
              />
              <OutputCard
                title="Prevention Tips"
                content={result.prevention}
                type="prevent"
              />
            </div>

            {/* Clear & New Analysis Button */}
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => {
                  setInput('')
                  setResult(null)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className="px-6 py-3 glass hover:bg-gray-700/30 text-white rounded-xl transition-all duration-300"
              >
                New Analysis
              </button>
            </div>
          </div>
        )}

        {/* History Section */}
        {history.length > 0 && !result && (
          <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h2 className="text-2xl font-bold text-white mb-6">Recent Analyses</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {history.slice(0, 6).map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleHistoryItem(item)}
                  className="glass p-4 rounded-xl text-left hover:bg-gray-700/30 transition-all duration-300 group"
                >
                  <p className="text-gray-400 text-xs mb-2">
                    {new Date(item.timestamp).toLocaleDateString()} -{' '}
                    {new Date(item.timestamp).toLocaleTimeString()}
                  </p>
                  <p className="text-white text-sm line-clamp-2 group-hover:text-gray-100">
                    {item.input}...
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-700/30 backdrop-blur-md py-8 mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-500 text-sm">
            TraceIQ • AI-Powered Debugging Assistant
          </p>
        </div>
      </footer>
    </div>
  )
}
