import { SharedLayout } from "@/components/shared-navigation"
import Image from "next/image"

export default function InsightsPage() {
  return (
    <SharedLayout>
      <div className="w-full h-full min-h-screen">
        <Image
          src="/images/analytics-insights.png"
          alt="Analytics Insights Dashboard"
          width={1920}
          height={1080}
          className="w-full h-auto object-contain"
        />
      </div>
    </SharedLayout>
  )
}
