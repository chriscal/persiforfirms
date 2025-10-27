import { SharedLayout } from "@/components/shared-navigation"
import Image from "next/image"

export default function IndustryBenchmarkingPage() {
  return (
    <SharedLayout>
      <div className="w-full h-full min-h-screen">
        <Image
          src="/images/industry-comparison.png"
          alt="Industry Comparison Dashboard"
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
