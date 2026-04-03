import React, { useState } from 'react'

function Icon({ type }) {
  const icons = {
    explanation: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    cause: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    fix: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      </svg>
    ),
    prevent: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4v2m0 -6a9 9 0 110 18 9 9 0 010-18zm0 2a7 7 0 100 14 7 7 0 000-14z" />
      </svg>
    ),
  }
  return icons[type] || icons.explanation
}

export function OutputCard({ title, content, type, language }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(
      typeof content === 'string' ? content : JSON.stringify(content, null, 2)
    )
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const renderContent = () => {
    if (Array.isArray(content)) {
      return (
        <ul className="space-y-2">
          {content.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="text-gray-500 font-mono text-sm min-w-fit">{idx + 1}.</span>
              <span className="text-gray-200">{item}</span>
            </li>
          ))}
        </ul>
      )
    }

    if (typeof content === 'string') {
      const codeBlockRegex = /```(\w+)?\n([\s\S]*?)```/g
      const parts = []
      let lastIndex = 0

      const matches = [...content.matchAll(codeBlockRegex)]

      matches.forEach((match, idx) => {
        if (match.index > lastIndex) {
          parts.push({
            type: 'text',
            value: content.slice(lastIndex, match.index),
          })
        }
        parts.push({
          type: 'code',
          language: match[1] || 'plaintext',
          value: match[2],
        })
        lastIndex = match.index + match[0].length
      })

      if (lastIndex < content.length) {
        parts.push({
          type: 'text',
          value: content.slice(lastIndex),
        })
      }

      if (parts.length === 0) {
        parts.push({ type: 'text', value: content })
      }

      return (
        <div className="space-y-3">
          {parts.map((part, idx) =>
            part.type === 'code' ? (
              <pre key={idx} className="bg-gray-950 border border-gray-700 rounded-lg p-4 overflow-x-auto">
                <code className="text-sm text-gray-300">{part.value}</code>
              </pre>
            ) : (
              <p key={idx} className="text-gray-200 leading-relaxed whitespace-pre-wrap">
                {part.value}
              </p>
            )
          )}
        </div>
      )
    }

    return <p className="text-gray-200">{String(content)}</p>
  }

  return (
    <div className="glass p-6 sm:p-8 rounded-2xl group">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <div className="flex items-center gap-3">
          <div className="text-gray-400 group-hover:text-gray-300 transition-colors">
            <Icon type={type} />
          </div>
          <h3 className="text-xl sm:text-2xl font-semibold text-white">{title}</h3>
          {language && language !== 'unknown' && (
            <span className="ml-auto sm:ml-4 px-3 py-1 bg-gray-700/50 text-gray-300 text-xs rounded-full font-mono">
              {language}
            </span>
          )}
        </div>
        <button
          onClick={handleCopy}
          className="ml-2 p-2 text-gray-500 hover:text-gray-300 transition-colors"
          title="Copy to clipboard"
        >
          {copied ? (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          )}
        </button>
      </div>
      <div className="text-gray-300 space-y-2">
        {renderContent()}
      </div>
    </div>
  )
}
