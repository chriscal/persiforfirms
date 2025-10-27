import { SharedLayout } from "@/components/shared-navigation"
import Image from "next/image"

export default function PriceBenchmarkingPage() {
  return (
    <SharedLayout>
      <div className="w-full h-full min-h-screen">
        <Image
          src="/images/price-benchmarking.png"
          alt="Price Benchmarking Dashboard"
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
