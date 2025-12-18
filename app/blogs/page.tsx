"use client"

import { useState } from "react"
import { AdminLayout } from "@/components/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { BlogDialog } from "@/components/blog-dialog"

// Mock data
const mockBlogs = [
  {
    id: 1,
    title: "10 Signs You Need a Professional Plumber",
    author: "Admin",
    category: "Plumbing",
    status: "Published",
    views: 3245,
    likes: 127,
    publishedAt: "2024-01-10",
    excerpt: "Learn the warning signs that indicate you need to call a professional plumber before it's too late.",
  },
  {
    id: 2,
    title: "How to Save Money on Electrical Repairs",
    author: "Admin",
    category: "Electrical",
    status: "Published",
    views: 2890,
    likes: 98,
    publishedAt: "2024-01-08",
    excerpt: "Discover practical tips to reduce your electrical repair costs without compromising on safety.",
  },
  {
    id: 3,
    title: "DIY vs Professional Carpentry: When to Call an Expert",
    author: "Admin",
    category: "Carpentry",
    status: "Published",
    views: 1876,
    likes: 76,
    publishedAt: "2024-01-05",
    excerpt: "Find out which carpentry projects you can tackle yourself and when it's best to hire a professional.",
  },
  {
    id: 4,
    title: "The Ultimate Guide to Home Painting",
    author: "Admin",
    category: "Painting",
    status: "Draft",
    views: 0,
    likes: 0,
    publishedAt: "2024-01-14",
    excerpt: "Everything you need to know about painting your home, from color selection to finishing touches.",
  },
  {
    id: 5,
    title: "Seasonal Home Maintenance Checklist",
    author: "Admin",
    category: "General",
    status: "Published",
    views: 4567,
    likes: 234,
    publishedAt: "2024-01-01",
    excerpt: "Stay on top of your home maintenance with this comprehensive seasonal checklist.",
  },
  {
    id: 6,
    title: "Finding Reliable Blue-Collar Workers in India",
    author: "Admin",
    category: "General",
    status: "Published",
    views: 5123,
    likes: 289,
    publishedAt: "2023-12-28",
    excerpt: "A guide to finding trustworthy and skilled workers for all your home service needs.",
  },
]

export default function BlogsPage() {
  const [blogs] = useState(mockBlogs)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedBlog, setSelectedBlog] = useState<(typeof mockBlogs)[0] | null>(null)

  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch =
      blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.category.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesFilter = filterStatus === "all" || blog.status.toLowerCase() === filterStatus.toLowerCase()

    return matchesSearch && matchesFilter
  })

  const handleEdit = (blog: (typeof mockBlogs)[0]) => {
    setSelectedBlog(blog)
    setIsDialogOpen(true)
  }

  const handleAdd = () => {
    setSelectedBlog(null)
    setIsDialogOpen(true)
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Blogs</h1>
            <p className="text-slate-600 mt-1">Write and manage blog posts</p>
          </div>
          <Button onClick={handleAdd} className="bg-blue-600 hover:bg-blue-700 text-white">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Write Blog Post
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-slate-900">{blogs.length}</div>
              <p className="text-sm text-slate-600 mt-1">Total Posts</p>
            </CardContent>
          </Card>
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-green-600">
                {blogs.filter((b) => b.status === "Published").length}
              </div>
              <p className="text-sm text-slate-600 mt-1">Published</p>
            </CardContent>
          </Card>
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-blue-600">
                {blogs.reduce((sum, b) => sum + b.views, 0).toLocaleString()}
              </div>
              <p className="text-sm text-slate-600 mt-1">Total Views</p>
            </CardContent>
          </Card>
          <Card className="border-slate-200 shadow-sm">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-red-600">
                {blogs.reduce((sum, b) => sum + b.likes, 0).toLocaleString()}
              </div>
              <p className="text-sm text-slate-600 mt-1">Total Likes</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="border-slate-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-900">Filter Blogs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <Input
                  placeholder="Search by title or category..."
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
                  variant={filterStatus === "draft" ? "default" : "outline"}
                  onClick={() => setFilterStatus("draft")}
                  className={
                    filterStatus === "draft"
                      ? "bg-blue-600 hover:bg-blue-700 text-white"
                      : "border-slate-200 text-slate-700 hover:bg-slate-50 bg-transparent"
                  }
                >
                  Drafts
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Blog List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredBlogs.map((blog) => (
            <Card key={blog.id} className="border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <CardTitle className="text-lg font-semibold text-slate-900 line-clamp-2">{blog.title}</CardTitle>
                  <Badge
                    variant={blog.status === "Published" ? "default" : "secondary"}
                    className={
                      blog.status === "Published"
                        ? "bg-green-50 text-green-700 border-green-200 shrink-0"
                        : "bg-orange-50 text-orange-700 border-orange-200 shrink-0"
                    }
                  >
                    {blog.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-slate-600 line-clamp-2">{blog.excerpt}</p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                    {blog.category}
                  </Badge>
                  <span className="text-sm text-slate-500">by {blog.author}</span>
                </div>
                <div className="flex items-center gap-4 text-sm text-slate-600">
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
                    {blog.views.toLocaleString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                    {blog.likes}
                  </span>
                  <span className="text-slate-400">•</span>
                  <span>{blog.publishedAt}</span>
                </div>
                <div className="flex gap-2 pt-2 border-t border-slate-200">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEdit(blog)}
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

      <BlogDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        blog={selectedBlog}
        onSave={(data) => {
          console.log("Save blog:", data)
          setIsDialogOpen(false)
        }}
      />
    </AdminLayout>
  )
}
