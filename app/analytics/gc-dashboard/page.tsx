import { SharedLayout } from "@/components/shared-navigation"
import Image from "next/image"

export default function GCDashboardPage() {
  return (
    <SharedLayout>
      <div className="w-full h-full min-h-screen">
        <Image
          src="/images/gc-dashboard.png"
          alt="GC Dashboard"
          width={1920}
          height={1080}
          className="w-full h-auto object-contain"
        />
      </div>
    </SharedLayout>
  )
}
