import React from 'react'

export function LoadingState() {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col items-center justify-center">
      <div className="relative w-16 h-16 mb-4">
        <div className="absolute inset-0 rounded-full border-4 border-gray-700"></div>
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-gray-400 animate-spin"></div>
      </div>
      <p className="text-gray-400 text-lg font-medium">Analyzing your error...</p>
      <p className="text-gray-600 text-sm mt-2">This usually takes a few seconds</p>
    </div>
  )
}
