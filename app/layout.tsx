import type React from "react"
import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { CapabilityProvider } from "@/contexts/capability-context"
import { ToastProvider } from "@/components/ui/custom-toast"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
})

export const metadata: Metadata = {
  title: "Persuit App",
  description: "Legal operations platform with capability-based access control",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}>
      <body className="font-sans">
        <CapabilityProvider>
          <ToastProvider>{children}</ToastProvider>
        </CapabilityProvider>
      </body>
    </html>
  )
}
