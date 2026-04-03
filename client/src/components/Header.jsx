import React from 'react'

export function Header() {
  return (
    <header className="border-b border-gray-700/30 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
            TraceIQ
          </h1>
          <p className="text-gray-400 text-lg">Understand Errors. Fix Faster.</p>
        </div>
      </div>
    </header>
  )
}
