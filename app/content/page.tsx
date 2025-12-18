"use client"

import { useState } from "react"
import { AdminLayout } from "@/components/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ContentDialog } from "@/components/content-dialog"

// Mock data
const mockContent = [
  {
    id: 1,
    title: "How to Choose the Right Plumber",
    type: "FAQ",
    category: "Plumber",
    city: "All Cities",
    status: "Published",
    views: 1245,
    lastUpdated: "2024-01-10",
  },
  {
    id: 2,
    title: "Electrical Safety Tips for Your Home",
    type: "Guide",
    category: "Electrician",
    city: "All Cities",
    status: "Published",
    views: 987,
    lastUpdated: "2024-01-08",
  },
  {
    id: 3,
    title: "Mumbai Service Areas",
    type: "Location Page",
    category: "All Categories",
    city: "Mumbai",
    status: "Published",
    views: 2145,
    lastUpdated: "2024-01-12",
  },
  {
    id: 4,
    title: "Carpentry Services Pricing Guide",
    type: "Guide",
    category: "Carpenter",
    city: "All Cities",
    status: "Published",
    views: 756,
    lastUpdated: "2024-01-05",
  },
  {
    id: 5,
    title: "Painting Your Home: Complete Guide",
    type: "Guide",
    category: "Painter",
    city: "All Cities",
    status: "Draft",
    views: 0,
    lastUpdated: "2024-01-14",
  },
  {
    id: 6,
    title: "Delhi Plumbing Services",
    type: "Landing Page",
    category: "Plumber",
    city: "Delhi",
    status: "Published",
    views: 1567,
    lastUpdated: "2024-01-11",
  },
]

export default function ContentPage() {
  const [content] = useState(mockContent)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState<string>("all")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedContent, setSelectedContent] = useState<(typeof mockContent)[0] | null>(null)

  const filteredContent = content.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === "all" || item.type === filterType
    const matchesStatus = filterStatus === "all" || item.status.toLowerCase() === filterStatus.toLowerCase()

    return matchesSearch && matchesType && matchesStatus
  })

  const handleEdit = (item: (typeof mockContent)[0]) => {
    setSelectedContent(item)
    setIsDialogOpen(true)
  }

  const handleAdd = () => {
    setSelectedContent(null)
    setIsDialogOpen(true)
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "FAQ":
        return "bg-blue-50 text-blue-700 border-blue-200"
      case "Guide":
        return "bg-green-50 text-green-700 border-green-200"
      case "Landing Page":
        return "bg-purple-50 text-purple-700 border-purple-200"
      case "Location Page":
        return "bg-orange-50 text-orange-700 border-orange-200"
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
            <h1 className="text-3xl font-bold text-slate-900">Content</h1>
            <p className="text-slate-600 mt-1">Manage pages, guides, and FAQs</p>
          </div>
          <Button onClick={handleAdd} className="bg-blue-600 hover:bg-blue-700 text-white">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Create Content
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-slate-900">{content.length}</div>
              <p className="text-sm text-slate-600 mt-1">Total Content</p>
            </CardContent>
          </Card>
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-600">
                {content.filter((c) => c.status === "Published").length}
              </div>
              <p className="text-sm text-slate-600 mt-1">Published</p>
            </CardContent>
          </Card>
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-orange-600">
                {content.filter((c) => c.status === "Draft").length}
              </div>
              <p className="text-sm text-slate-600 mt-1">Drafts</p>
            </CardContent>
          </Card>
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-blue-600">
                {content.reduce((sum, c) => sum + c.views, 0).toLocaleString()}
              </div>
              <p className="text-sm text-slate-600 mt-1">Total Views</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="border-slate-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-900">Filter Content</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
              <Input
                placeholder="Search by title..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="border-slate-200"
              />
              <div className="flex flex-wrap gap-2">
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant={filterType === "all" ? "default" : "outline"}
                    onClick={() => setFilterType("all")}
                    className={
                      filterType === "all"
                        ? "bg-blue-600 hover:bg-blue-700 text-white"
                        : "border-slate-200 text-slate-700 hover:bg-slate-50 bg-transparent"
                    }
                  >
                    All Types
                  </Button>
                  <Button
                    size="sm"
                    variant={filterType === "FAQ" ? "default" : "outline"}
                    onClick={() => setFilterType("FAQ")}
                    className={
                      filterType === "FAQ"
                        ? "bg-blue-600 hover:bg-blue-700 text-white"
                        : "border-slate-200 text-slate-700 hover:bg-slate-50 bg-transparent"
                    }
                  >
                    FAQ
                  </Button>
                  <Button
                    size="sm"
                    variant={filterType === "Guide" ? "default" : "outline"}
                    onClick={() => setFilterType("Guide")}
                    className={
                      filterType === "Guide"
                        ? "bg-blue-600 hover:bg-blue-700 text-white"
                        : "border-slate-200 text-slate-700 hover:bg-slate-50 bg-transparent"
                    }
                  >
                    Guide
                  </Button>
                  <Button
                    size="sm"
                    variant={filterType === "Landing Page" ? "default" : "outline"}
                    onClick={() => setFilterType("Landing Page")}
                    className={
                      filterType === "Landing Page"
                        ? "bg-blue-600 hover:bg-blue-700 text-white"
                        : "border-slate-200 text-slate-700 hover:bg-slate-50 bg-transparent"
                    }
                  >
                    Landing
                  </Button>
                  <Button
                    size="sm"
                    variant={filterType === "Location Page" ? "default" : "outline"}
                    onClick={() => setFilterType("Location Page")}
                    className={
                      filterType === "Location Page"
                        ? "bg-blue-600 hover:bg-blue-700 text-white"
                        : "border-slate-200 text-slate-700 hover:bg-slate-50 bg-transparent"
                    }
                  >
                    Location
                  </Button>
                </div>
                <div className="w-px bg-slate-200" />
                <div className="flex gap-2">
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
                    All Status
                  </Button>
                  <Button
                    size="sm"
                    variant={filterStatus === "published" ? "default" : "outline"}
                    onClick={() => setFilterStatus("published")}
                    className={
                      filterStatus === "published"
                        ? "bg-blue-600 hover:bg-blue-700 text-white"
                        : "border-slate-200 text-slate-700 hover:bg-slate-50 bg-transparent"
                    }
                  >
                    Published
                  </Button>
                  <Button
                    size="sm"
                    variant={filterStatus === "draft" ? "default" : "outline"}
                    onClick={() => setFilterStatus("draft")}
                    className={
                      filterStatus === "draft"
                        ? "bg-blue-600 hover:bg-blue-700 text-white"
                        : "border-slate-200 text-slate-700 hover:bg-slate-50 bg-transparent"
                    }
                  >
                    Draft
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Content List */}
        <Card className="border-slate-200 shadow-sm">
          <CardContent className="p-0">
            <div className="divide-y divide-slate-200">
              {filteredContent.map((item) => (
                <div key={item.id} className="p-4 hover:bg-slate-50 transition-colors">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-start gap-3">
                        <div className="flex-1">
                          <h3 className="font-semibold text-slate-900">{item.title}</h3>
                          <div className="flex flex-wrap gap-2 mt-2">
                            <Badge variant="outline" className={getTypeColor(item.type)}>
                              {item.type}
                            </Badge>
                            <Badge
                              variant={item.status === "Published" ? "default" : "secondary"}
                              className={
                                item.status === "Published"
                                  ? "bg-green-50 text-green-700 border-green-200"
                                  : "bg-orange-50 text-orange-700 border-orange-200"
                              }
                            >
                              {item.status}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600">
                        <span className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                            />
                          </svg>
                          {item.category}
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
                          {item.city}
                        </span>
                        <span className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                            />
                          </svg>
                          {item.views.toLocaleString()} views
                        </span>
                        <span className="text-slate-400">•</span>
                        <span>Updated {item.lastUpdated}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(item)}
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
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <ContentDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        content={selectedContent}
        onSave={(data) => {
          console.log("Save content:", data)
          setIsDialogOpen(false)
        }}
      />
    </AdminLayout>
  )
}
