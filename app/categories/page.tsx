"use client"

import { useState } from "react"
import { AdminLayout } from "@/components/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { CategoryDialog } from "@/components/category-dialog"

// Mock data
const mockCategories = [
  {
    id: 1,
    name: "Plumber",
    slug: "plumber",
    description: "Professional plumbing services for residential and commercial properties",
    icon: "🔧",
    workerCount: 245,
    activeWorkers: 198,
    status: "Active",
    createdAt: "2023-01-15",
  },
  {
    id: 2,
    name: "Electrician",
    slug: "electrician",
    description: "Licensed electricians for all electrical repairs and installations",
    icon: "⚡",
    workerCount: 189,
    activeWorkers: 167,
    status: "Active",
    createdAt: "2023-01-15",
  },
  {
    id: 3,
    name: "Carpenter",
    slug: "carpenter",
    description: "Skilled carpenters for furniture making and woodwork",
    icon: "🪚",
    workerCount: 156,
    activeWorkers: 142,
    status: "Active",
    createdAt: "2023-01-20",
  },
  {
    id: 4,
    name: "Painter",
    slug: "painter",
    description: "Professional painting services for homes and offices",
    icon: "🎨",
    workerCount: 134,
    activeWorkers: 121,
    status: "Active",
    createdAt: "2023-02-10",
  },
  {
    id: 5,
    name: "Home Cleaning",
    slug: "home-cleaning",
    description: "Thorough cleaning services for residential spaces",
    icon: "🧹",
    workerCount: 298,
    activeWorkers: 276,
    status: "Active",
    createdAt: "2023-02-15",
  },
  {
    id: 6,
    name: "AC Repair",
    slug: "ac-repair",
    description: "Air conditioning repair and maintenance services",
    icon: "❄️",
    workerCount: 87,
    activeWorkers: 79,
    status: "Active",
    createdAt: "2023-03-01",
  },
  {
    id: 7,
    name: "Mechanic",
    slug: "mechanic",
    description: "Vehicle repair and maintenance services",
    icon: "🔩",
    workerCount: 45,
    activeWorkers: 12,
    status: "Inactive",
    createdAt: "2023-05-10",
  },
  {
    id: 8,
    name: "Gardener",
    slug: "gardener",
    description: "Landscaping and garden maintenance services",
    icon: "🌱",
    workerCount: 67,
    activeWorkers: 58,
    status: "Active",
    createdAt: "2023-04-12",
  },
]

export default function CategoriesPage() {
  const [categories] = useState(mockCategories)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<(typeof mockCategories)[0] | null>(null)

  const filteredCategories = categories.filter((category) => {
    const matchesSearch =
      category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      category.description.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesFilter = filterStatus === "all" || category.status.toLowerCase() === filterStatus.toLowerCase()

    return matchesSearch && matchesFilter
  })

  const handleEdit = (category: (typeof mockCategories)[0]) => {
    setSelectedCategory(category)
    setIsDialogOpen(true)
  }

  const handleAdd = () => {
    setSelectedCategory(null)
    setIsDialogOpen(true)
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Categories</h1>
            <p className="text-slate-600 mt-1">Manage service categories and their details</p>
          </div>
          <Button onClick={handleAdd} className="bg-blue-600 hover:bg-blue-700 text-white">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Add Category
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-slate-900">{categories.length}</div>
              <p className="text-sm text-slate-600 mt-1">Total Categories</p>
            </CardContent>
          </Card>
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-600">
                {categories.filter((c) => c.status === "Active").length}
              </div>
              <p className="text-sm text-slate-600 mt-1">Active</p>
            </CardContent>
          </Card>
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-slate-900">
                {categories.reduce((sum, c) => sum + c.workerCount, 0)}
              </div>
              <p className="text-sm text-slate-600 mt-1">Total Workers</p>
            </CardContent>
          </Card>
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-600">
                {categories.reduce((sum, c) => sum + c.activeWorkers, 0)}
              </div>
              <p className="text-sm text-slate-600 mt-1">Active Workers</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="border-slate-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-900">Filter Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <Input
                  placeholder="Search by name or description..."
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

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category) => (
            <Card
              key={category.id}
              className="border-slate-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden"
            >
              <CardHeader className="bg-gradient-to-br from-blue-50 to-white pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-2xl shadow-sm">
                      {category.icon}
                    </div>
                    <div>
                      <CardTitle className="text-lg font-semibold text-slate-900">{category.name}</CardTitle>
                      <p className="text-xs text-slate-500 mt-0.5">/{category.slug}</p>
                    </div>
                  </div>
                  <Badge
                    variant={category.status === "Active" ? "default" : "outline"}
                    className={
                      category.status === "Active"
                        ? "bg-green-50 text-green-700 border-green-200"
                        : "bg-slate-50 text-slate-500 border-slate-200"
                    }
                  >
                    {category.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <p className="text-sm text-slate-600 mb-4 line-clamp-2">{category.description}</p>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Total Workers</span>
                    <span className="font-semibold text-slate-900">{category.workerCount}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Active Workers</span>
                    <span className="font-semibold text-green-600">{category.activeWorkers}</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2 mt-2">
                    <div
                      className="bg-green-500 h-2 rounded-full transition-all"
                      style={{ width: `${(category.activeWorkers / category.workerCount) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(category)}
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

      <CategoryDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        category={selectedCategory}
        onSave={(data) => {
          console.log("Save category:", data)
          setIsDialogOpen(false)
        }}
      />
    </AdminLayout>
  )
}
