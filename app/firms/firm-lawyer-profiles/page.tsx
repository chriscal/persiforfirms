"use client"

import { SharedLayout } from "@/components/shared-navigation"
import Image from "next/image"

export default function FirmLawyerProfilesPage() {
  return (
    <SharedLayout>
      <div className="w-full h-full min-h-screen">
        <Image
          src="/images/firm-profiles.png"
          alt="Firm Profiles"
          width={1920}
          height={1080}
          className="w-full h-auto object-contain"
        />
      </div>
      {/* </CHANGE> */}
    </SharedLayout>
  )
}
