import Image from "next/image"
import { SharedLayout } from "@/components/shared-navigation"

export default function CreateNewRequestAIPage() {
  return (
    <SharedLayout>
      <div className="w-full h-full min-h-screen">
        <Image
          src="/images/inform-ai.png"
          alt="Inform AI Page"
          width={1920}
          height={1080}
          className="w-full h-auto object-contain"
        />
      </div>
    </SharedLayout>
  )
}
