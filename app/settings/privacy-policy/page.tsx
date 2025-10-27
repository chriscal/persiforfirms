"use client"

import { SharedLayout } from "@/components/shared-navigation"
import { useEffect } from "react"

export default function PrivacyPolicyPage() {
  useEffect(() => {
    window.open("https://www.persuit.com/privacy", "_blank")
    // Optionally redirect back to settings or show a message
    window.history.back()
  }, [])

  return (
    <SharedLayout>
      <div className="p-6 flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-gray-600 mb-4">Opening privacy policy in a new tab...</p>
          <p className="text-sm text-gray-500">
            If the page didn't open automatically,
            <a
              href="https://www.persuit.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline ml-1"
            >
              click here
            </a>
          </p>
        </div>
      </div>
    </SharedLayout>
  )
}
