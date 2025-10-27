import { SharedLayout } from "@/components/shared-navigation"
import Image from "next/image"

export default function UsersTeamsPage() {
  return (
    <SharedLayout>
      <div className="w-full h-full">
        <Image
          src="/images/users-teams.png"
          alt="Teams - View & manage team members"
          width={1920}
          height={1080}
          className="w-full h-full object-contain object-top" // Added object-top to align image to top
          priority
        />
      </div>
    </SharedLayout>
  )
}
