import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CreditCard, FileText, BarChart3, TrendingUp } from "lucide-react"
import Link from "next/link"

export default function BillingPage() {
  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Billing</h1>
        <p className="text-gray-600">
          Manage invoices, approvals, spending analytics, and financial reports for your legal operations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <FileText className="h-5 w-5 text-blue-600" />
              </div>
              <CardTitle className="text-lg">Invoices</CardTitle>
            </div>
            <CardDescription>View and manage all invoices from law firms and legal service providers.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/billing/invoices">
              <Button className="w-full">View Invoices</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <CreditCard className="h-5 w-5 text-green-600" />
              </div>
              <CardTitle className="text-lg">Approvals</CardTitle>
            </div>
            <CardDescription>Review and approve pending invoices and billing requests.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/billing/approvals">
              <Button className="w-full">Manage Approvals</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <BarChart3 className="h-5 w-5 text-purple-600" />
              </div>
              <CardTitle className="text-lg">Spend Dashboard</CardTitle>
            </div>
            <CardDescription>Monitor spending patterns and budget utilization across matters.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/billing/spend-dashboard">
              <Button className="w-full">View Dashboard</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <TrendingUp className="h-5 w-5 text-orange-600" />
              </div>
              <CardTitle className="text-lg">Reports</CardTitle>
            </div>
            <CardDescription>Generate comprehensive financial reports and analytics.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/billing/reports">
              <Button className="w-full">View Reports</Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Pending Approvals</span>
                <span className="font-semibold text-orange-600">12</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Invoices This Month</span>
                <span className="font-semibold">49</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Total Spend (YTD)</span>
                <span className="font-semibold text-green-600">$2.4M</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Budget Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Annual Budget</span>
                <span className="font-semibold">$3.2M</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Utilized</span>
                <span className="font-semibold text-blue-600">75%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: "75%" }}></div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Top Spending Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Litigation</span>
                <span className="font-semibold">$890K</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Corporate</span>
                <span className="font-semibold">$650K</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Regulatory</span>
                <span className="font-semibold">$420K</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
