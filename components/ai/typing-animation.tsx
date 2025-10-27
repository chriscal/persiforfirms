"use client"

import type React from "react"

import { useEffect, useState } from "react"

interface TypingAnimationProps {
  text?: string
  children?: React.ReactNode
  speed?: number
  onComplete?: () => void
  className?: string
}

export function TypingAnimation({ text, children, speed = 30, onComplete, className }: TypingAnimationProps) {
  const textToType = text || (typeof children === "string" ? children : "")
  const [displayedText, setDisplayedText] = useState("")
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    setDisplayedText("")
    setCurrentIndex(0)
  }, [textToType])

  useEffect(() => {
    if (!textToType || currentIndex >= textToType.length) {
      if (currentIndex > 0 && onComplete) {
        onComplete()
      }
      return
    }

    const timeout = setTimeout(() => {
      setDisplayedText((prev) => prev + textToType[currentIndex])
      setCurrentIndex((prev) => prev + 1)
    }, speed)

    return () => clearTimeout(timeout)
  }, [currentIndex, textToType, speed, onComplete])

  return <span className={className}>{displayedText}</span>
}
