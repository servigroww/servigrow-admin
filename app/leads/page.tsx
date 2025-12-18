"use client"

import { useState } from "react"
import { AdminLayout } from "@/components/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { LeadDialog } from "@/components/lead-dialog"

// Mock data
const mockLeads = [
  {
    id: 1,
    name: "Priya Mehta",
    email: "priya@example.com",
    phone: "+91 98765 43210",
    service: "Home Cleaning",
    city: "Mumbai",
    status: "New",
    priority: "High",
    message: "Need urgent cleaning service for a 3BHK apartment",
    createdAt: "2 hours ago",
  },
  {
    id: 2,
    name: "Rahul Verma",
    email: "rahul@example.com",
    phone: "+91 98765 43211",
    service: "Electrical Repair",
    city: "Delhi",
    status: "In Progress",
    priority: "High",
    message: "Multiple electrical outlets not working in bedroom",
    createdAt: "5 hours ago",
  },
  {
    id: 3,
    name: "Anjali Gupta",
    email: "anjali@example.com",
    phone: "+91 98765 43212",
    service: "Plumbing",
    city: "Bangalore",
    status: "New",
    priority: "Medium",
    message: "Leaking kitchen sink needs fixing",
    createdAt: "1 day ago",
  },
  {
    id: 4,
    name: "Vikram Singh",
    email: "vikram@example.com",
    phone: "+91 98765 43213",
    service: "Painting",
    city: "Pune",
    status: "Contacted",
    priority: "Low",
    message: "Looking for quotes for full house painting",
    createdAt: "2 days ago",
  },
  {
    id: 5,
    name: "Sneha Reddy",
    email: "sneha@example.com",
    phone: "+91 98765 43214",
    service: "Carpentry",
    city: "Hyderabad",
    status: "Completed",
    priority: "Medium",
    message: "Custom wardrobe installation completed successfully",
    createdAt: "5 days ago",
  },
  {
    id: 6,
    name: "Karan Joshi",
    email: "karan@example.com",
    phone: "+91 98765 43215",
    service: "AC Repair",
    city: "Mumbai",
    status: "Cancelled",
    priority: "Low",
    message: "Customer found alternative service",
    createdAt: "1 week ago",
  },
]

export default function LeadsPage() {
  const [leads] = useState(mockLeads)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedLead, setSelectedLead] = useState<(typeof mockLeads)[0] | null>(null)

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.city.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesFilter = filterStatus === "all" || lead.status.toLowerCase().replace(" ", "-") === filterStatus

    return matchesSearch && matchesFilter
  })

  const handleView = (lead: (typeof mockLeads)[0]) => {
    setSelectedLead(lead)
    setIsDialogOpen(true)
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-red-50 text-red-700 border-red-200"
      case "Medium":
        return "bg-orange-50 text-orange-700 border-orange-200"
      case "Low":
        return "bg-blue-50 text-blue-700 border-blue-200"
      default:
        return "bg-slate-50 text-slate-700 border-slate-200"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "New":
        return "bg-blue-50 text-blue-700 border-blue-200"
      case "In Progress":
        return "bg-yellow-50 text-yellow-700 border-yellow-200"
      case "Contacted":
        return "bg-purple-50 text-purple-700 border-purple-200"
      case "Completed":
        return "bg-green-50 text-green-700 border-green-200"
      case "Cancelled":
        return "bg-slate-50 text-slate-500 border-slate-200"
      default:
        return "bg-slate-50 text-slate-700 border-slate-200"
    }
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Leads</h1>
            <p className="text-slate-600 mt-1">Track and manage customer inquiries</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-slate-900">{leads.length}</div>
              <p className="text-sm text-slate-600 mt-1">Total Leads</p>
            </CardContent>
          </Card>
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-blue-600">{leads.filter((l) => l.status === "New").length}</div>
              <p className="text-sm text-slate-600 mt-1">New</p>
            </CardContent>
          </Card>
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-yellow-600">
                {leads.filter((l) => l.status === "In Progress").length}
              </div>
              <p className="text-sm text-slate-600 mt-1">In Progress</p>
            </CardContent>
          </Card>
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-600">
                {leads.filter((l) => l.status === "Completed").length}
              </div>
              <p className="text-sm text-slate-600 mt-1">Completed</p>
            </CardContent>
          </Card>
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-red-600">{leads.filter((l) => l.priority === "High").length}</div>
              <p className="text-sm text-slate-600 mt-1">High Priority</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="border-slate-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-900">Filter Leads</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
              <Input
                placeholder="Search by name, service, or city..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="border-slate-200"
              />
              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  variant={filterStatus === "all" ? "default" : "outline"}
                  onClick={() => setFilterStatus("all")}
                  className={
                    filterStatus === "all"
                      ? "bg-blue-600 hover:bg-blue-700 text-white"
                      : "border-slate-200 text-slate-700 hover:bg-slate-50 bg-transparent"
                  }
                >
                  All
                </Button>
                <Button
                  size="sm"
                  variant={filterStatus === "new" ? "default" : "outline"}
                  onClick={() => setFilterStatus("new")}
                  className={
                    filterStatus === "new"
                      ? "bg-blue-600 hover:bg-blue-700 text-white"
                      : "border-slate-200 text-slate-700 hover:bg-slate-50 bg-transparent"
                  }
                >
                  New
                </Button>
                <Button
                  size="sm"
                  variant={filterStatus === "in-progress" ? "default" : "outline"}
                  onClick={() => setFilterStatus("in-progress")}
                  className={
                    filterStatus === "in-progress"
                      ? "bg-blue-600 hover:bg-blue-700 text-white"
                      : "border-slate-200 text-slate-700 hover:bg-slate-50 bg-transparent"
                  }
                >
                  In Progress
                </Button>
                <Button
                  size="sm"
                  variant={filterStatus === "contacted" ? "default" : "outline"}
                  onClick={() => setFilterStatus("contacted")}
                  className={
                    filterStatus === "contacted"
                      ? "bg-blue-600 hover:bg-blue-700 text-white"
                      : "border-slate-200 text-slate-700 hover:bg-slate-50 bg-transparent"
                  }
                >
                  Contacted
                </Button>
                <Button
                  size="sm"
                  variant={filterStatus === "completed" ? "default" : "outline"}
                  onClick={() => setFilterStatus("completed")}
                  className={
                    filterStatus === "completed"
                      ? "bg-blue-600 hover:bg-blue-700 text-white"
                      : "border-slate-200 text-slate-700 hover:bg-slate-50 bg-transparent"
                  }
                >
                  Completed
                </Button>
                <Button
                  size="sm"
                  variant={filterStatus === "cancelled" ? "default" : "outline"}
                  onClick={() => setFilterStatus("cancelled")}
                  className={
                    filterStatus === "cancelled"
                      ? "bg-blue-600 hover:bg-blue-700 text-white"
                      : "border-slate-200 text-slate-700 hover:bg-slate-50 bg-transparent"
                  }
                >
                  Cancelled
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Leads List */}
        <Card className="border-slate-200 shadow-sm">
          <CardContent className="p-0">
            <div className="divide-y divide-slate-200">
              {filteredLeads.map((lead) => (
                <div key={lead.id} className="p-4 hover:bg-slate-50 transition-colors">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-semibold text-slate-900">{lead.name}</h3>
                          <p className="text-sm text-slate-600 mt-0.5">{lead.service}</p>
                        </div>
                        <div className="flex gap-2">
                          <Badge variant="outline" className={getStatusColor(lead.status)}>
                            {lead.status}
                          </Badge>
                          <Badge variant="outline" className={getPriorityColor(lead.priority)}>
                            {lead.priority}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600">
                        <span className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                            />
                          </svg>
                          {lead.email}
                        </span>
                        <span className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                            />
                          </svg>
                          {lead.phone}
                        </span>
                        <span className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                            />
                          </svg>
                          {lead.city}
                        </span>
                        <span className="text-slate-400">•</span>
                        <span>{lead.createdAt}</span>
                      </div>
                      <p className="text-sm text-slate-600 bg-slate-50 p-2 rounded border border-slate-200">
                        {lead.message}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleView(lead)}
                        className="border-slate-200 text-slate-700 hover:bg-slate-50 bg-transparent"
                      >
                        View Details
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-blue-200 text-blue-600 hover:bg-blue-50 bg-transparent"
                      >
                        Contact
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <LeadDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        lead={selectedLead}
        onSave={(data) => {
          console.log("Update lead:", data)
          setIsDialogOpen(false)
        }}
      />
    </AdminLayout>
  )
}
