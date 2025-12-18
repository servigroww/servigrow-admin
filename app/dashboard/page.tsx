import { AdminLayout } from "@/components/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function DashboardPage() {
  // Mock data - replace with real API calls
  const stats = [
    {
      title: "Total Workers",
      value: "2,847",
      change: "+12.3%",
      trend: "up",
      icon: "users",
    },
    {
      title: "Active Categories",
      value: "48",
      change: "+3",
      trend: "up",
      icon: "grid",
    },
    {
      title: "Cities Covered",
      value: "156",
      change: "+8",
      trend: "up",
      icon: "map",
    },
    {
      title: "New Leads",
      value: "342",
      change: "-5.2%",
      trend: "down",
      icon: "inbox",
    },
  ]

  const recentWorkers = [
    {
      id: 1,
      name: "Rajesh Kumar",
      category: "Plumber",
      city: "Mumbai",
      status: "Active",
      joinedAt: "2024-01-15",
    },
    {
      id: 2,
      name: "Amit Sharma",
      category: "Electrician",
      city: "Delhi",
      status: "Active",
      joinedAt: "2024-01-14",
    },
    {
      id: 3,
      name: "Vijay Singh",
      category: "Carpenter",
      city: "Bangalore",
      status: "Pending",
      joinedAt: "2024-01-13",
    },
    {
      id: 4,
      name: "Suresh Patel",
      category: "Painter",
      city: "Pune",
      status: "Active",
      joinedAt: "2024-01-12",
    },
  ]

  const recentLeads = [
    {
      id: 1,
      name: "Priya Mehta",
      service: "Home Cleaning",
      city: "Mumbai",
      status: "New",
      createdAt: "2 hours ago",
    },
    {
      id: 2,
      name: "Rahul Verma",
      service: "Electrical Repair",
      city: "Delhi",
      status: "In Progress",
      createdAt: "5 hours ago",
    },
    {
      id: 3,
      name: "Anjali Gupta",
      service: "Plumbing",
      city: "Bangalore",
      status: "New",
      createdAt: "1 day ago",
    },
  ]

  const icons = {
    users: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
      />
    ),
    grid: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
      />
    ),
    map: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
      />
    ),
    inbox: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
      />
    ),
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-600 mt-1">Welcome back! Here's what's happening today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <Card key={stat.title} className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-600">{stat.title}</CardTitle>
                <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {icons[stat.icon as keyof typeof icons]}
                  </svg>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                <p className={`text-xs font-medium mt-1 ${stat.trend === "up" ? "text-green-600" : "text-orange-600"}`}>
                  {stat.trend === "up" ? "↑" : "↓"} {stat.change} from last month
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Workers */}
          <Card className="border-slate-200 shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-semibold text-slate-900">Recent Workers</CardTitle>
                  <CardDescription className="text-slate-600">Latest worker registrations</CardDescription>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-slate-200 text-slate-700 hover:bg-slate-50 bg-transparent"
                >
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentWorkers.map((worker) => (
                  <div
                    key={worker.id}
                    className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center">
                        <span className="text-sm font-semibold text-blue-700">{worker.name.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900">{worker.name}</p>
                        <p className="text-xs text-slate-500">
                          {worker.category} • {worker.city}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                        worker.status === "Active" ? "bg-green-50 text-green-700" : "bg-orange-50 text-orange-700"
                      }`}
                    >
                      {worker.status}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Leads */}
          <Card className="border-slate-200 shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg font-semibold text-slate-900">Recent Leads</CardTitle>
                  <CardDescription className="text-slate-600">Latest service requests</CardDescription>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-slate-200 text-slate-700 hover:bg-slate-50 bg-transparent"
                >
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentLeads.map((lead) => (
                  <div
                    key={lead.id}
                    className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center">
                        <span className="text-sm font-semibold text-green-700">{lead.name.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900">{lead.name}</p>
                        <p className="text-xs text-slate-500">
                          {lead.service} • {lead.city}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span
                        className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                          lead.status === "New" ? "bg-blue-50 text-blue-700" : "bg-yellow-50 text-yellow-700"
                        }`}
                      >
                        {lead.status}
                      </span>
                      <p className="text-xs text-slate-500 mt-1">{lead.createdAt}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="border-slate-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-900">Quick Actions</CardTitle>
            <CardDescription className="text-slate-600">Common tasks and shortcuts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button className="h-auto flex-col gap-2 py-4 bg-blue-600 hover:bg-blue-700 text-white">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                  />
                </svg>
                <span>Add Worker</span>
              </Button>
              <Button
                variant="outline"
                className="h-auto flex-col gap-2 py-4 border-slate-200 text-slate-700 hover:bg-slate-50 bg-transparent"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                <span>New Category</span>
              </Button>
              <Button
                variant="outline"
                className="h-auto flex-col gap-2 py-4 border-slate-200 text-slate-700 hover:bg-slate-50 bg-transparent"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                  />
                </svg>
                <span>Write Blog</span>
              </Button>
              <Button
                variant="outline"
                className="h-auto flex-col gap-2 py-4 border-slate-200 text-slate-700 hover:bg-slate-50 bg-transparent"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
                <span>View Reports</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
