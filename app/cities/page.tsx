"use client"

import { useState } from "react"
import { AdminLayout } from "@/components/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { CityDialog } from "@/components/city-dialog"

// Mock data
const mockCities = [
  {
    id: 1,
    name: "Mumbai",
    state: "Maharashtra",
    slug: "mumbai",
    workerCount: 487,
    activeCategories: 24,
    status: "Active",
    priority: "High",
    createdAt: "2023-01-15",
  },
  {
    id: 2,
    name: "Delhi",
    state: "Delhi",
    slug: "delhi",
    workerCount: 423,
    activeCategories: 22,
    status: "Active",
    priority: "High",
    createdAt: "2023-01-15",
  },
  {
    id: 3,
    name: "Bangalore",
    state: "Karnataka",
    slug: "bangalore",
    workerCount: 398,
    activeCategories: 21,
    status: "Active",
    priority: "High",
    createdAt: "2023-01-20",
  },
  {
    id: 4,
    name: "Pune",
    state: "Maharashtra",
    slug: "pune",
    workerCount: 287,
    activeCategories: 18,
    status: "Active",
    priority: "Medium",
    createdAt: "2023-02-10",
  },
  {
    id: 5,
    name: "Hyderabad",
    state: "Telangana",
    slug: "hyderabad",
    workerCount: 256,
    activeCategories: 17,
    status: "Active",
    priority: "Medium",
    createdAt: "2023-02-15",
  },
  {
    id: 6,
    name: "Chennai",
    state: "Tamil Nadu",
    slug: "chennai",
    workerCount: 234,
    activeCategories: 16,
    status: "Active",
    priority: "Medium",
    createdAt: "2023-03-01",
  },
  {
    id: 7,
    name: "Jaipur",
    state: "Rajasthan",
    slug: "jaipur",
    workerCount: 89,
    activeCategories: 12,
    status: "Active",
    priority: "Low",
    createdAt: "2023-05-10",
  },
  {
    id: 8,
    name: "Surat",
    state: "Gujarat",
    slug: "surat",
    workerCount: 67,
    activeCategories: 10,
    status: "Inactive",
    priority: "Low",
    createdAt: "2023-04-12",
  },
]

export default function CitiesPage() {
  const [cities] = useState(mockCities)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedCity, setSelectedCity] = useState<(typeof mockCities)[0] | null>(null)

  const filteredCities = cities.filter((city) => {
    const matchesSearch =
      city.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      city.state.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesFilter = filterStatus === "all" || city.status.toLowerCase() === filterStatus.toLowerCase()

    return matchesSearch && matchesFilter
  })

  const handleEdit = (city: (typeof mockCities)[0]) => {
    setSelectedCity(city)
    setIsDialogOpen(true)
  }

  const handleAdd = () => {
    setSelectedCity(null)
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

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Cities</h1>
            <p className="text-slate-600 mt-1">Manage cities and coverage areas</p>
          </div>
          <Button onClick={handleAdd} className="bg-blue-600 hover:bg-blue-700 text-white">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Add City
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-slate-900">{cities.length}</div>
              <p className="text-sm text-slate-600 mt-1">Total Cities</p>
            </CardContent>
          </Card>
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-600">
                {cities.filter((c) => c.status === "Active").length}
              </div>
              <p className="text-sm text-slate-600 mt-1">Active Cities</p>
            </CardContent>
          </Card>
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-slate-900">
                {cities.reduce((sum, c) => sum + c.workerCount, 0)}
              </div>
              <p className="text-sm text-slate-600 mt-1">Total Workers</p>
            </CardContent>
          </Card>
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-blue-600">
                {Math.round(cities.reduce((sum, c) => sum + c.activeCategories, 0) / cities.length)}
              </div>
              <p className="text-sm text-slate-600 mt-1">Avg. Categories</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="border-slate-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-900">Filter Cities</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <Input
                  placeholder="Search by city or state..."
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

        {/* Cities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCities.map((city) => (
            <Card key={city.id} className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl font-semibold text-slate-900">{city.name}</CardTitle>
                    <p className="text-sm text-slate-500 mt-1">{city.state}</p>
                  </div>
                  <div className="flex flex-col gap-2 items-end">
                    <Badge
                      variant={city.status === "Active" ? "default" : "outline"}
                      className={
                        city.status === "Active"
                          ? "bg-green-50 text-green-700 border-green-200"
                          : "bg-slate-50 text-slate-500 border-slate-200"
                      }
                    >
                      {city.status}
                    </Badge>
                    <Badge variant="outline" className={getPriorityColor(city.priority)}>
                      {city.priority}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                      </svg>
                      <span className="text-sm font-medium text-blue-900">Workers</span>
                    </div>
                    <span className="text-lg font-bold text-blue-900">{city.workerCount}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                        />
                      </svg>
                      <span className="text-sm font-medium text-green-900">Categories</span>
                    </div>
                    <span className="text-lg font-bold text-green-900">{city.activeCategories}</span>
                  </div>
                </div>
                <div className="flex gap-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(city)}
                    className="flex-1 border-slate-200 text-slate-700 hover:bg-slate-50 bg-transparent"
                  >
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 border-red-200 text-red-600 hover:bg-red-50 bg-transparent"
                  >
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <CityDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        city={selectedCity}
        onSave={(data) => {
          console.log("Save city:", data)
          setIsDialogOpen(false)
        }}
      />
    </AdminLayout>
  )
}
