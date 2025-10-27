"use client"

import { SharedLayout } from "@/components/shared-navigation"
import Image from "next/image"

export default function QBRsPage() {
  return (
    <SharedLayout>
      <div className="w-full h-full min-h-screen">
        <Image
          src="/images/business-review.png"
          alt="Business Review"
          width={1920}
          height={1080}
          className="w-full h-auto object-contain"
        />
      </div>
      {/* </CHANGE> */}
    </SharedLayout>
  )
}
