import React from 'react'

export function InputSection({ value, onChange, onSubmit, isLoading }) {
  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit()
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="space-y-4">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Paste your error, stack trace, or code snippet..."
          disabled={isLoading}
          className="w-full h-40 sm:h-48 p-5 glass text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-opacity-50 rounded-2xl resize-none"
        />
        <button
          type="submit"
          disabled={isLoading || !value.trim()}
          className="w-full sm:w-48 px-6 py-3 bg-gradient-to-r from-gray-700 to-gray-800 text-white font-semibold rounded-xl hover:from-gray-600 hover:to-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-xl"
        >
          {isLoading ? 'Analyzing...' : 'Analyze Error'}
        </button>
      </div>
    </form>
  )
}
