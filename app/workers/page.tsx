"use client"

import { useState } from "react"
import { AdminLayout } from "@/components/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { WorkerDialog } from "@/components/worker-dialog"

// Mock data
const mockWorkers = [
  {
    id: 1,
    name: "Rajesh Kumar",
    email: "rajesh@example.com",
    phone: "+91 98765 43210",
    category: "Plumber",
    city: "Mumbai",
    experience: "5 years",
    status: "Active",
    rating: 4.5,
    completedJobs: 145,
    joinedAt: "2023-06-15",
  },
  {
    id: 2,
    name: "Amit Sharma",
    email: "amit@example.com",
    phone: "+91 98765 43211",
    category: "Electrician",
    city: "Delhi",
    experience: "3 years",
    status: "Active",
    rating: 4.8,
    completedJobs: 98,
    joinedAt: "2023-08-20",
  },
  {
    id: 3,
    name: "Vijay Singh",
    email: "vijay@example.com",
    phone: "+91 98765 43212",
    category: "Carpenter",
    city: "Bangalore",
    experience: "7 years",
    status: "Pending",
    rating: 0,
    completedJobs: 0,
    joinedAt: "2024-01-10",
  },
  {
    id: 4,
    name: "Suresh Patel",
    email: "suresh@example.com",
    phone: "+91 98765 43213",
    category: "Painter",
    city: "Pune",
    experience: "4 years",
    status: "Active",
    rating: 4.6,
    completedJobs: 78,
    joinedAt: "2023-09-05",
  },
  {
    id: 5,
    name: "Ravi Verma",
    email: "ravi@example.com",
    phone: "+91 98765 43214",
    category: "Plumber",
    city: "Mumbai",
    experience: "6 years",
    status: "Inactive",
    rating: 4.3,
    completedJobs: 120,
    joinedAt: "2023-05-12",
  },
]

export default function WorkersPage() {
  const [workers] = useState(mockWorkers)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedWorker, setSelectedWorker] = useState<(typeof mockWorkers)[0] | null>(null)

  const filteredWorkers = workers.filter((worker) => {
    const matchesSearch =
      worker.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      worker.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      worker.city.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesFilter = filterStatus === "all" || worker.status.toLowerCase() === filterStatus.toLowerCase()

    return matchesSearch && matchesFilter
  })

  const handleEdit = (worker: (typeof mockWorkers)[0]) => {
    setSelectedWorker(worker)
    setIsDialogOpen(true)
  }

  const handleAdd = () => {
    setSelectedWorker(null)
    setIsDialogOpen(true)
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Workers</h1>
            <p className="text-slate-600 mt-1">Manage your workforce and their profiles</p>
          </div>
          <Button onClick={handleAdd} className="bg-blue-600 hover:bg-blue-700 text-white">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Add Worker
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-slate-900">{workers.length}</div>
              <p className="text-sm text-slate-600 mt-1">Total Workers</p>
            </CardContent>
          </Card>
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-600">
                {workers.filter((w) => w.status === "Active").length}
              </div>
              <p className="text-sm text-slate-600 mt-1">Active</p>
            </CardContent>
          </Card>
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-orange-600">
                {workers.filter((w) => w.status === "Pending").length}
              </div>
              <p className="text-sm text-slate-600 mt-1">Pending Approval</p>
            </CardContent>
          </Card>
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-slate-400">
                {workers.filter((w) => w.status === "Inactive").length}
              </div>
              <p className="text-sm text-slate-600 mt-1">Inactive</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="border-slate-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-900">Filter Workers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <Input
                  placeholder="Search by name, category, or city..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="border-slate-200"
                />
              </div>
              <div className="flex gap-2">
                <Button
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
                  variant={filterStatus === "active" ? "default" : "outline"}
                  onClick={() => setFilterStatus("active")}
                  className={
                    filterStatus === "active"
                      ? "bg-blue-600 hover:bg-blue-700 text-white"
                      : "border-slate-200 text-slate-700 hover:bg-slate-50 bg-transparent"
                  }
                >
                  Active
                </Button>
                <Button
                  variant={filterStatus === "pending" ? "default" : "outline"}
                  onClick={() => setFilterStatus("pending")}
                  className={
                    filterStatus === "pending"
                      ? "bg-blue-600 hover:bg-blue-700 text-white"
                      : "border-slate-200 text-slate-700 hover:bg-slate-50 bg-transparent"
                  }
                >
                  Pending
                </Button>
                <Button
                  variant={filterStatus === "inactive" ? "default" : "outline"}
                  onClick={() => setFilterStatus("inactive")}
                  className={
                    filterStatus === "inactive"
                      ? "bg-blue-600 hover:bg-blue-700 text-white"
                      : "border-slate-200 text-slate-700 hover:bg-slate-50 bg-transparent"
                  }
                >
                  Inactive
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Workers List */}
        <Card className="border-slate-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-900">All Workers</CardTitle>
            <CardDescription className="text-slate-600">{filteredWorkers.length} workers found</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredWorkers.map((worker) => (
                <div
                  key={worker.id}
                  className="flex flex-col lg:flex-row lg:items-center justify-between p-4 rounded-lg border border-slate-200 hover:border-slate-300 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center shrink-0">
                      <span className="text-lg font-semibold text-blue-700">{worker.name.charAt(0)}</span>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-slate-900">{worker.name}</h3>
                        <Badge
                          variant={
                            worker.status === "Active"
                              ? "default"
                              : worker.status === "Pending"
                                ? "secondary"
                                : "outline"
                          }
                          className={
                            worker.status === "Active"
                              ? "bg-green-50 text-green-700 border-green-200"
                              : worker.status === "Pending"
                                ? "bg-orange-50 text-orange-700 border-orange-200"
                                : "bg-slate-50 text-slate-500 border-slate-200"
                          }
                        >
                          {worker.status}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600">
                        <span className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                            />
                          </svg>
                          {worker.category}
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
                          {worker.city}
                        </span>
                        <span className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                          {worker.experience}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600">
                        <span>{worker.email}</span>
                        <span>{worker.phone}</span>
                      </div>
                      {worker.rating > 0 && (
                        <div className="flex items-center gap-2 text-sm">
                          <div className="flex items-center gap-1 text-yellow-600">
                            <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                            <span className="font-medium">{worker.rating}</span>
                          </div>
                          <span className="text-slate-400">•</span>
                          <span>{worker.completedJobs} jobs completed</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4 lg:mt-0">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(worker)}
                      className="border-slate-200 text-slate-700 hover:bg-slate-50 bg-transparent"
                    >
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-red-200 text-red-600 hover:bg-red-50 bg-transparent"
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <WorkerDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        worker={selectedWorker}
        onSave={(data) => {
          console.log("Save worker:", data)
          setIsDialogOpen(false)
        }}
      />
    </AdminLayout>
  )
}
