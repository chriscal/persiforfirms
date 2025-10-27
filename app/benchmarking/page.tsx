import { SharedLayout } from "@/components/shared-navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp, BarChart3, DollarSign, Building2 } from "lucide-react"
import Link from "next/link"

export default function BenchmarkingPage() {
  return (
    <SharedLayout>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Benchmarking</h1>
          <p className="text-gray-600">
            Compare your organization's performance against industry standards and market pricing to make informed
            decisions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Building2 className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <CardTitle>Industry Benchmarking</CardTitle>
                  <CardDescription>
                    Compare your performance against industry peers and market standards
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Industry Comparisons</span>
                  <span className="font-semibold">15+ Industries</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Data Points</span>
                  <span className="font-semibold">50+ Metrics</span>
                </div>
                <Link href="/benchmarking/industry">
                  <Button className="w-full">View Industry Analysis</Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <DollarSign className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <CardTitle>Price Benchmarking</CardTitle>
                  <CardDescription>
                    Analyze pricing trends and compare costs across different service providers
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Price Comparisons</span>
                  <span className="font-semibold">Market Rates</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Cost Analysis</span>
                  <span className="font-semibold">Real-time Data</span>
                </div>
                <Link href="/benchmarking/price">
                  <Button className="w-full">View Price Analysis</Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-blue-600" />
                Performance Metrics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600 mb-1">85%</div>
              <p className="text-sm text-gray-600">Above industry average</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-green-600" />
                Cost Efficiency
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600 mb-1">23%</div>
              <p className="text-sm text-gray-600">Cost savings identified</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-purple-600" />
                Market Position
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600 mb-1">Top 25%</div>
              <p className="text-sm text-gray-600">Industry ranking</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </SharedLayout>
  )
}
