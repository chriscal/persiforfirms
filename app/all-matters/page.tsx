"use client"
import { SharedLayout } from "@/components/shared-navigation"
import Image from "next/image"

export default function AllMattersPage() {
  return (
    <SharedLayout>
      <div className="w-full h-full min-h-screen">
        <Image
          src="/images/matter-table.png"
          alt="Matter Intake Entry Points - Matter Table"
          width={1920}
          height={1080}
          className="w-full h-auto object-contain"
          priority
        />
      </div>
      {/* </CHANGE> */}
    </SharedLayout>
  )
}
