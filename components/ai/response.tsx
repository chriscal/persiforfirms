"use client"

import type React from "react"
import { useState } from "react"
import { useCustomToast } from "@/components/ui/custom-toast"
import Image from "next/image"
import { TypingAnimation } from "./typing-animation"
import { FeedbackDialog } from "./feedback-dialog"

interface ResponseProps {
  children: React.ReactNode
  from?: "user" | "assistant"
}

export function Response({ children, from }: ResponseProps) {
  const [feedback, setFeedback] = useState<"up" | "down" | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const { showToast } = useCustomToast()

  const handleFeedback = (type: "up" | "down") => {
    setFeedback(type)
    if (type === "up") {
      showToast({
        title: "Feedback Submitted",
        variant: "success",
        duration: 3000,
      })
    } else {
      setDialogOpen(true)
    }
  }

  const handleCopy = () => {
    const textContent = typeof children === "string" ? children : ""
    navigator.clipboard.writeText(textContent)
    showToast({
      title: "Copied to clipboard",
      description: "The response has been copied.",
      variant: "default",
      duration: 2000,
    })
  }

  const handleFeedbackSubmit = (feedbackData: { reasons: string[]; details: string }) => {
    showToast({
      title: "Feedback Submitted",
      variant: "success",
      duration: 3000,
    })
  }

  return (
    <div className="space-y-3">
      {from === "assistant" ? (
        <TypingAnimation className="text-sm leading-relaxed whitespace-pre-wrap">
          {typeof children === "string" ? children : ""}
        </TypingAnimation>
      ) : (
        <p className="text-sm leading-relaxed whitespace-pre-wrap">{children}</p>
      )}
      {from === "assistant" && (
        <>
          <div className="flex items-center gap-2 pt-2 relative z-10">
            <button
              onClick={() => handleFeedback("up")}
              className="p-1.5 rounded hover:bg-neutral-100 transition-colors cursor-pointer pointer-events-auto"
              title="Good response"
            >
              <Image src="/icons/thumbsup.svg" alt="Thumbs up" width={26} height={26} className="pointer-events-none" />
            </button>
            <button
              onClick={() => handleFeedback("down")}
              className="p-1.5 rounded hover:bg-neutral-100 transition-colors cursor-pointer pointer-events-auto"
              title="Bad response"
            >
              <Image
                src="/icons/thumbsdown.svg"
                alt="Thumbs down"
                width={26}
                height={26}
                className="pointer-events-none"
              />
            </button>
            <button
              onClick={handleCopy}
              className="p-1.5 rounded hover:bg-neutral-100 transition-colors cursor-pointer pointer-events-auto"
              title="Copy response"
            >
              <Image src="/icons/copy.svg" alt="Copy" width={26} height={26} className="pointer-events-none" />
            </button>
          </div>

          <FeedbackDialog open={dialogOpen} onOpenChange={setDialogOpen} onSubmit={handleFeedbackSubmit} />
        </>
      )}
    </div>
  )
}
