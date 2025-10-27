import { SharedLayout } from "@/components/shared-navigation"

export default function ApprovalsPage() {
  return (
    <SharedLayout>
      <div className="ml-4 mr-4 h-full overflow-hidden max-w-[calc(100%-2rem)]">
        <img
          src="/images/invoice-approvals.png"
          alt="Invoice Approvals"
          className="w-full h-full object-contain object-top"
        />
      </div>
    </SharedLayout>
  )
}
