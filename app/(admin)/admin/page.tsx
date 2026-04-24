import {
  Users,
  FileText,
  Image,
  Calendar,
  TrendingUp,
  Eye,
  MessageSquare,
  Clock,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const stats = [
  {
    title: "Total Users",
    value: "1,234",
    change: "+12%",
    changeType: "positive" as const,
    icon: Users,
    color: "bg-blue-500",
  },
  {
    title: "Content Pages",
    value: "56",
    change: "+3",
    changeType: "positive" as const,
    icon: FileText,
    color: "bg-emerald-500",
  },
  {
    title: "Media Files",
    value: "892",
    change: "+24",
    changeType: "positive" as const,
    icon: Image,
    color: "bg-purple-500",
  },
  {
    title: "Upcoming Events",
    value: "8",
    change: "2 this week",
    changeType: "neutral" as const,
    icon: Calendar,
    color: "bg-orange-500",
  },
]

const recentActivity = [
  {
    id: 1,
    action: "New user registered",
    user: "John Doe",
    time: "5 minutes ago",
    type: "user" as const,
  },
  {
    id: 2,
    action: "Page updated",
    user: "Admin",
    time: "1 hour ago",
    type: "content" as const,
  },
  {
    id: 3,
    action: "Media uploaded",
    user: "Sarah Smith",
    time: "2 hours ago",
    type: "media" as const,
  },
  {
    id: 4,
    action: "Event created",
    user: "Mike Johnson",
    time: "3 hours ago",
    type: "event" as const,
  },
  {
    id: 5,
    action: "Comment approved",
    user: "Admin",
    time: "5 hours ago",
    type: "comment" as const,
  },
]

const quickActions = [
  { label: "Add New User", href: "/admin/users/new", icon: Users },
  { label: "Create Page", href: "/admin/content/new", icon: FileText },
  { label: "Upload Media", href: "/admin/media/upload", icon: Image },
  { label: "Add Event", href: "/admin/events/new", icon: Calendar },
]

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="rounded-xl bg-linear-to-r from-emerald-600 to-teal-600 p-6 text-white">
        <h2 className="text-2xl font-bold">Welcome back, Admin! 👋</h2>
        <p className="mt-1 text-emerald-100">
          Here&apos;s what&apos;s happening with your website today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="overflow-hidden">
            <CardContent className="p-0">
              <div className="flex items-center gap-4 p-4">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-lg ${stat.color}`}
                >
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-500">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-bold text-gray-900">
                    {stat.value}
                  </p>
                </div>
              </div>
              <div className="border-t bg-gray-50 px-4 py-2">
                <span
                  className={`text-xs font-medium ${
                    stat.changeType === "positive"
                      ? "text-emerald-600"
                      : "text-gray-600"
                  }`}
                >
                  {stat.changeType === "positive" ? "↑" : "•"} {stat.change}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            {quickActions.map((action) => (
              <a
                key={action.label}
                href={action.href}
                className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900"
              >
                <action.icon className="h-4 w-4" />
                {action.label}
              </a>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Two Column Layout */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Activity */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Activity</CardTitle>
            <Badge variant="outline" className="text-xs">
              Last 24 hours
            </Badge>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start gap-3 rounded-lg border border-gray-100 p-3 transition-colors hover:bg-gray-50"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gray-100">
                    {activity.type === "user" && (
                      <Users className="h-4 w-4 text-blue-500" />
                    )}
                    {activity.type === "content" && (
                      <FileText className="h-4 w-4 text-emerald-500" />
                    )}
                    {activity.type === "media" && (
                      <Image className="h-4 w-4 text-purple-500" />
                    )}
                    {activity.type === "event" && (
                      <Calendar className="h-4 w-4 text-orange-500" />
                    )}
                    {activity.type === "comment" && (
                      <MessageSquare className="h-4 w-4 text-gray-500" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">
                      {activity.action}
                    </p>
                    <p className="text-xs text-gray-500">by {activity.user}</p>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-400">
                    <Clock className="h-3 w-3" />
                    {activity.time}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* System Status */}
        <Card>
          <CardHeader>
            <CardTitle>System Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-lg border border-gray-100 p-3">
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-emerald-500"></div>
                  <span className="text-sm font-medium text-gray-700">
                    Website
                  </span>
                </div>
                <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
                  Operational
                </Badge>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-gray-100 p-3">
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-emerald-500"></div>
                  <span className="text-sm font-medium text-gray-700">
                    API Server
                  </span>
                </div>
                <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
                  Operational
                </Badge>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-gray-100 p-3">
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-emerald-500"></div>
                  <span className="text-sm font-medium text-gray-700">
                    Database
                  </span>
                </div>
                <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
                  Operational
                </Badge>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-gray-100 p-3">
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-yellow-500"></div>
                  <span className="text-sm font-medium text-gray-700">
                    Storage
                  </span>
                </div>
                <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">
                  75% Used
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Preview */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Website Analytics</CardTitle>
          <a
            href="/admin/analytics"
            className="text-sm font-medium text-emerald-600 hover:text-emerald-700"
          >
            View Details →
          </a>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-gray-100 p-4 text-center">
              <div className="flex items-center justify-center gap-2">
                <Eye className="h-5 w-5 text-gray-400" />
                <span className="text-2xl font-bold text-gray-900">12.4K</span>
              </div>
              <p className="mt-1 text-sm text-gray-500">Total Views</p>
            </div>
            <div className="rounded-lg border border-gray-100 p-4 text-center">
              <div className="flex items-center justify-center gap-2">
                <TrendingUp className="h-5 w-5 text-gray-400" />
                <span className="text-2xl font-bold text-gray-900">8.2K</span>
              </div>
              <p className="mt-1 text-sm text-gray-500">Unique Visitors</p>
            </div>
            <div className="rounded-lg border border-gray-100 p-4 text-center">
              <div className="flex items-center justify-center gap-2">
                <Clock className="h-5 w-5 text-gray-400" />
                <span className="text-2xl font-bold text-gray-900">2:45</span>
              </div>
              <p className="mt-1 text-sm text-gray-500">Avg. Session</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
