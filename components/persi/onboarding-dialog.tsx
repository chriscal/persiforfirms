"use client"

import { useEffect, useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import Image from "next/image"

interface OnboardingDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function OnboardingDialog({ open, onOpenChange }: OnboardingDialogProps) {
  const [currentStep, setCurrentStep] = useState(0)

  const steps = [
    {
      title: "Meet Persi",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-10-22%20at%2012.54.48-pySCKA9vP6d5AjDyCmyZFHd22yu4bZ.png",
      content: (
        <div className="space-y-3">
          <p className="leading-relaxed">
            Your intelligent AI assistant specifically built for Outside Counsel Management. I guide you through legal
            workflows, provide strategic analysis, and ensure compliance.
          </p>
          <p className="font-semibold text-[#1B657D]">"Smarter, faster legal decisions."</p>
        </div>
      ),
    },
    {
      title: "Maximize Your Persi Experience",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-10-22%20at%2012.54.42-cmHQRSiGFbq6kk0AkFjCLACUrGQBeT.png",
      content: (
        <div className="space-y-4">
          <p className="leading-relaxed">To get the most out of our collaboration:</p>
          <ul className="space-y-2 text-sm">
            <li>
              <span className="font-semibold text-gray-900">Be Specific:</span> The more details you provide about your
              legal matter or question, the better I can assist you.
            </li>
            <li>
              <span className="font-semibold text-gray-900">Confirm Actions:</span> I'll always ask for your
              confirmation before taking actions like saving drafts or selecting proposals.
            </li>
            <li>
              <span className="font-semibold text-gray-900">Explore Features:</span> If you are unsure - ask! Don't
              hesitate to ask about what I can do.
            </li>
            <li>
              <span className="font-semibold text-gray-900">Compliance:</span> I perform best when you define your
              organizational business rules with me.
            </li>
          </ul>
        </div>
      ),
    },
    {
      title: "Safe and Secure",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-10-22%20at%2012.54.58-qcpHG6YlMsM9wVYQF39R5rQIG3p8xL.png",
      content: (
        <div className="space-y-3">
          <div>
            <p className="font-semibold text-gray-900 mb-1">Secure File Uploads</p>
            <p className="leading-relaxed text-sm">
              You can securely upload files such as matter summaries and RFP documents for contextual assistance. Persi
              will use these to provide more accurate recommendations.
            </p>
          </div>
          <div>
            <p className="font-semibold text-gray-900 mb-1">Your Data is Protected</p>
            <p className="leading-relaxed text-sm">
              Persi operates within PERSUIT's approved AI governance framework and does not train on your client data.
              Your information remains secure and confidential.
            </p>
          </div>
        </div>
      ),
    },
  ]

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleDismiss = () => {
    onOpenChange(false)
    setCurrentStep(0) // Reset for next time
  }

  // Reset step when dialog closes
  useEffect(() => {
    if (!open) {
      setCurrentStep(0)
    }
  }, [open])

  const isFirstStep = currentStep === 0
  const isLastStep = currentStep === steps.length - 1

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[463px] max-w-[463px] bg-white rounded-lg shadow-[0_8px_20px_12px_rgba(0,0,0,0.16)] p-0 overflow-hidden">
        <button
          onClick={handleDismiss}
          className="absolute top-3 right-3 z-20 rounded-md bg-white/90 hover:bg-white p-1.5 shadow-sm transition-all hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#1B657D] focus:ring-offset-2"
        >
          <X className="h-4 w-4 text-gray-700" />
          <span className="sr-only">Close</span>
        </button>

        <div className="relative w-full h-[200px] bg-gray-100">
          <Image
            src={steps[currentStep].image || "/placeholder.svg"}
            alt={steps[currentStep].title}
            fill
            className="object-cover"
          />
        </div>

        <div className="px-6 pt-4 pb-6">
          <DialogHeader className="mb-3">
            <DialogTitle className="text-left text-base font-semibold text-[#000000]">
              {steps[currentStep].title}
            </DialogTitle>
          </DialogHeader>

          <div className="text-sm text-gray-700 min-h-[120px] mb-3">{steps[currentStep].content}</div>

          <div className="flex justify-center gap-2 mb-4">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`h-2 w-2 rounded-full transition-colors ${
                  index === currentStep ? "bg-[#1B657D]" : "bg-gray-300"
                }`}
              />
            ))}
          </div>

          <DialogFooter className="flex flex-row justify-between items-center gap-3">
            <Button
              onClick={handleBack}
              variant="ghost"
              className="text-gray-600 hover:text-gray-900"
              disabled={isFirstStep}
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              Back
            </Button>

            {isLastStep ? (
              <Button onClick={handleDismiss} className="bg-[#1B657D] text-white hover:bg-[#164d5f]">
                Got it, let's get started
              </Button>
            ) : (
              <Button onClick={handleNext} className="bg-[#1B657D] text-white hover:bg-[#164d5f]">
                Next
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            )}
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export function usePersiOnboarding() {
  const [showOnboarding, setShowOnboarding] = useState(false)

  useEffect(() => {
    setShowOnboarding(true)
  }, [])

  return { showOnboarding, setShowOnboarding }
}
