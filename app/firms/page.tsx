"use client"

import { SharedLayout } from "@/components/shared-navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Building, Users, Star, TrendingUp, FileText, Award, Clock, DollarSign } from "lucide-react"

export default function FirmsPage() {
  return (
    <SharedLayout>
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Firms Management</h1>
          <p className="text-gray-600">
            Manage your panel firms, track performance, and optimize your legal vendor relationships.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Panel Firms</CardTitle>
              <Building className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">47</div>
              <p className="text-xs text-muted-foreground">+3 new this quarter</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Lawyers</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">342</div>
              <p className="text-xs text-muted-foreground">Across all panel firms</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Rating</CardTitle>
              <Star className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4.2</div>
              <p className="text-xs text-muted-foreground">+0.3 from last quarter</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Spend</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$8.2M</div>
              <p className="text-xs text-muted-foreground">YTD across all firms</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Panel Management */}
          <Card className="cursor-pointer hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Building className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <CardTitle className="text-xl">Panel Management</CardTitle>
                  <CardDescription>Manage your panel firms, onboarding, and firm relationships</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium">Active Panel Firms</span>
                  <span className="text-sm text-blue-600 font-semibold">47 firms</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium">Pending Applications</span>
                  <span className="text-sm text-orange-600 font-semibold">5 pending</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium">Compliance Status</span>
                  <span className="text-sm text-green-600 font-semibold">94% compliant</span>
                </div>
              </div>
              <Button className="w-full mt-4" onClick={() => (window.location.href = "/firms/panel-management")}>
                Manage Panel Firms
              </Button>
            </CardContent>
          </Card>

          {/* Firm & Lawyer Profiles */}
          <Card className="cursor-pointer hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Users className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <CardTitle className="text-xl">Firm & Lawyer Profiles</CardTitle>
                  <CardDescription>View detailed profiles, expertise, and performance metrics</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium">Total Lawyers</span>
                  <span className="text-sm text-gray-600 font-semibold">342 profiles</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium">Practice Areas</span>
                  <span className="text-sm text-blue-600 font-semibold">23 specialties</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium">Profile Completeness</span>
                  <span className="text-sm text-green-600 font-semibold">87% complete</span>
                </div>
              </div>
              <Button className="w-full mt-4" onClick={() => (window.location.href = "/firms/firm-lawyer-profiles")}>
                View Profiles
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Additional Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          {/* QBRs */}
          <Card className="cursor-pointer hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <FileText className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <CardTitle className="text-xl">QBRs</CardTitle>
                  <CardDescription>Quarterly Business Reviews and performance assessments</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium">Upcoming QBRs</span>
                  <span className="text-sm text-orange-600 font-semibold">8 scheduled</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium">Completed This Quarter</span>
                  <span className="text-sm text-green-600 font-semibold">12 completed</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium">Action Items</span>
                  <span className="text-sm text-red-600 font-semibold">23 pending</span>
                </div>
              </div>
              <Button className="w-full mt-4" onClick={() => (window.location.href = "/firms/qbrs")}>
                Manage QBRs
              </Button>
            </CardContent>
          </Card>

          {/* Firm Recommender */}
          <Card className="cursor-pointer hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Award className="h-6 w-6 text-orange-600" />
                </div>
                <div>
                  <CardTitle className="text-xl">Firm Recommender</CardTitle>
                  <CardDescription>AI-powered firm recommendations based on matter requirements</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium">Recommendation Accuracy</span>
                  <span className="text-sm text-green-600 font-semibold">92% success rate</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium">Recent Recommendations</span>
                  <span className="text-sm text-blue-600 font-semibold">34 this month</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm font-medium">Avg Response Time</span>
                  <span className="text-sm text-gray-600 font-semibold">&lt; 2 minutes</span>
                </div>
              </div>
              <Button className="w-full mt-4" onClick={() => (window.location.href = "/firms/firm-recommender")}>
                Get Recommendations
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Additional Tools */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Additional Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-blue-600" />
                  <CardTitle className="text-base">Performance Analytics</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  Track firm performance metrics, success rates, and efficiency indicators.
                </p>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-green-600" />
                  <CardTitle className="text-base">Response Tracking</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  Monitor response times, availability, and communication effectiveness.
                </p>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-600" />
                  <CardTitle className="text-base">Rating System</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  Comprehensive rating and feedback system for continuous improvement.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </SharedLayout>
  )
}
