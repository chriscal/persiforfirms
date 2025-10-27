"use client"

import { SharedLayout } from "@/components/shared-navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, BarChart3, PieChart, Activity, Users, DollarSign, Clock, Target, Briefcase } from "lucide-react"

export default function AnalyticsPage() {
  return (
    <SharedLayout>
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics Overview</h1>
          <p className="text-gray-600">
            Comprehensive insights into your legal operations, spending, and performance metrics.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Matters</CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,247</div>
              <p className="text-xs text-muted-foreground">+12% from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Requests</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">89</div>
              <p className="text-xs text-muted-foreground">+5% from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Spend</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$2.4M</div>
              <p className="text-xs text-muted-foreground">-8% from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2.3 days</div>
              <p className="text-xs text-muted-foreground">-15% from last month</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Analytics Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Insights Section */}
          <Card className="cursor-pointer hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <CardTitle className="text-xl">Insights</CardTitle>
                  <CardDescription>AI-powered insights and recommendations for your legal operations</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium">Cost Optimization Opportunities</span>
                  <span className="text-sm text-green-600 font-semibold">$340K potential savings</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium">Performance Trends</span>
                  <span className="text-sm text-blue-600 font-semibold">↗ 23% improvement</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium">Risk Assessment</span>
                  <span className="text-sm text-orange-600 font-semibold">3 items need attention</span>
                </div>
              </div>
              <Button className="w-full mt-4" onClick={() => (window.location.href = "/analytics/insights")}>
                View Detailed Insights
              </Button>
            </CardContent>
          </Card>

          {/* GC Dashboard Section */}
          <Card className="cursor-pointer hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <BarChart3 className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <CardTitle className="text-xl">GC Dashboard</CardTitle>
                  <CardDescription>Executive-level dashboard with key metrics and strategic insights</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium">Budget Utilization</span>
                  <span className="text-sm text-gray-600 font-semibold">73% of annual budget</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium">Matter Velocity</span>
                  <span className="text-sm text-green-600 font-semibold">↗ 18% faster resolution</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium">Vendor Performance</span>
                  <span className="text-sm text-blue-600 font-semibold">4.2/5 avg rating</span>
                </div>
              </div>
              <Button className="w-full mt-4" onClick={() => (window.location.href = "/analytics/gc-dashboard")}>
                Open GC Dashboard
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Additional Analytics Tools */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Additional Analytics Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <PieChart className="h-5 w-5 text-green-600" />
                  <CardTitle className="text-base">Spend Analysis</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  Detailed breakdown of legal spending by category, firm, and matter type.
                </p>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-orange-600" />
                  <CardTitle className="text-base">Firm Performance</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  Comprehensive evaluation of law firm performance and efficiency metrics.
                </p>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-red-600" />
                  <CardTitle className="text-base">Benchmarking</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  Compare your legal operations against industry standards and best practices.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </SharedLayout>
  )
}
