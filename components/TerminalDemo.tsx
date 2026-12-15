'use client'

import { useEffect, useState, useRef, useCallback } from 'react'
import { TERMINAL_OUTPUT } from './terminalDemoOutput'

type LineType = 'command' | 'success' | 'info' | 'header' | 'data' | 'result' | 'blank'

function lineType(text: string, index: number): LineType {
  if (index === 0) return 'command'
  if (text.trim() === '') return 'blank'
  if (text.startsWith('[OK] Peak')) return 'result'
  if (text.startsWith('[OK]')) return 'success'
  if (text.startsWith('[INFO]')) return 'info'
  if (/^[=-]+$/.test(text.trim()) || /PISTON - |RPM {2}/.test(text)) return 'header'
  return 'data'
}

const DEMO_LINES = TERMINAL_OUTPUT.split('\n').map((text, i) => ({
  text,
  type: lineType(text, i),
  delay: i === 0 ? 800 : 60,
}))

const colorMap: Record<string, string> = {
  command: 'text-accent-tertiary',
  success: 'text-green-400',
  info: 'text-text-tertiary',
  header: 'text-text-secondary',
  data: 'text-text-primary',
  result: 'text-cyan',
  blank: '',
}

export default function TerminalDemo(): React.ReactElement {
  const [lines, setLines] = useState<typeof DEMO_LINES>([])
  const [isTyping, setIsTyping] = useState(false)
  const [hasStarted, setHasStarted] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  const runDemo = useCallback(() => {
    setLines([])
    setIsTyping(true)
    setHasStarted(true)
    let i = 0

    const addLine = () => {
      if (i >= DEMO_LINES.length) {
        setIsTyping(false)
        return
      }
      setLines((prev) => [...prev, DEMO_LINES[i]])
      i++
      timeoutRef.current = setTimeout(addLine, DEMO_LINES[i - 1].delay)
    }

    timeoutRef.current = setTimeout(addLine, 500)
  }, [])

  // Auto-start when visible
  useEffect(() => {
    if (hasStarted) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          runDemo()
        }
      },
      { threshold: 0.3 }
    )
    const el = containerRef.current
    if (el) observer.observe(el)
    return () => {
      if (el) observer.unobserve(el)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [hasStarted, runDemo])

  // Auto-scroll
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight
    }
  }, [lines])

  return (
    <div className="border-2 border-dashed border-border hover:border-accent-primary transition-colors bg-background-secondary overflow-hidden">
      {/* Title bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-black border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/60" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
          <div className="w-3 h-3 rounded-full bg-green-500/60" />
        </div>
        <span className="font-mono text-xs text-text-tertiary">piston — simulation</span>
        <button
          onClick={runDemo}
          className="font-mono text-xs text-text-tertiary hover:text-accent-primary transition-colors"
          aria-label="Replay demo"
        >
          ↻ replay
        </button>
      </div>

      {/* Terminal content */}
      <div
        ref={containerRef}
        className="p-4 font-mono text-sm h-80 overflow-y-auto bg-black"
        role="log"
        aria-label="Terminal simulation demo"
      >
        {lines.map((line, i) => (
          <div key={i} className={`${colorMap[line.type]} leading-relaxed whitespace-pre`}>
            {line.text || '\u00A0'}
          </div>
        ))}
        {isTyping && <span className="inline-block w-2 h-4 bg-accent-primary animate-pulse" />}
        {!isTyping && hasStarted && (
          <div className="text-text-tertiary mt-2">
            $ <span className="inline-block w-2 h-4 bg-text-tertiary animate-pulse" />
          </div>
        )}
      </div>
    </div>
  )
}
