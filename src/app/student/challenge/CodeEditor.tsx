'use client'

import { useState, useRef, useEffect } from 'react'

interface CodeEditorProps {
  value: string
  onChange: (value: string) => void
  language?: string
}

export default function CodeEditor({ value, onChange, language = 'javascript' }: CodeEditorProps) {
  const [lineCount, setLineCount] = useState(1)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const preRef = useRef<HTMLPreElement>(null)

  useEffect(() => {
    const lines = value.split('\n').length
    setLineCount(lines > 0 ? lines : 1)
  }, [value])

  const handleScroll = (e: React.UIEvent<HTMLTextAreaElement>) => {
    if (preRef.current) {
      preRef.current.scrollTop = e.currentTarget.scrollTop
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault()
      const start = e.currentTarget.selectionStart
      const end = e.currentTarget.selectionEnd
      const newValue = value.substring(0, start) + '  ' + value.substring(end)
      onChange(newValue)
      
      // Reset cursor position
      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 2
        }
      }, 0)
    }
  }

  return (
    <div className="relative group rounded-xl border border-[#40485d]/30 bg-[#060e20] overflow-hidden font-mono text-sm leading-relaxed shadow-2xl transition-all focus-within:border-[#69daff]/50">
      {/* Editor Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#0f1930] border-b border-[#40485d]/20">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]"></div>
          </div>
          <span className="ml-3 text-[10px] text-[#6d758c] font-bold uppercase tracking-widest">{language} editor</span>
        </div>
        <div className="text-[10px] text-[#4ade80] font-bold">● Live</div>
      </div>

      <div className="flex relative min-h-[300px] max-h-[500px]">
        {/* Line Numbers */}
        <div className="w-12 bg-[#091328] border-r border-[#40485d]/10 py-4 text-right pr-3 select-none text-[#40485d] font-bold shrink-0">
          {Array.from({ length: Math.max(lineCount, 15) }).map((_, i) => (
            <div key={i} className="h-6 leading-6">{i + 1}</div>
          ))}
        </div>

        {/* Text Area */}
        <div className="flex-1 relative overflow-hidden">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onScroll={handleScroll}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            className="w-full h-full bg-transparent p-4 outline-none text-[#dee5ff] z-10 relative resize-none whitespace-pre caret-[#69daff]"
            style={{ lineHeight: '1.5rem', background: 'transparent' }}
            placeholder="// اكتب الكود الخاص بك هنا..."
          />
          {/* Subtle line highlighting could go here if needed */}
        </div>
      </div>

      {/* Footer / Stats */}
      <div className="px-4 py-1.5 bg-[#091328] border-t border-[#40485d]/10 flex items-center justify-end gap-4">
        <div className="text-[10px] text-[#6d758c]">
          Characters: <span className="text-[#dee5ff]">{value.length}</span>
        </div>
        <div className="text-[10px] text-[#6d758c]">
          Lines: <span className="text-[#dee5ff]">{lineCount}</span>
        </div>
      </div>
    </div>
  )
}
