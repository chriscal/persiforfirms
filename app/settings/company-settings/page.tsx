import { SharedLayout } from "@/components/shared-navigation"
import Image from "next/image"

export default function CompanySettingsPage() {
  return (
    <SharedLayout>
      <div className="w-full h-full">
        <Image
          src="/images/company-settings.png"
          alt="Company Settings - Group Profile and Options"
          width={1920}
          height={1080}
          className="w-full h-full object-contain object-top"
          priority
        />
      </div>
    </SharedLayout>
  )
}
