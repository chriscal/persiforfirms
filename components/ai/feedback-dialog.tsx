"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

interface FeedbackDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (feedback: { reasons: string[]; details: string }) => void
}

const feedbackReasons = ["Inaccurate analysis", "Missing context", "Unclear response", "Not helpful", "Other"]

export function FeedbackDialog({ open, onOpenChange, onSubmit }: FeedbackDialogProps) {
  const [selectedReasons, setSelectedReasons] = useState<string[]>([])
  const [details, setDetails] = useState("")

  const toggleReason = (reason: string) => {
    setSelectedReasons((prev) => (prev.includes(reason) ? prev.filter((r) => r !== reason) : [...prev, reason]))
  }

  const handleSubmit = () => {
    onSubmit({ reasons: selectedReasons, details })
    setSelectedReasons([])
    setDetails("")
    onOpenChange(false)
  }

  const handleCancel = () => {
    setSelectedReasons([])
    setDetails("")
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[463px] max-w-[463px] bg-white rounded shadow-[0_8px_20px_12px_rgba(0,0,0,0.16)] p-6">
        <DialogHeader>
          <DialogTitle className="text-left text-base font-semibold text-[#000000]">
            Help Persi improve (optional)
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Chips */}
          <div className="flex flex-wrap gap-2">
            {feedbackReasons.map((reason) => (
              <button
                key={reason}
                onClick={() => toggleReason(reason)}
                className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                  selectedReasons.includes(reason)
                    ? "bg-[#4B585C] text-white border border-[#4B585C]"
                    : "bg-white text-[#4B585C] border border-[#4B585C] hover:bg-neutral-50"
                }`}
              >
                {reason}
              </button>
            ))}
          </div>

          {/* Textarea */}
          <Textarea
            placeholder="Tell us more about your experience with Persi's response"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            className="min-h-[100px] resize-none border-neutral-300 focus:border-[#1B657D] focus:ring-[#1B657D]"
          />
        </div>

        <DialogFooter className="flex flex-row justify-end gap-3 mt-4">
          <Button
            variant="outline"
            onClick={handleCancel}
            className="border-[#1B657D] text-[#1B657D] hover:bg-teal-50 bg-transparent"
          >
            Cancel
          </Button>
          <Button onClick={handleSubmit} className="bg-[#1B657D] text-white hover:bg-[#164d5f]">
            Submit
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
