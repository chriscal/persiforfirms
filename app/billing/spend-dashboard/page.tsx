import { SharedLayout } from "@/components/shared-navigation"

export default function SpendDashboardPage() {
  return (
    <SharedLayout>
      <div className="ml-4 mr-4 h-full overflow-hidden max-w-[calc(100%-2rem)]">
        <img
          src="/images/spend-dashboard.png"
          alt="Spend Dashboard"
          className="w-full h-full object-contain object-top"
        />
      </div>
    </SharedLayout>
  )
}
