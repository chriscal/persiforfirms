import { SharedLayout } from "@/components/shared-navigation"
import Image from "next/image"

export default function RoadmapPage() {
  return (
    <SharedLayout>
      <div className="w-full h-full">
        <Image
          src="/images/settings-roadmap.png"
          alt="PERSUIT Roadmap"
          width={1920}
          height={1080}
          className="w-full h-full object-contain object-top" // Added object-top to align image to top
          priority
        />
      </div>
    </SharedLayout>
  )
}
