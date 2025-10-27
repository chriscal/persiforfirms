import { SharedLayout } from "@/components/shared-navigation"

export default function SettingsPage() {
  return (
    <SharedLayout>
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Settings</h1>
        <p>Select a settings option from the menu to get started.</p>
      </div>
    </SharedLayout>
  )
}
