"use client"

import { SharedLayout } from "@/components/shared-navigation"
import Image from "next/image"

export default function PanelManagementPage() {
  return (
    <SharedLayout>
      <div className="w-full h-full min-h-screen">
        <Image
          src="/images/panel-management.png"
          alt="Panel Management"
          width={1920}
          height={1080}
          className="w-full h-auto object-contain"
        />
      </div>
      {/* </CHANGE> */}
    </SharedLayout>
  )
}
